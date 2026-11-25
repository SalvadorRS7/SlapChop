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
    label: 'Variables',
    filename: 'variables.coci',
    code: `---E Declaración y cálculo aritmético
porcion a --> 10 $
cebolla listo --> tambien $
a --> (a + 5) * 2 $
servir #> a $
servir #> listo $`,
  },
  {
    id: 'servilleta',
    label: 'Servilleta (If)',
    filename: 'servilleta.coci',
    code: `---E Control condicional de temperatura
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
    id: 'guisar',
    label: 'Guisar (For)',
    filename: 'guisar.coci',
    code: `---E Iteración controlada con guisar
# porcion i --> 0 $ i colesterol 3 $ i ++ guisar ! {
  servir #> i $
}
servir #> "Receta terminada" $`,
  },
];

export const LANGUAGE_PILLARS = [
  {
    id: 'porciones',
    number: '1',
    title: 'Porciones y Tipos',
    shortTag: 'porcion • cebolla',
    explanation:
      'Declara variables usando tipos culinarios y asigna valores con la flecha -->. Cada instrucción simple finaliza con el delimitador $.',
    comparisons: [
      { coci: 'porcion a --> 10 $', standard: 'int a = 10;' },
      { coci: 'cebolla ok --> tambien $', standard: 'boolean ok = true;' },
      { coci: 'gramo peso --> 2.5 $', standard: 'float peso = 2.5;' },
      { coci: '---E comentario', standard: '// comentario' },
    ],
    code: `porcion platos --> 4 $\ncebolla activo --> tambien $\nservir #> platos $`,
    sampleInput: '',
  },
  {
    id: 'servilleta',
    number: '2',
    title: 'Decisiones con Servilleta',
    shortTag: 'servilleta • trapo • mancha',
    explanation:
      'Delimita cada comparación entre # y ! para evaluar ramas condicionales encadenadas mediante servilleta, trapo y mancha.',
    comparisons: [
      { coci: '# a trigliceridos 20 ! servilleta', standard: 'if (a > 20)' },
      { coci: '# a fideo 10 ! trapo', standard: 'else if (a >= 10)' },
      { coci: 'mancha { ... }', standard: 'else { ... }' },
    ],
    code: `porcion temp --> 85 $\n# temp trigliceridos 80 ! servilleta {\n  servir #> "Listo para servir" $\n} mancha {\n  servir #> "Falta coccion" $\n}`,
    sampleInput: '',
  },
  {
    id: 'guisar',
    number: '3',
    title: 'Ciclos con Guisar',
    shortTag: 'guisar • microondas',
    explanation:
      'Automatiza repeticiones con guisar (for) o microondas (while). El delimitador ! cierra la cabecera del ciclo justo antes de abrir el bloque.',
    comparisons: [
      {
        coci: '# porcion i --> 0 $ i colesterol 3 $ i ++ guisar !',
        standard: 'for (int i = 0; i < 3; i++)',
      },
      { coci: '# n colesterol 3 microondas !', standard: 'while (n < 3)' },
      { coci: 'n ++ $', standard: 'n++;' },
    ],
    code: `# porcion i --> 0 $ i colesterol 3 $ i ++ guisar ! {\n  servir #> i $\n}`,
    sampleInput: '',
  },
  {
    id: 'io',
    number: '4',
    title: 'Entrada y Salida',
    shortTag: 'servir #> • <# ponsarten()',
    explanation:
      'Imprime expresiones numéricas o cadenas literales con servir #>, y captura datos desde Entrada Estándar hacia variables declaradas con <# ponsarten().',
    comparisons: [
      { coci: 'servir #> total $', standard: 'System.out.println(total);' },
      { coci: 'servir #> "Hola" $', standard: 'System.out.println("Hola");' },
      { coci: 'edad <# ponsarten() $', standard: 'edad = scanner.nextInt();' },
    ],
    code: `porcion edad --> 0 $\nedad <# ponsarten() $\nservir #> "Edad recibida:" $\nservir #> edad $`,
    sampleInput: '21\n',
  },
  {
    id: 'arquitectura',
    number: '5',
    title: 'Arquitectura ANTLR4 + Visitor',
    shortTag: 'slapchop.g4 • Java',
    explanation:
      'Cada archivo .coci pasa por slapchopLexer y slapchopParser hasta EOF, y después slapchopCustomVisitor verifica tipos, declaraciones únicas y aritmética segura.',
    comparisons: [
      { coci: 'slapchop.g4', standard: 'Gramática ANTLR 4.9.2' },
      { coci: 'BaseErrorListener', standard: 'Captura errores léxicos y sintácticos' },
      { coci: 'slapchopCustomVisitor', standard: 'Evalúa AST y captura System.out' },
    ],
    code: `porcion base --> 10 $\nporcion total --> (base + 5) * 2 $\nservir #> total $`,
    sampleInput: '',
  },
];

