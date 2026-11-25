export const API_URL = 'http://localhost:8080/api/execute';

export const DEMO_TEST_COCI = `---E --- FLUJO VALIDO ---
porcion a --> 10 $
cebolla b --> tambien $
a --> (a + 5) * 2 $
servir #> a $

# a trigliceridos 20 ! servilleta {
  servir #> 1 $
} mancha {
  servir #> 0 $
}

# porcion i --> 0 $ i colesterol 2 $ i ++ guisar ! {
  servir #> i $
}

---E --- PRUEBAS DE ERROR (Descomenta una a la vez) ---
---Eporcion err1 --> 10 / 0 $
---Eporcion a --> 1 $
---E servir #> noExiste $
---E porcion malTipo --> 5 trigliceridos 3 $
---E b ++ $
---E porcion raizNeg --> -9 */ 2 $
---E porcion overflow --> 2147483647 + 1 $`;

export const HERO_RECIPES = [
  {
    id: 'variables',
    label: 'Variables y Cálculo',
    filename: 'variables.coci',
    tag: 'porcion • -->',
    description: 'Declara ingredientes numéricos y booleanos y calcula operaciones con paréntesis.',
    code: `---E Preparacion basica de variables
porcion a --> 10 $
cebolla listo --> tambien $
a --> (a + 5) * 2 $
servir #> a $
servir #> listo $`,
  },
  {
    id: 'condicional',
    label: 'Condicional (servilleta)',
    filename: 'condicional.coci',
    tag: 'servilleta • trapo • mancha',
    description: 'Evalúa la temperatura del platillo con decisiones encadenadas.',
    code: `---E Control de coccion con servilleta
porcion temp --> 85 $

# temp trigliceridos 80 ! servilleta {
  servir #> "Listo para servir" $
} # temp fideo 60 ! trapo {
  servir #> "Fuego medio" $
} mancha {
  servir #> "Falta coccion" $
}`,
  },
  {
    id: 'ciclo',
    label: 'Ciclo (guisar)',
    filename: 'ciclo.coci',
    tag: 'guisar • ++',
    description: 'Repite pasos de cocina con el ciclo FOR nativo de SlapChop.',
    code: `---E Repeticion controlada con guisar
# porcion i --> 0 $ i colesterol 3 $ i ++ guisar ! {
  servir #> i $
}
servir #> "Platillo terminado" $`,
  },
];

