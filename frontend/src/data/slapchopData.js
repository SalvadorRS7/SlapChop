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
    id: 'hola',
    label: 'Hola Mundo',
    filename: 'hola_mundo.coci',
    code: `---E Mi primer platillo en SlapChop
porcion porciones --> 4 $
servir #> "¡Hola, mundo culinario!" $
servir #> porciones $`,
  },
  {
    id: 'decisiones',
    label: 'Decisiones con Servilleta',
    filename: 'decisiones.coci',
    code: `---E Elegir segun la temperatura
porcion temp --> 85 $

# temp trigliceridos 80 ! servilleta {
  servir #> "¡Platillo listo para servir!" $
} # temp fideo 60 ! trapo {
  servir #> "A fuego medio" $
} mancha {
  servir #> "Falta un poco mas" $
}`,
  },
  {
    id: 'ciclo',
    label: 'Ciclo Guisar',
    filename: 'ciclo_guisar.coci',
    code: `---E Repetir pasos con el ciclo guisar
# porcion paso --> 1 $ paso pepino 3 $ paso ++ guisar ! {
  servir #> paso $
}
servir #> "¡Receta terminada!" $`,
  },
];

export const WHY_PILLARS = [
  {
    id: 'receta',
    title: 'Sintaxis que se lee como receta',
    description:
      'En lugar de símbolos fríos, declaras porciones, decides con servilleta y repites pasos al guisar. Aprender lógica se siente natural desde el minuto uno.',
    tone: 'coral',
  },
  {
    id: 'compilador',
    title: 'Compilador real en Java + ANTLR4',
    description:
      'No es una simulación: cada receta viaja al analizador léxico, al parser generado con slapchop.g4 y al visitante real en Java.',
    tone: 'saffron',
  },
  {
    id: 'jugando',
    title: 'Pensado para aprender jugando',
    description:
      'Lee lecciones paso a paso, prueba cada ejemplo con un clic en el Editor y recibe mensajes claros tanto cuando todo sale bien como cuando falta un $.',
    tone: 'basil',
  },
];

export const CHEF_GLOSSARY = [
  {
    id: 'porcion',
    keyword: 'porcion',
    meaning: 'Número entero',
    description: 'Guarda cantidades enteras para contar ingredientes, puntajes o edades.',
    exampleLine: 'porcion platos --> 4 $',
    snippet: `porcion platos --> 4 $\nservir #> platos $`,
    sampleInput: '',
    iconType: 'bowl',
  },
  {
    id: 'cebolla',
    keyword: 'cebolla',
    meaning: 'Booleano (tambien / tamal)',
    description: 'Almacena verdadero (tambien) o falso (tamal) para tomar decisiones.',
    exampleLine: 'cebolla listo --> tambien $',
    snippet: `cebolla listo --> tambien $\ncebolla frio --> tamal $\nservir #> listo $`,
    sampleInput: '',
    iconType: 'leaf',
  },
  {
    id: 'decisiones',
    keyword: 'servilleta / trapo / mancha',
    meaning: 'si / si no, si / si no',
    description: 'Elige qué bloque de código cocinar según se cumpla o no una comparación.',
    exampleLine: '# temp trigliceridos 80 ! servilleta { ... }',
    snippet: `porcion temp --> 85 $\n# temp trigliceridos 80 ! servilleta {\n  servir #> "Listo para servir" $\n} mancha {\n  servir #> "Falta calentar" $\n}`,
    sampleInput: '',
    iconType: 'flame',
  },
  {
    id: 'ciclos',
    keyword: 'guisar / microondas',
    meaning: 'Ciclos (for y while)',
    description: 'Repite acciones automáticamente mientras una condición siga siendo cierta.',
    exampleLine: '# porcion i --> 0 $ i colesterol 3 $ i ++ guisar ! { ... }',
    snippet: `# porcion i --> 1 $ i pepino 3 $ i ++ guisar ! {\n  servir #> i $\n}`,
    sampleInput: '',
    iconType: 'pot',
  },
  {
    id: 'servir',
    keyword: 'servir #>',
    meaning: 'Imprimir en pantalla',
    description: 'Muestra resultados numéricos o mensajes de texto directo en la consola.',
    exampleLine: 'servir #> "¡Buen provecho!" $',
    snippet: `porcion total --> 10 + 5 $\nservir #> "¡Buen provecho!" $\nservir #> total $`,
    sampleInput: '',
    iconType: 'utensil',
  },
  {
    id: 'ponsarten',
    keyword: 'ponsarten()',
    meaning: 'Leer entrada del usuario',
    description: 'Pide un dato desde la Entrada de Datos y lo guarda con <# en una variable.',
    exampleLine: 'edad <# ponsarten() $',
    snippet: `porcion edad --> 0 $\nedad <# ponsarten() $\nservir #> edad $`,
    sampleInput: '21\n',
    iconType: 'pan',
  },
];

