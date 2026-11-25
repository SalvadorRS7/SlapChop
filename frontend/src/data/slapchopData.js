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
    filename: 'variables.coci',
    label: 'variables.coci',
    summary: 'Declaración entera, booleano y aritmética con paréntesis.',
    code: `---E Declaración y cálculo aritmético
porcion a --> 10 $
cebolla listo --> tambien $
a --> (a + 5) * 2 $
servir #> a $
servir #> listo $`,
  },
  {
    id: 'servilleta',
    filename: 'servilleta.coci',
    label: 'servilleta.coci',
    summary: 'Decisión encadenada con servilleta, trapo y mancha.',
    code: `---E Control térmico de cocción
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
    filename: 'guisar.coci',
    label: 'guisar.coci',
    summary: 'Iteración controlada con guisar y operador ++.',
    code: `---E Ciclo FOR nativo con guisar
# porcion i --> 0 $ i colesterol 3 $ i ++ guisar ! {
  servir #> i $
}
servir #> "Platillo terminado" $`,
  },
];

export const XRAY_EXAMPLES = [
  {
    id: 'declaracion',
    label: 'Declaración',
    tag: 'agregar',
    statement: 'porcion a --> (10 + 5) * 2 $',
    runnableCode: `porcion a --> (10 + 5) * 2 $\nservir #> a $`,
    summary:
      'Una declaración tipada pasa por slapchopLexer, se agrupa según la precedencia de calculo → alimento → racion y se guarda en la tabla de símbolos.',
    tokens: [
      {
        id: 't1',
        lexeme: 'porcion',
        tokenType: 'ENTERO',
        category: 'type',
        astNodeId: 'n_cant',
        lexerRule: "ENTERO : 'porcion' ;",
        explanation: 'Token reservado de tipo entero. Activa la regla cantidad en agregar.',
      },
      {
        id: 't2',
        lexeme: 'a',
        tokenType: 'INGREDIENTE',
        category: 'identifier',
        astNodeId: 'n_id',
        lexerRule: 'INGREDIENTE : [a-zA-Z_][a-zA-Z0-9_]* ;',
        explanation: 'Identificador de variable. El visitor verifica que no exista previamente.',
      },
      {
        id: 't3',
        lexeme: '-->',
        tokenType: 'OP_ASIGNAR',
        category: 'operator',
        astNodeId: 'n_op',
        lexerRule: "OP_ASIGNAR : '-->' ;",
        explanation: 'Operador de asignación que enlaza el identificador con la expresión derecha.',
      },
      {
        id: 't4',
        lexeme: '(',
        tokenType: 'PAR_I',
        category: 'delimiter',
        astNodeId: 'n_expr',
        lexerRule: "PAR_I : '(' ;",
        explanation: 'Abre una subexpresión agrupada dentro de proporcion.',
      },
      {
        id: 't5',
        lexeme: '10',
        tokenType: 'PORCION',
        category: 'number',
        astNodeId: 'n_expr',
        lexerRule: 'PORCION : [0-9]+ ;',
        explanation: 'Literal entera convertida por Integer.parseInt() en visitProporcion.',
      },
      {
        id: 't6',
        lexeme: '+',
        tokenType: 'OP_SUM',
        category: 'operator',
        astNodeId: 'n_expr',
        lexerRule: "OP_SUM : '+' ;",
        explanation: 'Operador de suma evaluado con Math.addExact() dentro de visitCalculo.',
      },
      {
        id: 't7',
        lexeme: '5',
        tokenType: 'PORCION',
        category: 'number',
        astNodeId: 'n_expr',
        lexerRule: 'PORCION : [0-9]+ ;',
        explanation: 'Segundo operando de la suma agrupada entre paréntesis.',
      },
      {
        id: 't8',
        lexeme: ')',
        tokenType: 'PAR_D',
        category: 'delimiter',
        astNodeId: 'n_expr',
        lexerRule: "PAR_D : ')' ;",
        explanation: 'Cierra la subexpresión (10 + 5), que evalúa a 15 antes de multiplicar.',
      },
      {
        id: 't9',
        lexeme: '*',
        tokenType: 'OP_MUL',
        category: 'operator',
        astNodeId: 'n_alimento',
        lexerRule: "OP_MUL : '*' ;",
        explanation: 'Operador de multiplicación de mayor precedencia en la regla alimento.',
      },
      {
        id: 't10',
        lexeme: '2',
        tokenType: 'PORCION',
        category: 'number',
        astNodeId: 'n_alimento',
        lexerRule: 'PORCION : [0-9]+ ;',
        explanation: 'Factor derecho de la multiplicación: 15 * 2 = 30.',
      },
      {
        id: 't11',
        lexeme: '$',
        tokenType: 'PUN_COM',
        category: 'terminator',
        astNodeId: 'n_pun',
        lexerRule: "PUN_COM : '$' ;",
        explanation: 'Terminador obligatorio de sentencia simple en la regla ingrediente.',
      },
    ],
    ast: {
      viewBox: '0 0 680 310',
      nodes: [
        {
          id: 'n_prog',
          label: 'programa',
          sublabel: 'cocina EOF',
          kind: 'rule',
          x: 340,
          y: 34,
          parentId: null,
          grammarRule: 'programa : cocina EOF ;',
          visitorMethod: 'visitPrograma(ProgramaContext ctx)',
          explanation: 'Punto de entrada único. Exige EOF para validar el archivo completo.',
        },
        {
          id: 'n_coc',
          label: 'cocina',
          sublabel: 'ingrediente+',
          kind: 'rule',
          x: 340,
          y: 96,
          parentId: 'n_prog',
          grammarRule: 'cocina : ingrediente+ ;',
          visitorMethod: 'visitCocina(CocinaContext ctx)',
          explanation: 'Itera cada instrucción del bloque en orden secuencial.',
        },
        {
          id: 'n_ing',
          label: 'ingrediente',
          sublabel: 'agregar PUN_COM',
          kind: 'rule',
          x: 340,
          y: 158,
          parentId: 'n_coc',
          grammarRule: 'ingrediente : (agregar | ...) PUN_COM ;',
          visitorMethod: 'visitIngrediente(IngredienteContext ctx)',
          explanation: 'Delega al subnodo agregar y exige el token PUN_COM ($).',
        },
        {
          id: 'n_agr',
          label: 'agregar',
          sublabel: 'declaración',
          kind: 'rule',
          x: 245,
          y: 222,
          parentId: 'n_ing',
          grammarRule: 'agregar : cantidad INGREDIENTE (OP_ASIGNAR (comparar | calculo))? ;',
          visitorMethod: 'visitAgregar(AgregarContext ctx)',
          explanation: 'Valida que la variable no exista, evalúa la expresión y guarda (a -> 30).',
        },
        {
          id: 'n_pun',
          label: 'PUN_COM',
          sublabel: '$',
          kind: 'token',
          x: 525,
          y: 222,
          parentId: 'n_ing',
          grammarRule: "PUN_COM : '$' ;",
          visitorMethod: 'Delimitador sintáctico',
          explanation: 'Confirma el cierre de la instrucción simple antes de pasar al siguiente ingrediente.',
        },
        {
          id: 'n_cant',
          label: 'cantidad',
          sublabel: 'porcion',
          kind: 'token',
          x: 78,
          y: 282,
          parentId: 'n_agr',
          grammarRule: 'cantidad : ENTERO | FLOAT | BOOL | CHAR | CADENA ;',
          visitorMethod: 'ctx.cantidad().getText()',
          explanation: 'Registra el tipo "porcion" en el mapa tipos.put("a", "porcion").',
        },
        {
          id: 'n_id',
          label: 'INGREDIENTE',
          sublabel: 'a',
          kind: 'token',
          x: 190,
          y: 282,
          parentId: 'n_agr',
          grammarRule: 'INGREDIENTE : [a-zA-Z_][a-zA-Z0-9_]* ;',
          visitorMethod: 'variables.containsKey("a")',
          explanation: 'Si "a" ya estaba declarada, visitAgregar lanza IllegalStateException.',
        },
        {
          id: 'n_op',
          label: 'OP_ASIGNAR',
          sublabel: '-->',
          kind: 'token',
          x: 295,
          y: 282,
          parentId: 'n_agr',
          grammarRule: "OP_ASIGNAR : '-->' ;",
          visitorMethod: 'Separador de asignación',
          explanation: 'Indica que la variable recibirá el resultado de calculo.',
        },
        {
          id: 'n_alimento',
          label: 'alimento',
          sublabel: '* 2',
          kind: 'rule',
          x: 405,
          y: 282,
          parentId: 'n_agr',
          grammarRule: 'alimento : racion ((OP_MUL | OP_DIV) racion)* ;',
          visitorMethod: 'visitAlimento(AlimentoContext ctx)',
          explanation: 'Multiplica el grupo (10 + 5) por 2 usando Math.multiplyExact(15, 2) = 30.',
        },
        {
          id: 'n_expr',
          label: 'proporcion',
          sublabel: '(10 + 5)',
          kind: 'token',
          x: 535,
          y: 282,
          parentId: 'n_alimento',
          grammarRule: 'proporcion : ... | PAR_I calculo PAR_D ;',
          visitorMethod: 'visitProporcion(ProporcionContext ctx)',
          explanation: 'Los paréntesis elevan la prioridad de 10 + 5 = 15 antes de multiplicar.',
        },
      ],
    },
  },
  {
    id: 'condicional',
    label: 'Condicional servilleta',
    tag: 'lleva',
    statement: '# a trigliceridos 20 ! servilleta { servir #> 1 $ }',
    runnableCode: `porcion a --> 30 $\n# a trigliceridos 20 ! servilleta {\n  servir #> 1 $\n}`,
    summary:
      'La regla lleva delimita la comparación con # y !, evalúa el operador relacional en visitComparar y ejecuta la rama cocina correspondiente.',
    tokens: [
      {
        id: 'c1',
        lexeme: '#',
        tokenType: 'GATO',
        category: 'delimiter',
        astNodeId: 'c_lleva',
        lexerRule: "GATO : '#' ;",
        explanation: 'Marca el inicio de la condición en estructuras lleva y tiempo.',
      },
      {
        id: 'c2',
        lexeme: 'a',
        tokenType: 'INGREDIENTE',
        category: 'identifier',
        astNodeId: 'c_comp',
        lexerRule: 'INGREDIENTE : [a-zA-Z_][a-zA-Z0-9_]* ;',
        explanation: 'Operando izquierdo de comparar. Se busca en variables.get("a").',
      },
      {
        id: 'c3',
        lexeme: 'trigliceridos',
        tokenType: 'OP_MAYA',
        category: 'relop',
        astNodeId: 'c_comp',
        lexerRule: "OP_MAYA : 'trigliceridos' ;",
        explanation: 'Operador relacional ">" evaluado en visitComparar().',
      },
      {
        id: 'c4',
        lexeme: '20',
        tokenType: 'PORCION',
        category: 'number',
        astNodeId: 'c_comp',
        lexerRule: 'PORCION : [0-9]+ ;',
        explanation: 'Operando derecho de la comparación: a > 20.',
      },
      {
        id: 'c5',
        lexeme: '!',
        tokenType: 'TERMINA',
        category: 'delimiter',
        astNodeId: 'c_lleva',
        lexerRule: "TERMINA : '!' ;",
        explanation: 'Cierra la expresión condicional antes de la palabra clave servilleta.',
      },
      {
        id: 'c6',
        lexeme: 'servilleta',
        tokenType: 'IF',
        category: 'keyword',
        astNodeId: 'c_if',
        lexerRule: "IF : 'servilleta' ;",
        explanation: 'Palabra clave del bloque condicional principal (if).',
      },
      {
        id: 'c7',
        lexeme: '{',
        tokenType: 'LLA_I',
        category: 'delimiter',
        astNodeId: 'c_body',
        lexerRule: "LLA_I : '{' ;",
        explanation: 'Abre el bloque interno cocina del condicional.',
      },
      {
        id: 'c8',
        lexeme: 'servir',
        tokenType: 'IMRPIMIR',
        category: 'keyword',
        astNodeId: 'c_foto',
        lexerRule: "IMRPIMIR : 'servir' ;",
        explanation: 'Instrucción de impresión en consola (regla foto).',
      },
      {
        id: 'c9',
        lexeme: '#>',
        tokenType: 'SERVIR',
        category: 'operator',
        astNodeId: 'c_foto',
        lexerRule: "SERVIR : '#>' ;",
        explanation: 'Conector de salida entre servir y la expresión a imprimir.',
      },
      {
        id: 'c10',
        lexeme: '1',
        tokenType: 'PORCION',
        category: 'number',
        astNodeId: 'c_foto',
        lexerRule: 'PORCION : [0-9]+ ;',
        explanation: 'Valor evaluado e impreso como "Resultado de servir: 1".',
      },
      {
        id: 'c11',
        lexeme: '$',
        tokenType: 'PUN_COM',
        category: 'terminator',
        astNodeId: 'c_foto',
        lexerRule: "PUN_COM : '$' ;",
        explanation: 'Termina la sentencia servir dentro del bloque.',
      },
      {
        id: 'c12',
        lexeme: '}',
        tokenType: 'LLA_D',
        category: 'delimiter',
        astNodeId: 'c_body',
        lexerRule: "LLA_D : '}' ;",
        explanation: 'Cierra el bloque condicional (sin necesidad de $ posterior).',
      },
    ],
    ast: {
      viewBox: '0 0 680 280',
      nodes: [
        {
          id: 'c_prog',
          label: 'programa',
          sublabel: 'cocina EOF',
          kind: 'rule',
          x: 340,
          y: 34,
          parentId: null,
          grammarRule: 'programa : cocina EOF ;',
          visitorMethod: 'visitPrograma(ProgramaContext ctx)',
          explanation: 'Raíz del árbol sintáctico para todo el programa.',
        },
        {
          id: 'c_lleva',
          label: 'lleva',
          sublabel: '# ... ! IF { ... }',
          kind: 'rule',
          x: 340,
          y: 102,
          parentId: 'c_prog',
          grammarRule: 'lleva : GATO comparar TERMINA IF LLA_I cocina LLA_D ... ;',
          visitorMethod: 'visitLleva(LlevaContext ctx)',
          explanation: 'Evalúa comparar(0); si resulta distinto de 0, visita cocina(0).',
        },
        {
          id: 'c_comp',
          label: 'comparar',
          sublabel: 'a trigliceridos 20',
          kind: 'rule',
          x: 130,
          y: 178,
          parentId: 'c_lleva',
          grammarRule: 'comparar : proporcion es proporcion ;',
          visitorMethod: 'visitComparar(CompararContext ctx)',
          explanation: 'Compara a > 20 y retorna 1 (verdadero) o 0 (falso).',
        },
        {
          id: 'c_if',
          label: 'IF',
          sublabel: 'servilleta',
          kind: 'token',
          x: 340,
          y: 178,
          parentId: 'c_lleva',
          grammarRule: "IF : 'servilleta' ;",
          visitorMethod: 'Rama principal',
          explanation: 'Identifica la rama verdadera de la estructura condicional.',
        },
        {
          id: 'c_body',
          label: 'cocina',
          sublabel: '{ ... }',
          kind: 'rule',
          x: 540,
          y: 178,
          parentId: 'c_lleva',
          grammarRule: 'cocina : ingrediente+ ;',
          visitorMethod: 'visit(ctx.cocina(0))',
          explanation: 'Bloque anidado ejecutado únicamente si la condición se cumple.',
        },
        {
          id: 'c_foto',
          label: 'foto',
          sublabel: 'servir #> 1 $',
          kind: 'token',
          x: 540,
          y: 248,
          parentId: 'c_body',
          grammarRule: 'foto : IMRPIMIR SERVIR calculo ;',
          visitorMethod: 'visitFoto(FotoContext ctx)',
          explanation: 'Imprime "Resultado de servir: 1" en System.out.',
        },
      ],
    },
  },
  {
    id: 'ciclo',
    label: 'Ciclo guisar',
    tag: 'cicloFor',
    statement: '# porcion i --> 0 $ i colesterol 2 $ i ++ guisar ! { servir #> i $ }',
    runnableCode: `# porcion i --> 0 $ i colesterol 2 $ i ++ guisar ! {\n  servir #> i $\n}`,
    summary:
      'La etiqueta #cicloFor ejecuta primero agregar, entra en un while de Java evaluando comparar, visita el cuerpo cocina y aplica incremento en cada vuelta.',
    tokens: [
      {
        id: 'f1',
        lexeme: '#',
        tokenType: 'GATO',
        category: 'delimiter',
        astNodeId: 'f_for',
        lexerRule: "GATO : '#' ;",
        explanation: 'Inicia el encabezado del ciclo guisar.',
      },
      {
        id: 'f2',
        lexeme: 'porcion i --> 0 $',
        tokenType: 'agregar + $',
        category: 'type',
        astNodeId: 'f_agr',
        lexerRule: 'agregar PUN_COM',
        explanation: 'Inicializa la variable de control i = 0 una sola vez antes del bucle.',
      },
      {
        id: 'f3',
        lexeme: 'i colesterol 2 $',
        tokenType: 'comparar + $',
        category: 'relop',
        astNodeId: 'f_comp',
        lexerRule: 'comparar PUN_COM',
        explanation: 'Condición i < 2 evaluada antes de cada iteración.',
      },
      {
        id: 'f4',
        lexeme: 'i ++',
        tokenType: 'incremento',
        category: 'operator',
        astNodeId: 'f_inc',
        lexerRule: 'incremento : INGREDIENTE INCREMENTO ;',
        explanation: 'Suma 1 a i al final de cada vuelta con Math.addExact.',
      },
      {
        id: 'f5',
        lexeme: 'guisar',
        tokenType: 'FOR',
        category: 'keyword',
        astNodeId: 'f_for',
        lexerRule: "FOR : 'guisar' ;",
        explanation: 'Palabra reservada que selecciona la alternativa #cicloFor en tiempo.',
      },
      {
        id: 'f6',
        lexeme: '!',
        tokenType: 'TERMINA',
        category: 'delimiter',
        astNodeId: 'f_for',
        lexerRule: "TERMINA : '!' ;",
        explanation: 'Cierra la cabecera del ciclo justo antes de { ... }.',
      },
      {
        id: 'f7',
        lexeme: '{ servir #> i $ }',
        tokenType: 'cocina',
        category: 'keyword',
        astNodeId: 'f_body',
        lexerRule: 'LLA_I cocina LLA_D',
        explanation: 'Cuerpo ejecutado para i = 0 y i = 1 antes de finalizar.',
      },
    ],
    ast: {
      viewBox: '0 0 680 280',
      nodes: [
        {
          id: 'f_prog',
          label: 'programa',
          sublabel: 'cocina EOF',
          kind: 'rule',
          x: 340,
          y: 34,
          parentId: null,
          grammarRule: 'programa : cocina EOF ;',
          visitorMethod: 'visitPrograma(ProgramaContext ctx)',
          explanation: 'Nodo raíz del árbol sintáctico.',
        },
        {
          id: 'f_for',
          label: 'tiempo #cicloFor',
          sublabel: 'guisar !',
          kind: 'rule',
          x: 340,
          y: 102,
          parentId: 'f_prog',
          grammarRule:
            'GATO agregar PUN_COM comparar PUN_COM incremento FOR TERMINA LLA_I cocina LLA_D',
          visitorMethod: 'visitCicloFor(CicloForContext ctx)',
          explanation: 'Ejecuta visit(agregar), luego while (visit(comparar) != 0) { visit(cocina); visit(incremento); }.',
        },
        {
          id: 'f_agr',
          label: 'agregar',
          sublabel: 'porcion i --> 0',
          kind: 'token',
          x: 110,
          y: 186,
          parentId: 'f_for',
          grammarRule: 'agregar : cantidad INGREDIENTE OP_ASIGNAR calculo ;',
          visitorMethod: 'visitAgregar(ctx.agregar())',
          explanation: 'Declara i = 0 en la tabla de símbolos.',
        },
        {
          id: 'f_comp',
          label: 'comparar',
          sublabel: 'i colesterol 2',
          kind: 'token',
          x: 270,
          y: 186,
          parentId: 'f_for',
          grammarRule: 'comparar : proporcion es proporcion ;',
          visitorMethod: 'visit(ctx.comparar())',
          explanation: 'Retorna 1 mientras i < 2; al llegar i = 2 retorna 0 y termina el ciclo.',
        },
        {
          id: 'f_inc',
          label: 'incremento',
          sublabel: 'i ++',
          kind: 'token',
          x: 425,
          y: 186,
          parentId: 'f_for',
          grammarRule: 'incremento : INGREDIENTE INCREMENTO ;',
          visitorMethod: 'visitIncremento(ctx.incremento())',
          explanation: 'Incrementa i de forma segura con Math.addExact(variables.get("i"), 1).',
        },
        {
          id: 'f_body',
          label: 'cocina',
          sublabel: 'servir #> i $',
          kind: 'rule',
          x: 575,
          y: 186,
          parentId: 'f_for',
          grammarRule: 'cocina : ingrediente+ ;',
          visitorMethod: 'visit(ctx.cocina())',
          explanation: 'Imprime i = 0 e i = 1 antes de emitir "Ciclo FOR (guisar) finalizado.".',
        },
      ],
    },
  },
];

