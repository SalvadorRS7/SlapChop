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

export const HOME_SNIPPET = `---E Receta rapida en SlapChop (.coci)
porcion a --> 10 $
cebolla listo --> tambien $
a --> (a + 5) * 2 $
servir #> a $

# a trigliceridos 20 ! servilleta {
  servir #> "Listo para servir" $
} mancha {
  servir #> 0 $
}

# porcion i --> 0 $ i colesterol 2 $ i ++ guisar ! {
  servir #> i $
}`;

export const KITCHEN_GLOSSARY = [
  { token: 'porcion', role: 'Integer variable', category: 'Type' },
  { token: 'cebolla', role: 'Boolean variable (tambien / tamal)', category: 'Type' },
  { token: '-->', role: 'Assignment operator (=)', category: 'Operator' },
  { token: '$', role: 'Statement terminator (;)', category: 'Syntax' },
  { token: '---E', role: 'Single-line comment (//)', category: 'Syntax' },
  { token: 'servilleta / trapo / mancha', role: 'if / else if / else', category: 'Control' },
  { token: 'microondas', role: 'while loop', category: 'Loop' },
  { token: 'guisar', role: 'for loop', category: 'Loop' },
  { token: 'servir #>', role: 'Print output', category: 'I/O' },
  { token: '<# ponsarten()', role: 'Read standard input', category: 'I/O' },
];

export const EDITOR_PRESETS = [
  {
    id: 'demo-test',
    label: 'test.coci (Default Demo)',
    description: 'Official test.coci demo covering variables, conditionals, and guisar loop.',
    code: DEMO_TEST_COCI,
    input: '',
  },
  {
    id: 'ponsarten-io',
    label: 'Interactive Input (ponsarten)',
    description: 'Reads an integer from Standard Input and branches with servilleta / mancha.',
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
    label: 'While Loop (microondas)',
    description: 'Repeats a block while contador is less than 4.',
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
    label: 'Arithmetic, Powers & Roots',
    description: 'Demonstrates +, -, *, /, ^ (power), and */ (root) precedence.',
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
    label: 'Syntax Error Sample',
    description: 'Missing $ terminator to inspect ANTLR4 syntax error reporting.',
    code: `---E Falta el terminador $ al final
porcion a --> 10`,
    input: '',
  },
  {
    id: 'runtime-error',
    label: 'Runtime Error Sample',
    description: 'Division by zero after valid output to inspect partial stdout + error.',
    code: `porcion saludo --> 100 $
servir #> saludo $
porcion err1 --> 10 / 0 $`,
    input: '',
  },
];