export const TUTORIAL_LESSONS = [
  {
    id: 'sintaxis-basica',
    number: '01',
    title: 'Sintaxis básica: el orden en la cocina',
    encouragement: '¡Empecemos por lo más sencillo! Así se escribe cualquier receta .coci.',
    explanation:
      'Todo archivo de SlapChop termina en .coci. Cada instrucción simple se cierra con el símbolo $ (como el punto y coma en otros lenguajes). Si quieres dejar notas para ti o tu equipo, empieza la línea con ---E.',
    calloutBadges: [
      { symbol: '$', meaning: 'Cierra cada instrucción simple' },
      { symbol: '---E', meaning: 'Comentario de una sola línea' },
      { symbol: '{ ... }', meaning: 'Agrupa instrucciones (no lleva $ al final)' },
    ],
    code: `---E Mi primera receta en SlapChop
porcion ingredientes --> 3 $
servir #> "¡Cocina lista!" $
servir #> ingredientes $`,
    sampleInput: '',
  },
  {
    id: 'tipos-variables',
    number: '02',
    title: 'Tipos de datos y variables',
    encouragement: 'Las variables son frascos etiquetados donde guardas tus ingredientes.',
    explanation:
      'Para crear una variable escribes su tipo seguido del nombre. Si no le das un valor inicial (porcion total $), SlapChop la empieza en 0 automáticamente. Para valores lógicos usa cebolla con tambien (verdadero) o tamal (falso).',
    calloutBadges: [
      { symbol: 'porcion', meaning: 'Número entero' },
      { symbol: 'cebolla', meaning: 'Booleano: tambien o tamal' },
      { symbol: 'gramo', meaning: 'Número decimal' },
    ],
    table: {
      headers: ['Tipo en SlapChop', 'Qué representa', 'Ejemplo rápido'],
      rows: [
        ['porcion', 'Número entero', 'porcion edad --> 25 $'],
        ['gramo', 'Número decimal', 'gramo peso --> 12.5 $'],
        ['cebolla', 'Booleano (tambien / tamal)', 'cebolla activo --> tambien $'],
        ['charal', 'Carácter individual', 'charal inicial $'],
        ['receta', 'Texto (impresión con servir #>)', 'servir #> "Hola chef" $'],
      ],
    },
    tip: 'Consejo útil: en esta versión del intérprete, las variables guardan números enteros (los decimales gramo se redondean hacia abajo y los booleanos valen 1 o 0), mientras que los textos entre comillas se imprimen directo con servir #>.',
    code: `---E Guardando ingredientes en variables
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
    id: 'asignacion-operadores',
    number: '03',
    title: 'Asignación y operadores',
    encouragement: '¡Hora de mezclar y comparar tus valores!',
    explanation:
      'La flecha --> guarda un valor nuevo en una variable. Si quieres sumar 1 rápido a un contador numérico usa ++. Y para comparar dos valores, SlapChop te da palabras muy fáciles de recordar.',
    calloutBadges: [
      { symbol: '-->', meaning: 'Asigna un valor a la variable' },
      { symbol: '++', meaning: 'Suma 1 a una variable numérica' },
      { symbol: 'trigliceridos / colesterol', meaning: 'Mayor que (>) y menor que (<)' },
    ],
    table: {
      headers: ['Símbolo', 'Significado', 'Ejemplo'],
      rows: [
        ['-->', 'Asignar (=)', 'puntos --> 15 $'],
        ['++', 'Sumar 1', 'puntos ++ $'],
        ['trigliceridos', 'Mayor que (>)', 'a trigliceridos 10'],
        ['colesterol', 'Menor que (<)', 'a colesterol 10'],
        ['<-->', 'Igual a (==)', 'a <--> 10'],
        ['fideo', 'Mayor o igual (>=)', 'a fideo 10'],
        ['pepino', 'Menor o igual (<=)', 'a pepino 10'],
        ['aceituna', 'Diferente de (!=)', 'a aceituna 10'],
      ],
    },
    code: `---E Cambiando valores y comparando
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
    title: 'Expresiones aritméticas y lógicas',
    encouragement: 'Calcula porciones exactas respetando el orden matemático.',
    explanation:
      'Puedes sumar (+), restar (-), multiplicar (*), dividir (/), elevar a una potencia (^) y calcular raíces (*/). Usa paréntesis ( ) siempre que quieras que una suma o resta se resuelva primero.',
    calloutBadges: [
      { symbol: '^', meaning: 'Potencia (ej. 2 ^ 5 = 32)' },
      { symbol: '*/', meaning: 'Raíz n-ésima (ej. 27 */ 3 = 3)' },
      { symbol: '( ... )', meaning: 'Se evalúa primero' },
    ],
    code: `---E Operaciones y parentesis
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
    title: 'Decisiones: servilleta, trapo y mancha',
    encouragement: 'Haz que tu programa elija el mejor camino según los datos.',
    explanation:
      'Encierra la condición entre # y ! antes de escribir servilleta (si). Si quieres comprobar otras opciones, agrega ramas con trapo (si no, si), y usa mancha (si no) para el caso final.',
    calloutBadges: [
      { symbol: '# ... !', meaning: 'Envuelve la condición' },
      { symbol: 'servilleta', meaning: 'Bloque principal (if)' },
      { symbol: 'trapo / mancha', meaning: 'Opciones alternativas (else if / else)' },
    ],
    code: `---E Elegir un mensaje segun la temperatura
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
    title: 'Ciclos: microondas y guisar',
    encouragement: 'Repite pasos sin copiar y pegar el mismo código una y otra vez.',
    explanation:
      'Usa microondas para repetir mientras una condición se cumpla (while), o guisar cuando ya sabes cuántas vueltas quieres dar (for). Fíjate en que el signo ! va justo después de microondas o guisar.',
    calloutBadges: [
      { symbol: 'microondas !', meaning: 'Repite mientras se cumpla (while)' },
      { symbol: 'guisar !', meaning: 'Ciclo con inicio, límite e incremento (for)' },
      { symbol: '$', meaning: 'Separa el inicio y la condición en guisar' },
    ],
    code: `---E Ciclo WHILE con microondas
porcion intentos --> 0 $
# intentos colesterol 2 microondas ! {
  servir #> intentos $
  intentos ++ $
}

---E Ciclo FOR con guisar
# porcion i --> 0 $ i colesterol 3 $ i ++ guisar ! {
  servir #> i $
}`,
    sampleInput: '',
  },
  {
    id: 'entrada-salida',
    number: '07',
    title: 'Entrada y salida: servir #> y ponsarten()',
    encouragement: '¡Haz recetas interactivas que conversen con quien las usa!',
    explanation:
      'Con servir #> muestras números o mensajes en la consola. Con <# ponsarten() lees un dato desde la caja "Entrada de Datos" y lo guardas en una variable que ya hayas declarado antes.',
    calloutBadges: [
      { symbol: 'servir #>', meaning: 'Imprime un resultado o texto' },
      { symbol: '<# ponsarten()', meaning: 'Lee una línea de Entrada de Datos' },
      { symbol: '42', meaning: 'Ejemplo de dato de entrada' },
    ],
    code: `---E Receta interactiva con ponsarten()
porcion numero --> 0 $
numero <# ponsarten() $
porcion doble --> numero * 2 $

servir #> "El doble es:" $
servir #> doble $`,
    sampleInput: '42\n',
  },
];