export const PERIODIC_ELEMENTS = [
  {
    number: '01',
    symbol: 'ENTERO',
    keyword: 'porcion',
    category: 'Tipo de dato',
    equivalent: 'int (Entero)',
    bnfRule: "agregar : cantidad INGREDIENTE (OP_ASIGNAR (comparar | calculo))? ;",
    visitorNote:
      'Almacena enteros de 32 bits en variables. Si se omite "--> valor", inicializa la variable en 0.',
    snippet: `porcion platos --> 4 $\nporcion extra $\nservir #> platos $\nservir #> extra $`,
    sampleInput: '',
  },
  {
    number: '02',
    symbol: 'BOOL',
    keyword: 'cebolla',
    category: 'Tipo lógico',
    equivalent: 'boolean (1 / 0)',
    bnfRule: "BOOL : 'cebolla' ;  VERDADERO : 'tambien' ;  FALSO : 'tamal' ;",
    visitorNote:
      'Solo admite valores 0, 1, tambien, tamal o comparaciones. Lanzará IllegalArgumentException ante otro entero.',
    snippet: `cebolla encendido --> tambien $\ncebolla listo --> 5 trigliceridos 2 $\nservir #> encendido $\nservir #> listo $`,
    sampleInput: '',
  },
  {
    number: '03',
    symbol: 'IF',
    keyword: 'servilleta',
    category: 'Decisión',
    equivalent: 'if (condición)',
    bnfRule: 'lleva : GATO comparar TERMINA IF LLA_I cocina LLA_D ... ;',
    visitorNote:
      'visitLleva evalúa comparar(0); si el resultado es distinto de 0, ejecuta el bloque cocina(0).',
    snippet: `porcion salsa --> 12 $\n# salsa trigliceridos 10 ! servilleta {\n  servir #> "Salsa lista" $\n}`,
    sampleInput: '',
  },
  {
    number: '04',
    symbol: 'ELSEIF',
    keyword: 'trapo',
    category: 'Decisión',
    equivalent: 'else if (condición)',
    bnfRule: '(GATO comparar TERMINA ELSEIF LLA_I cocina LLA_D)*',
    visitorNote:
      'Permite encadenar cero o más condiciones alternativas cuando servilleta resultó falsa.',
    snippet: `porcion sal --> 5 $\n# sal trigliceridos 10 ! servilleta {\n  servir #> "Muy salado" $\n} # sal <--> 5 ! trapo {\n  servir #> "En su punto" $\n}`,
    sampleInput: '',
  },
  {
    number: '05',
    symbol: 'ELSE',
    keyword: 'mancha',
    category: 'Decisión',
    equivalent: 'else (respaldo)',
    bnfRule: '(ELSE LLA_I cocina LLA_D)?',
    visitorNote:
      'Bloque opcional ejecutado únicamente cuando ninguna rama servilleta o trapo fue verdadera.',
    snippet: `porcion agua --> 2 $\n# agua fideo 5 ! servilleta {\n  servir #> "Hierve bien" $\n} mancha {\n  servir #> "Agrega agua" $\n}`,
    sampleInput: '',
  },
  {
    number: '06',
    symbol: 'WHILE',
    keyword: 'microondas',
    category: 'Ciclo',
    equivalent: 'while (condición)',
    bnfRule: 'GATO comparar WHILE TERMINA LLA_I cocina LLA_D # cicloWhile',
    visitorNote:
      'Nota la posición de "!": va después de microondas. Repite cocina mientras comparar sea distinto de 0.',
    snippet: `porcion min --> 0 $\n# min colesterol 3 microondas ! {\n  servir #> min $\n  min ++ $\n}`,
    sampleInput: '',
  },
  {
    number: '07',
    symbol: 'FOR',
    keyword: 'guisar',
    category: 'Ciclo',
    equivalent: 'for (init; cond; inc)',
    bnfRule: 'GATO agregar PUN_COM comparar PUN_COM incremento FOR TERMINA LLA_I cocina LLA_D',
    visitorNote:
      'Ejecuta agregar una vez, luego evalúa comparar, visita cocina y ejecuta incremento en cada ciclo.',
    snippet: `# porcion i --> 1 $ i pepino 3 $ i ++ guisar ! {\n  servir #> i $\n}`,
    sampleInput: '',
  },
  {
    number: '08',
    symbol: 'SERVIR',
    keyword: 'servir #>',
    category: 'Salida',
    equivalent: 'System.out.println',
    bnfRule: 'foto : IMRPIMIR SERVIR calculo ;',
    visitorNote:
      'Si calculo es una cadena entre comillas "...", imprime el texto limpio; de lo contrario evalúa la expresión entera.',
    snippet: `porcion orden --> 42 $\nservir #> "Orden lista:" $\nservir #> orden $`,
    sampleInput: '',
  },
  {
    number: '09',
    symbol: 'LEER',
    keyword: 'ponsarten()',
    category: 'Entrada',
    equivalent: 'Scanner.nextLine()',
    bnfRule: 'recetario : INGREDIENTE RECETARIO LEER PAR_I PAR_D ;',
    visitorNote:
      'Lee de System.in (Entrada Estándar) hacia una variable previamente declarada usando "<#".',
    snippet: `porcion edad --> 0 $\nedad <# ponsarten() $\nservir #> edad $`,
    sampleInput: '25\n',
  },
];