export const PIPELINE_RUNNABLE_CODE = `porcion total --> 10 + 5 $\nservir #> total $`;

export const PIPELINE_STEPS = [
  {
    id: 'codigo',
    step: '1',
    title: 'Código .coci',
    subtitle: 'CharStream',
    badge: 'Entrada UTF-8',
    explanation:
      'El servidor HTTP recibe el código fuente en UTF-8 y lo entrega a CharStreams.fromString(code) para iniciar el análisis desde el primer carácter hasta EOF.',
    lines: [
      'Fuente recibida: porcion total --> 10 + 5 $',
      'Codificación: UTF-8 • Regla raíz: programa : cocina EOF ;',
    ],
    codeView: `porcion total --> 10 + 5 $`,
  },
  {
    id: 'lexer',
    step: '2',
    title: 'Lexer ANTLR4',
    subtitle: 'slapchopLexer',
    badge: 'CommonTokenStream',
    explanation:
      'slapchopLexer agrupa el texto en tokens tipados según las reglas de slapchop.g4, omite espacios y comentarios (---E), y reporta símbolos inválidos al instante.',
    tokens: [
      { lexeme: 'porcion', type: 'ENTERO' },
      { lexeme: 'total', type: 'INGREDIENTE' },
      { lexeme: '-->', type: 'OP_ASIGNAR' },
      { lexeme: '10', type: 'PORCION' },
      { lexeme: '+', type: 'OP_SUM' },
      { lexeme: '5', type: 'PORCION' },
      { lexeme: '$', type: 'PUN_COM' },
    ],
  },
  {
    id: 'parser',
    step: '3',
    title: 'Parser AST',
    subtitle: 'slapchopParser',
    badge: 'ProgramaContext',
    explanation:
      'slapchopParser construye el árbol sintáctico (AST) validando que la declaración cumpla agregar PUN_COM y respetando la precedencia entre suma y multiplicación.',
    lines: [
      'programa -> cocina EOF',
      ' └─ ingrediente -> agregar PUN_COM ($)',
      '     ├─ cantidad: ENTERO (porcion)',
      '     ├─ INGREDIENTE: total',
      '     ├─ OP_ASIGNAR: -->',
      '     └─ calculo: alimento(10) + alimento(5)',
    ],
  },
  {
    id: 'visitor',
    step: '4',
    title: 'Visitor Java',
    subtitle: 'slapchopCustomVisitor',
    badge: 'JSON { output, error }',
    explanation:
      'visitAgregar() valida que total no esté duplicada, suma 10 + 5 mediante Math.addExact(10, 5), almacena total = 15 en la tabla de símbolos e imprime en System.out.',
    lines: [
      'variables.put("total", 15);  tipos.put("total", "porcion");',
      'System.out -> Cocina visitada (Linea : 1)',
      'System.out -> Declaración válida: porcion total = 15 (Linea : 1)',
    ],
  },
];

