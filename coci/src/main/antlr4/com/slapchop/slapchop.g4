grammar slapchop;

// Punto de entrada: el EOF obliga al parser a consumir TODO el archivo
programa : cocina EOF ;

// Un bloque de instrucciones (también se usa dentro de { ... })
cocina : ingrediente+ ;

// Cada instrucción simple termina en '$'; lleva y tiempo terminan en '}'
ingrediente
    : (agregar | poner | calculo | comparar | foto | recetario | incremento) PUN_COM
    | lleva
    | tiempo
    ;

// Declaración (con tipo) o asignación (sin tipo)
cantidad : ENTERO | FLOAT | BOOL | CHAR | CADENA ;
agregar  : cantidad INGREDIENTE (OP_ASIGNAR (comparar | calculo))? ;
poner    : INGREDIENTE OP_ASIGNAR (comparar | calculo) ;

// Aritmética, de menor a mayor precedencia
calculo  : alimento ((OP_SUM | OP_RES) alimento)* ;
alimento : racion ((OP_MUL | OP_DIV) racion)* ;
racion   : proporcion ((OP_POTE | OP_RAI) proporcion)* ;

// Operandos
proporcion : INGREDIENTE | RECETA | PORCION | GRAMO | VERDADERO | FALSO
           | PAR_I calculo PAR_D ;

// Condicional: # a trigliceridos b ! servilleta { ... } # a <--> b ! trapo { ... } mancha { ... }
lleva : GATO comparar TERMINA IF LLA_I cocina LLA_D
        (GATO comparar TERMINA ELSEIF LLA_I cocina LLA_D)*
        (ELSE LLA_I cocina LLA_D)? ;

// Ciclos
tiempo
    : GATO comparar WHILE TERMINA LLA_I cocina LLA_D                                      # cicloWhile
    | GATO agregar PUN_COM comparar PUN_COM incremento FOR TERMINA LLA_I cocina LLA_D    # cicloFor
    ;

incremento : INGREDIENTE INCREMENTO ;

comparar : proporcion es proporcion ;
es : OP_MAYA | OP_MENA | OP_IGUAL | OP_MAYA_IGUAL | OP_MENA_IGUAL | OP_DIFERENTE ;

foto      : IMRPIMIR SERVIR calculo ;
recetario : INGREDIENTE RECETARIO LEER PAR_I PAR_D ;

// ---------------- LEXER ----------------
OP_SUM : '+' ;
OP_RES : '-' ;
OP_MUL : '*' ;
OP_DIV : '/' ;
OP_POTE : '^' ;
OP_RAI : '*/' ;
PAR_I : '(' ;
PAR_D : ')' ;
LLA_I : '{' ;
LLA_D : '}' ;
PUN_COM : '$' ;
GATO : '#' ;
TERMINA : '!' ;
SERVIR : '#>' ;
RECETARIO : '<#' ;
INCREMENTO : '++' ;

IF : 'servilleta' ;
ELSEIF : 'trapo' ;
ELSE : 'mancha' ;
WHILE : 'microondas' ;
FOR : 'guisar' ;
OR : 'horno' ;
AND : 'añadir' ;
NOT : 'quitamos' ;

IMRPIMIR : 'servir' ;
LEER : 'ponsarten' ;

OP_MAYA : 'trigliceridos' ;
OP_MENA : 'colesterol' ;
OP_ASIGNAR : '-->' ;
OP_IGUAL : '<-->' ;
OP_MAYA_IGUAL : 'fideo' ;
OP_MENA_IGUAL : 'pepino' ;
OP_DIFERENTE : 'aceituna' ;

ENTERO : 'porcion' ;
FLOAT : 'gramo' ;
CADENA : 'receta' ;
BOOL : 'cebolla' ;
CHAR : 'charal' ;

VERDADERO : 'tambien' ;
FALSO : 'tamal' ;

PORCION : [0-9]+ ;
GRAMO : [0-9]+ '.' [0-9]+ ;
RECETA : '"' ~["\r\n]* '"' ;

INGREDIENTE : [a-zA-Z_][a-zA-Z0-9_]* ;

COMENTARIO : '---E' ~[\r\n]* -> skip ;
WS : [ \t\r\n]+ -> skip ;