export const COMPILER_PIPELINE = [
  {
    id: 'fuente',
    step: '01',
    title: 'Receta .coci',
    subtitle: 'Código Fuente',
    ruleRef: 'Archivo de entrada (.coci)',
    explanation:
      'El usuario escribe instrucciones culinarias en texto plano. Cada sentencia simple termina en $ y los bloques de control se encierran entre llaves { ... }.',
    sourceLabel: 'Entrada cruda (CharStream)',
    sourceCode: `porcion a --> 10 $\nservir #> a $`,
    detailLabel: 'Lectura del flujo de caracteres',
    detailItems: [
      'CharStreams.fromString(code) entrega el código carácter por carácter al compilador.',
      'Los comentarios ---E y espacios en blanco se preparan para ser omitidos por el Lexer.',
    ],
  },
  {
    id: 'lexer',
    step: '02',
    title: 'Lexer ANTLR4',
    subtitle: 'slapchopLexer',
    ruleRef: 'Reglas léxicas en slapchop.g4',
    explanation:
      'El analizador léxico agrupa los caracteres en unidades válidas del lenguaje y detecta de inmediato símbolos no reconocidos mediante BaseErrorListener.',
    sourceLabel: 'Fragmento de slapchop.g4',
    sourceCode: `ENTERO     : 'porcion' ;\nOP_ASIGNAR : '-->' ;\nPORCION    : [0-9]+ ;\nPUN_COM    : '$' ;\nIMRPIMIR   : 'servir' ;\nSERVIR     : '#>' ;`,
    detailLabel: 'Validación léxica',
    detailItems: [
      'ENTERO reconoce la palabra reservada porcion antes que INGREDIENTE.',
      'WS y COMENTARIO se envían al canal skip para no estorbar al parser.',
    ],
  },
  {
    id: 'tokens',
    step: '03',
    title: 'Tokens',
    subtitle: 'CommonTokenStream',
    ruleRef: 'Secuencia tipada de tokens',
    explanation:
      'Cada lexema obtiene su tipo simbólico, línea y columna exacta para que el parser pueda validar la gramática sin ambigüedad.',
    sourceLabel: 'Flujo generado por tokens.fill()',
    sourceCode: `porcion  -->  10  $\nservir   #>   a   $`,
    detailLabel: 'Tokens generados',
    tokens: [
      { text: 'porcion', type: 'ENTERO' },
      { text: 'a', type: 'INGREDIENTE' },
      { text: '-->', type: 'OP_ASIGNAR' },
      { text: '10', type: 'PORCION' },
      { text: '$', type: 'PUN_COM' },
      { text: 'servir', type: 'IMRPIMIR' },
      { text: '#>', type: 'SERVIR' },
      { text: 'a', type: 'INGREDIENTE' },
      { text: '$', type: 'PUN_COM' },
    ],
  },
  {
    id: 'parser',
    step: '04',
    title: 'Parser (AST)',
    subtitle: 'slapchopParser',
    ruleRef: 'programa : cocina EOF ;',
    explanation:
      'El analizador sintáctico construye el árbol sintáctico (ProgramaContext) comprobando que declaraciones, precedencia aritmética y bloques cumplan slapchop.g4 hasta EOF.',
    sourceLabel: 'Derivación gramatical real',
    sourceCode: `programa\n └─ cocina\n     ├─ ingrediente -> agregar PUN_COM\n     │   └─ cantidad(porcion) INGREDIENTE(a) OP_ASIGNAR(-->) calculo(10)\n     └─ ingrediente -> foto PUN_COM\n         └─ IMRPIMIR(servir) SERVIR(#>) calculo(a)`,
    detailLabel: 'Control de errores sintácticos',
    detailItems: [
      'Si falta un $, una llave } o un !, SlapChopErrorListener captura "line X:Y msg".',
      'La regla programa exige EOF para garantizar que todo el archivo sea analizado.',
    ],
  },
  {
    id: 'visitor',
    step: '05',
    title: 'Visitor y Salida',
    subtitle: 'slapchopCustomVisitor',
    ruleRef: 'visitAgregar • visitFoto',
    explanation:
      'El patrón Visitor recorre el árbol ejecutando validaciones semánticas (tabla de símbolos, tipos y aritmética segura) e imprime los resultados en System.out.',
    sourceLabel: 'Estado interno y ejecución',
    sourceCode: `variables.put("a", 10);\ntipos.put("a", "porcion");\nSystem.out.println("Resultado de servir: 10 (Linea : 2)");`,
    detailLabel: 'Salida devuelta en JSON',
    detailItems: [
      'Declaración válida: porcion a = 10 (Linea : 1)',
      'Resultado de servir: 10 (Linea : 2)',
    ],
  },
];