export const EDITOR_RECIPES = [
  {
    id: 'demo-test',
    label: 'test.coci (Demo oficial)',
    code: DEMO_TEST_COCI,
    input: '',
  },
  {
    id: 'hola-mundo',
    label: 'Hola Mundo (.coci)',
    code: HERO_RECIPES[0].code,
    input: '',
  },
  {
    id: 'decisiones',
    label: 'Decisiones (servilleta / trapo / mancha)',
    code: HERO_RECIPES[1].code,
    input: '',
  },
  {
    id: 'ciclos',
    label: 'Ciclos (guisar y microondas)',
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
    id: 'ponsarten',
    label: 'Entrada de Datos (ponsarten)',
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
    id: 'error-sintaxis',
    label: 'Ejemplo con Error de Sintaxis',
    code: `---E Falta el simbolo $ al final de la linea
porcion a --> 10`,
    input: '',
  },
];

export const INGREDIENT_PILLS = [
  { label: 'porcion', snippet: 'porcion x --> 0 $', title: 'Declarar número entero' },
  { label: '-->', snippet: ' --> ', title: 'Asignar valor' },
  { label: '$', snippet: ' $', title: 'Terminar instrucción' },
  {
    label: 'servilleta',
    snippet: `# a trigliceridos 0 ! servilleta {\n  servir #> a $\n}`,
    title: 'Insertar condición servilleta',
  },
  {
    label: 'guisar',
    snippet: `# porcion i --> 0 $ i colesterol 3 $ i ++ guisar ! {\n  servir #> i $\n}`,
    title: 'Insertar ciclo guisar',
  },
  { label: 'servir #>', snippet: 'servir #> ', title: 'Imprimir resultado' },
  { label: 'ponsarten()', snippet: 'x <# ponsarten() $', title: 'Leer entrada de datos' },
];