export const TUTORIAL_CHAPTERS = [
  {
    id: 'sintaxis-basica',
    number: '01',
    filename: '01_sintaxis_basica.coci',
    title: 'Sintaxis básica',
    summary:
      'Todo programa SlapChop usa la extensión .coci y se analiza por completo hasta EOF. Las sentencias simples terminan en $, mientras los bloques con llaves { ... } no lo llevan.',
    syntaxRows: [
      { symbol: '$', role: 'Terminador obligatorio de sentencia simple (PUN_COM)' },
      { symbol: '---E texto', role: 'Comentario de una sola línea omitido por el lexer' },
      { symbol: '{ ... }', role: 'Delimitador de bloque cocina en decisiones y ciclos' },
    ],
    code: `---E Mi primera receta en SlapChop
porcion ingredientes --> 3 $
servir #> "Cocina lista" $
servir #> ingredientes $`,
    sampleInput: '',
  },
  {
    id: 'tipos-variables',
    number: '02',
    filename: '02_tipos_variables.coci',
    title: 'Tipos y variables',
    summary:
      'Declara variables con un tipo culinario y un identificador válido. Si omites --> valor, la variable se inicializa automáticamente en 0. Las booleanas usan cebolla con tambien o tamal.',
    syntaxRows: [
      { symbol: 'porcion', role: 'Entero (ej. porcion edad --> 25 $)' },
      { symbol: 'cebolla', role: 'Booleano: tambien (1) o tamal (0)' },
      { symbol: 'gramo', role: 'Literal decimal (truncado a entero en el visitor)' },
    ],
    referenceTable: {
      headers: ['Palabra clave', 'Tipo en slapchop.g4', 'Ejemplo'],
      rows: [
        ['porcion', 'ENTERO', 'porcion edad --> 25 $'],
        ['gramo', 'FLOAT', 'gramo peso --> 12.5 $'],
        ['cebolla', 'BOOL', 'cebolla activo --> tambien $'],
        ['charal', 'CHAR', 'charal inicial $'],
        ['receta', 'CADENA (servir #>)', 'servir #> "Hola chef" $'],
      ],
    },
    note: 'En slapchopCustomVisitor, las variables se almacenan en HashMap<String, Integer> y las cadenas "..." se imprimen directamente con servir #>.',
    code: `---E Declaración de variables
porcion platos --> 4 $
porcion reserva $
gramo medida --> 3.8 $
cebolla caliente --> tambien $

servir #> platos $
servir #> reserva $
servir #> medida $
servir #> caliente $`,
    sampleInput: '',
  },
  {
    id: 'asignaciones-operadores',
    number: '03',
    filename: '03_operadores.coci',
    title: 'Asignaciones y operadores',
    summary:
      'Reasigna una variable declarada con -->, incrementa contadores numéricos con ++ y evalúa comparaciones mediante palabras reservadas relacionales.',
    syntaxRows: [
      { symbol: '-->', role: 'Operador de asignación (OP_ASIGNAR)' },
      { symbol: '++', role: 'Incremento entero (+1) con Math.addExact' },
      { symbol: 'trigliceridos / colesterol', role: 'Mayor que (>) y menor que (<)' },
    ],
    referenceTable: {
      headers: ['Operador', 'Significado', 'Ejemplo'],
      rows: [
        ['-->', 'Asignación (=)', 'puntos --> 15 $'],
        ['++', 'Incremento (+1)', 'puntos ++ $'],
        ['trigliceridos', 'Mayor que (>)', 'a trigliceridos 10'],
        ['colesterol', 'Menor que (<)', 'a colesterol 10'],
        ['<-->', 'Igual a (==)', 'a <--> 10'],
        ['fideo', 'Mayor o igual (>=)', 'a fideo 10'],
        ['pepino', 'Menor o igual (<=)', 'a pepino 10'],
        ['aceituna', 'Diferente de (!=)', 'a aceituna 10'],
      ],
    },
    code: `---E Asignación, incremento y comparación
porcion puntos --> 10 $
puntos --> 15 $
puntos ++ $
cebolla aprobado --> puntos fideo 16 $

servir #> puntos $
servir #> aprobado $`,
    sampleInput: '',
  },
  {
    id: 'expresiones',
    number: '04',
    filename: '04_expresiones.coci',
    title: 'Expresiones',
    summary:
      'La jerarquía de reglas calculo → alimento → racion → proporcion aplica precedencia matemática estándar e incluye potencia (^), raíz n-ésima (*/) y agrupación con paréntesis.',
    syntaxRows: [
      { symbol: '^  y  */', role: 'Mayor precedencia aritmética (potencia y raíz)' },
      { symbol: '*  y  /', role: 'Multiplicación y división entera' },
      { symbol: '( ... )', role: 'Agrupación prioritaria en proporcion' },
    ],
    code: `---E Precedencia y expresiones
porcion x --> 4 $
porcion resultado --> (x + 2) * 3 - 8 / 2 $
porcion potencia --> 2 ^ 5 $
porcion raizCubica --> 27 */ 3 $
cebolla esGrande --> resultado trigliceridos 10 $

servir #> resultado $
servir #> potencia $
servir #> raizCubica $
servir #> esGrande $`,
    sampleInput: '',
  },
  {
    id: 'decisiones',
    number: '05',
    filename: '05_decisiones.coci',
    title: 'Decisiones',
    summary:
      'Las estructuras condicionales envuelven la comparación entre # y ! antes de servilleta (if), permiten ramas encadenadas con trapo (else if) y un respaldo opcional con mancha (else).',
    syntaxRows: [
      { symbol: '# ... !', role: 'Delimitadores GATO y TERMINA de la condición' },
      { symbol: 'servilleta', role: 'Rama principal (if)' },
      { symbol: 'trapo / mancha', role: 'Ramas alternativas (else if / else)' },
    ],
    code: `---E Decisiones con servilleta, trapo y mancha
porcion temperatura --> 75 $

# temperatura trigliceridos 90 ! servilleta {
  servir #> "Muy caliente" $
} # temperatura fideo 60 ! trapo {
  servir #> "Temperatura ideal" $
} mancha {
  servir #> "Necesita calentar" $
}`,
    sampleInput: '',
  },
  {
    id: 'ciclos',
    number: '06',
    filename: '06_ciclos.coci',
    title: 'Ciclos',
    summary:
      'Controla repeticiones con microondas (while) o guisar (for). A diferencia de servilleta, el signo ! se escribe después de microondas o guisar justo antes de {.',
    syntaxRows: [
      { symbol: 'microondas !', role: 'Ciclo while (# comp microondas ! { ... })' },
      { symbol: 'guisar !', role: 'Ciclo for (# decl $ comp $ inc guisar ! { ... })' },
      { symbol: '$ en guisar', role: 'Separa declaración y condición dentro de guisar' },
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
    sampleInput: '',
  },
  {
    id: 'entrada-salida',
    number: '07',
    filename: '07_entrada_salida.coci',
    title: 'Entrada y salida',
    summary:
      'Muestra resultados o mensajes en la consola con servir #> y lee valores de Entrada Estándar hacia variables previamente declaradas usando <# ponsarten().',
    syntaxRows: [
      { symbol: 'servir #>', role: 'Imprime expresión numérica o cadena literal' },
      { symbol: '<# ponsarten()', role: 'Lee una línea desde System.in hacia la variable' },
      { symbol: '42', role: 'Entrada incluida automáticamente para esta lección' },
    ],
    code: `---E Entrada y salida con ponsarten()
porcion numero --> 0 $
numero <# ponsarten() $
porcion doble --> numero * 2 $

servir #> "El doble es:" $
servir #> doble $`,
    sampleInput: '42\n',
  },
];

export const IDE_RECIPES = [
  {
    id: 'test.coci',
    name: 'test.coci',
    tag: 'Demo oficial',
    code: DEMO_TEST_COCI,
    input: '',
  },
  {
    id: 'variables.coci',
    name: 'variables.coci',
    tag: 'Variables y cálculo',
    code: HERO_RECIPES[0].code,
    input: '',
  },
  {
    id: 'servilleta.coci',
    name: 'servilleta.coci',
    tag: 'Condicionales',
    code: HERO_RECIPES[1].code,
    input: '',
  },
  {
    id: 'ciclos_guisar.coci',
    name: 'ciclos_guisar.coci',
    tag: 'Ciclos',
    code: `---E Ciclo microondas y ciclo guisar
porcion paso --> 0 $
# paso colesterol 2 microondas ! {
  servir #> paso $
  paso ++ $
}

# porcion i --> 0 $ i colesterol 4 $ i ++ guisar ! {
  servir #> i $
}`,
    input: '',
  },
  {
    id: 'entrada_ponsarten.coci',
    name: 'entrada_ponsarten.coci',
    tag: 'Entrada stdin',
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
    id: 'error_sintaxis.coci',
    name: 'error_sintaxis.coci',
    tag: 'Error ANTLR4',
    code: `---E Falta el terminador $ al final
porcion a --> 10`,
    input: '',
  },
];

export const KEYWORD_PILLS = [
  { label: 'porcion', snippet: 'porcion x --> 0 $', hint: 'Declarar entero' },
  { label: '-->', snippet: ' --> ', hint: 'Asignación' },
  { label: '$', snippet: ' $', hint: 'Fin de sentencia' },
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
  { label: 'servir #>', snippet: 'servir #> ', hint: 'Imprimir en salida' },
  { label: 'ponsarten()', snippet: 'x <# ponsarten() $', hint: 'Leer de Entrada Estándar' },
];