export const TUTORIAL_CHAPTERS = [
  {
    id: 'sintaxis-basica',
    indexTag: '01 // SINTAXIS BÁSICA',
    filename: '01_sintaxis.coci',
    title: 'Sintaxis Básica y Estructura del Archivo',
    summary:
      'Todo programa SlapChop usa la extensión .coci y debe satisfacer la regla raíz programa : cocina EOF ; de slapchop.g4.',
    points: [
      'Las instrucciones simples (agregar, poner, foto, recetario, incremento) terminan obligatoriamente con $ (PUN_COM).',
      'Los bloques de control (servilleta, trapo, mancha, microondas, guisar) se encierran en llaves { ... } y NO llevan $ después de }.',
      'Los comentarios de línea empiezan con ---E y son omitidos por el lexer (-> skip).',
    ],
    anatomy: [
      { token: '---E texto', label: 'Comentario ignorado por el lexer', tone: 'comment' },
      { token: '$', label: 'Terminador obligatorio de sentencia simple', tone: 'terminator' },
      { token: '{ ... }', label: 'Delimitador de bloque cocina anidado', tone: 'delimiter' },
    ],
    code: `---E Anatomia basica de un archivo .coci
porcion platos --> 3 $
servir #> "Cocina lista" $
servir #> platos $`,
    sampleInput: '',
  },
  {
    id: 'tipos-variables',
    indexTag: '02 // TIPOS Y VARIABLES',
    filename: '02_tipos_variables.coci',
    title: 'Tipos de Datos y Declaración de Variables',
    summary:
      'La regla cantidad define cinco palabras clave culinarias. El identificador INGREDIENTE debe comenzar con letra o guion bajo.',
    points: [
      'Si omites la asignación inicial (porcion total $), slapchopCustomVisitor inicializa la variable en 0.',
      'Las variables booleanas (cebolla) aceptan tambien (1), tamal (0) o comparaciones relacionales.',
      'Declarar dos veces el mismo identificador lanza IllegalStateException.',
    ],
    anatomy: [
      { token: 'porcion', label: 'Tipo ENTERO en slapchop.g4', tone: 'type' },
      { token: 'cebolla', label: 'Tipo BOOL (tambien = 1, tamal = 0)', tone: 'boolean' },
      { token: 'gramo', label: 'Decimal (truncado a int en el visitor)', tone: 'type' },
    ],
    table: {
      headers: ['Token', 'Tipo en gramática', 'Ejemplo válido'],
      rows: [
        ['porcion', 'ENTERO (int)', 'porcion edad --> 25 $'],
        ['gramo', 'FLOAT (double → int)', 'gramo peso --> 12.5 $'],
        ['cebolla', 'BOOL (1 / 0)', 'cebolla activo --> tambien $'],
        ['charal', 'CHAR', 'charal inicial $'],
        ['receta', 'CADENA (impresión directa)', 'servir #> "Hola chef" $'],
      ],
    },
    note: 'En la Semana 1, slapchopCustomVisitor hereda de slapchopBaseVisitor<Integer>: las variables se guardan en HashMap<String, Integer> y las cadenas "..." se imprimen directamente con servir #>.',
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
    sampleInput: '',
  },
  {
    id: 'asignacion-operadores',
    indexTag: '03 // ASIGNACIÓN Y OPERADORES',
    filename: '03_operadores.coci',
    title: 'Asignación, Incremento y Operadores Relacionales',
    summary:
      'Reasigna variables existentes con -->, incrementa contadores numéricos con ++ y compara operandos con operadores culinarios.',
    points: [
      'Reasignar una variable no declarada dispara IllegalStateException en visitPoner.',
      'Aplicar ++ a una variable booleana (cebolla) lanza UnsupportedOperationException.',
      'Asignar una comparación (5 trigliceridos 3) a una variable entera lanza IllegalArgumentException.',
    ],
    anatomy: [
      { token: '-->', label: 'Operador OP_ASIGNAR (=)', tone: 'operator' },
      { token: '++', label: 'Incremento seguro con Math.addExact', tone: 'operator' },
      { token: 'trigliceridos', label: 'Comparador mayor que (>)', tone: 'type' },
    ],
    table: {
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
    code: `---E Asignaciones, incremento y comparacion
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
    indexTag: '04 // EXPRESIONES',
    filename: '04_expresiones.coci',
    title: 'Expresiones Aritméticas y Lógicas',
    summary:
      'La jerarquía de reglas calculo → alimento → racion → proporcion garantiza la precedencia matemática correcta.',
    points: [
      'Precedencia (de mayor a menor): paréntesis ( ... ) → ^ (potencia) y */ (raíz) → * y / → + y -.',
      'Dividir entre 0 o calcular la raíz par de un número negativo lanza ArithmeticException.',
      'Los desbordamientos enteros (ej. 2147483647 + 1) son interceptados por Math.addExact.',
    ],
    anatomy: [
      { token: '^', label: 'Potencia (visitRacion)', tone: 'operator' },
      { token: '*/', label: 'Raíz n-ésima (ej. 27 */ 3 = 3)', tone: 'operator' },
      { token: '( ... )', label: 'Agrupación prioritaria en proporcion', tone: 'delimiter' },
    ],
    note: 'En el lexer de slapchop.g4 existen los tokens horno (OR), añadir (AND) y quitamos (NOT), mientras el parser actual evalúa comparaciones relacionales (proporcion es proporcion) y booleanos tambien / tamal.',
    code: `---E Precedencia aritmetica y comparaciones
porcion x --> 4 $
porcion resultado --> (x + 2) * 3 - 8 / 2 $
porcion potencia --> 2 ^ 5 $
porcion raizCubica --> 27 */ 3 $
cebolla mayor --> resultado trigliceridos 10 $

servir #> resultado $
servir #> potencia $
servir #> raizCubica $
servir #> mayor $`,
    sampleInput: '',
  },
  {
    id: 'decisiones',
    indexTag: '05 // DECISIONES',
    filename: '05_condicionales.coci',
    title: 'Estructuras de Decisión (servilleta / trapo / mancha)',
    summary:
      'La regla lleva delimita cada condición entre # y ! justo antes de servilleta (if) o trapo (else if), con mancha (else) opcional.',
    points: [
      'Estructura principal: # <comparar> ! servilleta { ... }.',
      'Ramas encadenadas opcionales: # <comparar> ! trapo { ... }.',
      'Respaldo opcional sin condición: mancha { ... }.',
    ],
    anatomy: [
      { token: '# ... !', label: 'Delimitadores GATO y TERMINA de la condición', tone: 'delimiter' },
      { token: 'servilleta', label: 'Rama principal IF', tone: 'keyword' },
      { token: 'trapo / mancha', label: 'Ramas ELSEIF y ELSE opcionales', tone: 'keyword' },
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
    sampleInput: '',
  },
  {
    id: 'ciclos',
    indexTag: '06 // CICLOS',
    filename: '06_ciclos.coci',
    title: 'Ciclos (microondas y guisar)',
    summary:
      'Controla repeticiones con microondas (while) o guisar (for). A diferencia de servilleta, el token ! se escribe después de la palabra clave del ciclo.',
    points: [
      'While: # <comparar> microondas ! { ... }.',
      'For: # <agregar> $ <comparar> $ <incremento> guisar ! { ... }.',
      'En guisar, la declaración y la comparación llevan $ al final, mientras el incremento va sin $ antes de guisar !.',
    ],
    anatomy: [
      { token: 'microondas !', label: 'Bucle while (# cond microondas ! { ... })', tone: 'keyword' },
      { token: 'guisar !', label: 'Bucle for (# init $ cond $ inc guisar !)', tone: 'keyword' },
      { token: 'i ++', label: 'Incremento ejecutado al final de cada vuelta', tone: 'operator' },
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
    indexTag: '07 // ENTRADA Y SALIDA',
    filename: '07_entrada_salida.coci',
    title: 'Entrada y Salida (servir #> y <# ponsarten())',
    summary:
      'Imprime resultados o cadenas con servir #> y captura datos de la Entrada Estándar hacia variables ya declaradas con <# ponsarten().',
    points: [
      'servir #> expr $ evalúa expresiones numéricas o variables; servir #> "texto" $ imprime literales de texto.',
      'var <# ponsarten() $ lee una línea de System.in; para cebolla acepta tambien/verdadero/true/1 y falso/false/0.',
      'La variable receptora debe existir antes de usar <# ponsarten().',
    ],
    anatomy: [
      { token: 'servir #>', label: 'Imprimir cálculo o cadena en System.out', tone: 'keyword' },
      { token: '<# ponsarten()', label: 'Leer línea desde System.in hacia variable', tone: 'operator' },
      { token: '42', label: 'Valor suministrado en Entrada Estándar', tone: 'number' },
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

export const IDE_FILES = [
  {
    id: 'test.coci',
    name: 'test.coci',
    tag: 'Demo oficial',
    code: DEMO_TEST_COCI,
    input: '',
  },
  {
    id: 'condicionales.coci',
    name: 'condicionales.coci',
    tag: 'Decisiones',
    code: `---E Control condicional completo
porcion temperatura --> 75 $

# temperatura trigliceridos 90 ! servilleta {
  servir #> "Muy caliente" $
} # temperatura fideo 60 ! trapo {
  servir #> "Temperatura ideal" $
} mancha {
  servir #> "Necesita calentar" $
}`,
    input: '',
  },
  {
    id: 'ciclo_guisar.coci',
    name: 'ciclo_guisar.coci',
    tag: 'Ciclos',
    code: `---E Ciclos microondas y guisar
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
    tag: 'Diagnóstico ANTLR4',
    code: `---E Archivo intencionalmente incompleto (falta $)
porcion a --> 10`,
    input: '',
  },
];

export const QUICK_INSERT_CHIPS = [
  { label: 'porcion', snippet: 'porcion x --> 0 $', hint: 'Declarar variable entera' },
  { label: '-->', snippet: ' --> ', hint: 'Operador de asignación' },
  { label: '$', snippet: ' $', hint: 'Terminador de sentencia' },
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
  { label: 'ponsarten()', snippet: 'x <# ponsarten() $', hint: 'Leer desde stdin' },
];