export const KITCHEN_DICTIONARY = [
  {
    id: 'porcion',
    keyword: 'porcion',
    category: 'Tipo de dato',
    equivalent: 'int (Entero)',
    description:
      'Declara una variable entera. Si se omite la asignación con -->, SlapChop la inicializa automáticamente en 0.',
    snippet: `porcion platos --> 4 $\nporcion extra $\nservir #> platos $\nservir #> extra $`,
    sampleInput: '',
  },
  {
    id: 'cebolla',
    keyword: 'cebolla',
    category: 'Tipo de dato',
    equivalent: 'boolean (tambien / tamal)',
    description:
      'Declara una variable booleana. Acepta tambien (1), tamal (0) o el resultado directo de una comparación.',
    snippet: `cebolla encendido --> tambien $\ncebolla listo --> 5 trigliceridos 2 $\nservir #> encendido $\nservir #> listo $`,
    sampleInput: '',
  },
  {
    id: 'servilleta',
    keyword: 'servilleta',
    category: 'Condicional',
    equivalent: 'if (si)',
    description:
      'Ejecuta su bloque cuando la comparación encerrada entre # y ! resulta verdadera.',
    snippet: `porcion salsa --> 12 $\n# salsa trigliceridos 10 ! servilleta {\n  servir #> "Salsa suficiente" $\n}`,
    sampleInput: '',
  },
  {
    id: 'trapo',
    keyword: 'trapo',
    category: 'Condicional',
    equivalent: 'else if (si no, si)',
    description:
      'Evalúa una condición alternativa después de servilleta cuando la primera condición fue falsa.',
    snippet: `porcion sal --> 5 $\n# sal trigliceridos 10 ! servilleta {\n  servir #> "Muy salado" $\n} # sal <--> 5 ! trapo {\n  servir #> "En su punto" $\n}`,
    sampleInput: '',
  },
  {
    id: 'mancha',
    keyword: 'mancha',
    category: 'Condicional',
    equivalent: 'else (si no)',
    description:
      'Bloque de respaldo opcional que se ejecuta cuando ni servilleta ni ningún trapo se cumplieron.',
    snippet: `porcion agua --> 2 $\n# agua fideo 5 ! servilleta {\n  servir #> "Hierve bien" $\n} mancha {\n  servir #> "Agrega agua" $\n}`,
    sampleInput: '',
  },
  {
    id: 'microondas',
    keyword: 'microondas',
    category: 'Ciclo',
    equivalent: 'while (mientras)',
    description:
      'Repite el bloque mientras la comparación sea verdadera. Nota que ! va justo después de microondas.',
    snippet: `porcion minutos --> 0 $\n# minutos colesterol 3 microondas ! {\n  servir #> minutos $\n  minutos ++ $\n}`,
    sampleInput: '',
  },
  {
    id: 'guisar',
    keyword: 'guisar',
    category: 'Ciclo',
    equivalent: 'for (para)',
    description:
      'Ciclo controlado con declaración inicial, comparación de parada e incremento separados por $ antes de guisar !.',
    snippet: `# porcion paso --> 1 $ paso pepino 3 $ paso ++ guisar ! {\n  servir #> paso $\n}`,
    sampleInput: '',
  },
  {
    id: 'servir',
    keyword: 'servir',
    category: 'Salida',
    equivalent: 'print / println',
    description:
      'Imprime en la consola el valor de un cálculo, variable o cadena entre comillas usando el operador #>.',
    snippet: `porcion orden --> 42 $\nservir #> "Orden lista:" $\nservir #> orden $`,
    sampleInput: '',
  },
  {
    id: 'ponsarten',
    keyword: 'ponsarten()',
    category: 'Entrada',
    equivalent: 'Scanner.nextLine() (stdin)',
    description:
      'Lee un valor de la Entrada Estándar y lo guarda con <# en una variable previamente declarada.',
    snippet: `porcion comensales --> 0 $\ncomensales <# ponsarten() $\nservir #> comensales $`,
    sampleInput: '6\n',
  },
];

export const QUICK_INSERT_CHIPS = [
  { label: 'porcion', snippet: 'porcion x --> 0 $', hint: 'Declarar entero' },
  { label: '-->', snippet: ' --> ', hint: 'Asignación' },
  { label: '$', snippet: ' $', hint: 'Fin de instrucción' },
  {
    label: 'servilleta',
    snippet: `# a trigliceridos 0 ! servilleta {\n  servir #> a $\n}`,
    hint: 'Bloque condicional if',
  },
  {
    label: 'guisar',
    snippet: `# porcion i --> 0 $ i colesterol 3 $ i ++ guisar ! {\n  servir #> i $\n}`,
    hint: 'Ciclo for',
  },
  { label: 'servir #>', snippet: 'servir #> ', hint: 'Imprimir salida' },
  {
    label: 'microondas',
    snippet: `# a colesterol 3 microondas ! {\n  servir #> a $\n  a ++ $\n}`,
    hint: 'Ciclo while',
  },
  { label: 'ponsarten()', snippet: 'x <# ponsarten() $', hint: 'Leer entrada estándar' },
];