export const TUTORIAL_SECTIONS = [
  {
    id: 'basic-syntax',
    number: '01',
    title: 'Basic Syntax & Program Structure',
    badge: '.coci',
    summary:
      'Every SlapChop source file uses the .coci extension and is parsed in full from the first instruction to EOF.',
    points: [
      'Simple statements (declarations, assignments, I/O, increments, expressions) must end with $ (PUN_COM).',
      'Control structures (servilleta, trapo, mancha, microondas, guisar) wrap their body in curly braces { ... } and do NOT take a trailing $.',
      'Single-line comments start with ---E and extend to the end of the line.',
      'Whitespace (spaces, tabs, and newlines) is ignored outside strings, so you can format recipes cleanly.',
    ],
    code: `---E Comentario de una linea en SlapChop
porcion ingredientes --> 3 $
servir #> ingredientes $`,
  },
  {
    id: 'types-variables',
    number: '02',
    title: 'Data Types & Variables',
    badge: 'porcion • cebolla',
    summary:
      'Variables are declared with a culinary type keyword followed by an identifier (letters, digits, underscores, starting with a letter or underscore).',
    points: [
      'A variable can be declared without an initial value (porcion total $), which defaults to 0.',
      'Boolean variables use cebolla with literals tambien (true -> 1) and tamal (false -> 0).',
      'Redeclaring an existing variable throws an IllegalStateException during semantic checks.',
    ],
    callout:
      'Interpreter note: The slapchop.g4 grammar defines porcion (int), gramo (float), cebolla (bool), charal (char), and receta (string). In the current Week 1 visitor, variables are stored as integers (booleans as 1/0, gramo decimals truncated to integer), and string literals "..." are printed directly with servir #>.',
    referenceTable: {
      headers: ['Keyword', 'Intended Type', 'Example'],
      rows: [
        ['porcion', 'Integer', 'porcion edad --> 25 $'],
        ['gramo', 'Decimal (float)', 'gramo peso --> 12.5 $'],
        ['cebolla', 'Boolean (tambien / tamal)', 'cebolla activo --> tambien $'],
        ['charal', 'Character', 'charal inicial $'],
        ['receta', 'String (direct output)', 'servir #> "Hola chef" $'],
      ],
    },
    code: `---E Declaracion de variables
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
    id: 'assignments-operators',
    number: '03',
    title: 'Assignments & Operators',
    badge: '--> • ++',
    summary:
      'SlapChop uses --> for assignment, ++ for incrementing numeric variables, and culinary keywords for comparisons.',
    points: [
      'Reassignment updates an already declared variable: a --> 42 $. Assigning to an undeclared variable raises IllegalStateException.',
      'The ++ operator increments a numeric variable by 1 (i ++ $). Using ++ on a cebolla boolean throws UnsupportedOperationException.',
      'Assigning a comparison (like 5 trigliceridos 3) to a non-boolean variable raises IllegalArgumentException.',
    ],
    referenceTable: {
      headers: ['Token', 'Meaning', 'Example'],
      rows: [
        ['-->', 'Assign (=)', 'a --> 20 $'],
        ['++', 'Increment (+1)', 'a ++ $'],
        ['trigliceridos', 'Greater than (>)', 'a trigliceridos 10'],
        ['colesterol', 'Less than (<)', 'a colesterol 10'],
        ['<-->', 'Equal to (==)', 'a <--> 10'],
        ['fideo', 'Greater or equal (>=)', 'a fideo 10'],
        ['pepino', 'Less or equal (<=)', 'a pepino 10'],
        ['aceituna', 'Not equal (!=)', 'a aceituna 10'],
      ],
    },
    code: `---E Asignaciones e incremento
porcion puntos --> 10 $
puntos --> 15 $
puntos ++ $
cebolla aprobado --> puntos fideo 16 $

servir #> puntos $
servir #> aprobado $`,
  },
  {
    id: 'expressions',
    number: '04',
    title: 'Arithmetic & Logical Expressions',
    badge: '^ • */ • ( )',
    summary:
      'Arithmetic follows standard mathematical precedence with support for powers (^), roots (*/), and parentheses.',
    points: [
      'Precedence from highest to lowest: parentheses ( ... ) -> ^ (power) and */ (n-th root) -> * and / -> + and -.',
      'Integer arithmetic uses exact checks (Math.addExact, Math.subtractExact, Math.multiplyExact) to catch overflow.',
      'Comparisons combine two operands with a relational keyword and evaluate to 1 (true) or 0 (false).',
    ],
    callout:
      'Grammar note: Logical keywords horno (OR), añadir (AND), and quitamos (NOT) exist in the slapchop.g4 lexer, while the current parser builds boolean values from comparisons (proporcion es proporcion) and tambien / tamal.',
    code: `---E Expresiones aritmeticas y comparaciones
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
    id: 'conditionals',
    number: '05',
    title: 'Conditional Statements',
    badge: 'servilleta • trapo • mancha',
    summary:
      'Branch execution using # condition ! servilleta { ... }, optional # condition ! trapo { ... } branches, and an optional mancha { ... } fallback.',
    points: [
      'Each condition inside if (servilleta) and else-if (trapo) is wrapped between # and !.',
      'You can chain zero or more trapo branches before an optional mancha (else) block.',
      'A condition is true when its comparison evaluates to a non-zero value (1).',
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
    id: 'loops',
    number: '06',
    title: 'Loops (microondas & guisar)',
    badge: 'microondas • guisar',
    summary:
      'SlapChop provides both a while loop (microondas) and a for loop (guisar). Notice that ! goes right before the opening brace {.',
    points: [
      'While loop: # <comparison> microondas ! { ... } repeats as long as the comparison evaluates to true.',
      'For loop: # <declaration> $ <comparison> $ <increment> guisar ! { ... } declares a loop variable, checks the condition, executes the body, and runs the increment.',
      'Inside a guisar header, the declaration ends with $ and the comparison also ends with $, while the increment has no $ before guisar !.',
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
    id: 'io',
    number: '07',
    title: 'Input & Output Instructions',
    badge: 'servir #> • <# ponsarten()',
    summary:
      'Print expressions or string literals with servir #>, and read values from Standard Input into an existing variable with <# ponsarten().',
    points: [
      'Output: servir #> <expression> $ evaluates numeric/variable expressions; servir #> "mensaje" $ prints a string literal.',
      'Input: <variable> <# ponsarten() $ reads one line from Standard Input (System.in).',
      'Important: The target variable must already be declared before calling ponsarten(), and each line in Standard Input supplies one read.',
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