export const EDITOR_PRESETS = [
  {
    id: 'demo-test',
    label: 'test.coci (Demo oficial)',
    description: 'Programa de demostración oficial con variables, condicionales y ciclo guisar.',
    code: DEMO_TEST_COCI,
    input: '',
  },
  {
    id: 'ponsarten-io',
    label: 'Entrada interactiva (ponsarten)',
    description: 'Lee un entero desde la Entrada Estándar y decide con servilleta / mancha.',
    code: `---E Lectura interactiva con ponsarten()
porcion edad --> 0 $
edad <# ponsarten() $

# edad fideo 18 ! servilleta {
  servir #> "Acceso permitido" $
} mancha {
  servir #> "Acceso denegado" $
}
servir #> edad $`,
    input: '21\n',
  },
  {
    id: 'while-microondas',
    label: 'Ciclo mientras (microondas)',
    description: 'Repite un bloque mientras contador sea menor que 4.',
    code: `---E Ciclo while con microondas
porcion contador --> 0 $
# contador colesterol 4 microondas ! {
  servir #> contador $
  contador ++ $
}`,
    input: '',
  },
  {
    id: 'arithmetic-powers',
    label: 'Aritmética, potencias y raíces',
    description: 'Muestra la precedencia entre +, -, *, /, ^ (potencia) y */ (raíz).',
    code: `---E Precedencia aritmetica en SlapChop
porcion base --> 3 $
porcion potencia --> 2 + base ^ 2 $
porcion raiz --> 27 */ 3 $
porcion combinado --> (potencia + raiz) * 2 - 4 / 2 $
servir #> potencia $
servir #> raiz $
servir #> combinado $`,
    input: '',
  },
  {
    id: 'syntax-error',
    label: 'Ejemplo de error sintáctico',
    description: 'Omite el terminador $ para observar el reporte de error ANTLR4.',
    code: `---E Falta el terminador $ al final
porcion a --> 10`,
    input: '',
  },
  {
    id: 'runtime-error',
    label: 'Ejemplo de error en ejecución',
    description: 'División entre cero después de una salida válida para ver stdout + error.',
    code: `porcion saludo --> 100 $
servir #> saludo $
porcion err1 --> 10 / 0 $`,
    input: '',
  },
];

export const TUTORIAL_SECTIONS = [
  {
    id: 'sintaxis-basica',
    number: '01',
    title: 'Sintaxis Básica y Estructura',
    subtitle: 'Extensiones .coci, terminadores y comentarios',
    badge: '.coci • $ • ---E',
    summary:
      'Todo archivo fuente de SlapChop usa la extensión .coci y es analizado por completo desde la primera instrucción hasta el final del archivo (EOF).',
    points: [
      'Cada instrucción simple (declaración, asignación, salida, lectura o incremento) debe terminar obligatoriamente con el símbolo $ (PUN_COM).',
      'Las estructuras de control (servilleta, trapo, mancha, microondas y guisar) delimitan su cuerpo con llaves { ... } y NO llevan $ al final de la llave de cierre.',
      'Los comentarios de una sola línea comienzan con ---E y abarcan hasta el salto de línea.',
      'Los espacios, tabuladores y saltos de línea fuera de cadenas son ignorados por el lexer.',
    ],
    code: `---E Mi primera receta en SlapChop
porcion ingredientes --> 3 $
servir #> "Cocina lista" $
servir #> ingredientes $`,
  },
  {
    id: 'tipos-variables',
    number: '02',
    title: 'Tipos de Datos y Variables',
    subtitle: 'porcion, gramo, cebolla, charal y receta',
    badge: 'porcion • cebolla',
    summary:
      'Las variables se declaran anteponiendo una palabra clave culinaria de tipo seguida de un identificador válido (letras, dígitos o guion bajo, iniciando con letra o guion bajo).',
    points: [
      'Si declaras una variable sin valor inicial (porcion total $), SlapChop le asigna 0 automáticamente.',
      'Las variables booleanas usan el tipo cebolla y las literales tambien (verdadero = 1) o tamal (falso = 0).',
      'Volver a declarar una variable con el mismo nombre produce una excepción semántica IllegalStateException.',
    ],
    callout:
      'Nota del intérprete actual: La gramática slapchop.g4 contempla porcion (entero), gramo (decimal), cebolla (booleano), charal (carácter) y receta (cadena). En slapchopCustomVisitor, las variables se almacenan como enteros (los booleanos como 1/0 y los decimales gramo truncados a entero), mientras que las cadenas "..." se imprimen directamente con servir #>.',
    referenceTable: {
      headers: ['Palabra clave', 'Tipo en gramática', 'Ejemplo válido'],
      rows: [
        ['porcion', 'Entero', 'porcion edad --> 25 $'],
        ['gramo', 'Decimal (float)', 'gramo peso --> 12.5 $'],
        ['cebolla', 'Booleano (tambien / tamal)', 'cebolla activo --> tambien $'],
        ['charal', 'Carácter', 'charal inicial $'],
        ['receta', 'Cadena (salida directa)', 'servir #> "Hola chef" $'],
      ],
    },
    code: `---E Declaracion de variables en SlapChop
porcion platos --> 4 $
porcion sinInicializar $
gramo medida --> 3.8 $
cebolla caliente --> tambien $
cebolla frio --> tamal $

servir #> platos $
servir #> sinInicializar $
servir #> medida $
servir #> caliente $`,
  },
  {
    id: 'asignaciones-operadores',
    number: '03',
    title: 'Asignaciones y Operadores',
    subtitle: 'Flecha -->, incremento ++ y comparadores culinarios',
    badge: '--> • ++ • trigliceridos',
    summary:
      'SlapChop utiliza --> para asignar valores, ++ para incrementar contadores numéricos y palabras culinarias para comparar operandos.',
    points: [
      'La reasignación actualiza una variable existente: a --> 42 $. Asignar a una variable no declarada lanza IllegalStateException.',
      'El operador ++ suma 1 a una variable numérica (a ++ $). Usarlo sobre una variable cebolla lanza UnsupportedOperationException.',
      'Guardar una comparación (por ejemplo 5 trigliceridos 3) en una variable no booleana lanza IllegalArgumentException.',
    ],
    referenceTable: {
      headers: ['Operador', 'Significado', 'Ejemplo'],
      rows: [
        ['-->', 'Asignación (=)', 'a --> 20 $'],
        ['++', 'Incremento (+1)', 'a ++ $'],
        ['trigliceridos', 'Mayor que (>)', 'a trigliceridos 10'],
        ['colesterol', 'Menor que (<)', 'a colesterol 10'],
        ['<-->', 'Igual a (==)', 'a <--> 10'],
        ['fideo', 'Mayor o igual (>=)', 'a fideo 10'],
        ['pepino', 'Menor o igual (<=)', 'a pepino 10'],
        ['aceituna', 'Diferente de (!=)', 'a aceituna 10'],
      ],
    },
    code: `---E Asignaciones, incremento y comparaciones
porcion puntos --> 10 $
puntos --> 15 $
puntos ++ $
cebolla aprobado --> puntos fideo 16 $

servir #> puntos $
servir #> aprobado $`,
  },
  {
    id: 'expresiones',
    number: '04',
    title: 'Expresiones Aritméticas y Lógicas',
    subtitle: 'Precedencia matemática, potencias, raíces y comparaciones',
    badge: '^ • */ • ( )',
    summary:
      'Las expresiones aritméticas respetan la jerarquía matemática estándar e incluyen potencia (^), raíz n-ésima (*/) y agrupación con paréntesis.',
    points: [
      'Orden de precedencia (mayor a menor): paréntesis ( ... ) → potencia ^ y raíz */ → multiplicación * y división / → suma + y resta -.',
      'El visitante usa Math.addExact, Math.subtractExact y Math.multiplyExact para detectar desbordamiento de enteros (ArithmeticException).',
      'Las comparaciones combinan dos operandos con un operador relacional y devuelven 1 (verdadero) o 0 (falso).',
    ],
    callout:
      'Nota de gramática: En el lexer de slapchop.g4 existen horno (OR), añadir (AND) y quitamos (NOT), mientras que el parser actual construye condiciones booleanas mediante comparaciones (proporcion es proporcion) y las literales tambien / tamal.',
    code: `---E Expresiones aritmeticas y comparaciones logicas
porcion x --> 4 $
porcion resultado --> (x + 2) * 3 - 8 / 2 $
porcion potencia --> 2 ^ 5 $
porcion raizCubica --> 27 */ 3 $
cebolla mayor --> resultado trigliceridos 10 $

servir #> resultado $
servir #> potencia $
servir #> raizCubica $
servir #> mayor $`,
  },
  {
    id: 'condicionales',
    number: '05',
    title: 'Estructuras Condicionales',
    subtitle: 'servilleta (if), trapo (else if) y mancha (else)',
    badge: 'servilleta • trapo • mancha',
    summary:
      'Toma decisiones en tus recetas delimitando la condición entre # y ! antes de servilleta o trapo, y añade opcionalmente mancha como respaldo.',
    points: [
      'Sintaxis del bloque principal: # <comparación> ! servilleta { ... }.',
      'Puedes encadenar cero o más ramas alternativas con # <comparación> ! trapo { ... }.',
      'El bloque opcional mancha { ... } se ejecuta únicamente si ninguna condición previa resultó verdadera (distinta de 0).',
    ],
    code: `---E Condicionales con servilleta, trapo y mancha
porcion temperatura --> 75 $

# temperatura trigliceridos 90 ! servilleta {
  servir #> "Muy caliente" $
} # temperatura fideo 60 ! trapo {
  servir #> "Temperatura ideal" $
} mancha {
  servir #> "Necesita calentar" $
}`,
  },
  {
    id: 'ciclos',
    number: '06',
    title: 'Ciclos (microondas y guisar)',
    subtitle: 'Bucles while y for en SlapChop',
    badge: 'microondas • guisar',
    summary:
      'SlapChop ofrece el ciclo mientras (microondas) y el ciclo para (guisar). En ambos ciclos, el signo ! se coloca justo antes de abrir la llave {.',
    points: [
      'Ciclo while: # <comparación> microondas ! { ... } ejecuta el cuerpo mientras la condición sea verdadera.',
      'Ciclo for: # <declaración> $ <comparación> $ <incremento> guisar ! { ... } declara el contador, valida la condición, ejecuta el cuerpo y aplica el incremento.',
      'Observa que en guisar tanto la declaración inicial como la comparación terminan con $, pero el incremento no lleva $ antes de guisar !.',
    ],
    code: `---E Ciclo WHILE (microondas)
porcion intentos --> 0 $
# intentos colesterol 2 microondas ! {
  servir #> intentos $
  intentos ++ $
}

---E Ciclo FOR (guisar)
# porcion i --> 0 $ i colesterol 3 $ i ++ guisar ! {
  servir #> i $
}`,
  },
  {
    id: 'entrada-salida',
    number: '07',
    title: 'Instrucciones de Entrada y Salida',
    subtitle: 'Imprimir con servir #> y leer con <# ponsarten()',
    badge: 'servir #> • <# ponsarten()',
    summary:
      'Muestra resultados o mensajes con servir #> y captura datos desde la Entrada Estándar hacia una variable existente con <# ponsarten().',
    points: [
      'Salida: servir #> <expresión> $ imprime resultados numéricos; servir #> "texto" $ imprime literales de cadena.',
      'Entrada: <variable> <# ponsarten() $ lee una línea desde System.in (en el Editor se alimenta desde el cuadro Entrada Estándar).',
      'Requisito clave: la variable destino debe haber sido declarada previamente, y cada línea en Entrada Estándar alimenta una llamada a ponsarten().',
    ],
    code: `---E Entrada y salida en SlapChop
porcion numero --> 0 $
numero <# ponsarten() $
porcion doble --> numero * 2 $
servir #> "El doble es:" $
servir #> doble $`,
    sampleInput: '42\n',
  },
];
