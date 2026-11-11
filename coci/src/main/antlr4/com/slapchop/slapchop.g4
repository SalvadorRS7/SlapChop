grammar slapchop;

//La instruccion cocina inicializa el programa/lenguaje.
cocina : ingrediente+ ;
//La instruccion ingrediente nos indica que el programa tiene varias funciones lo cual nos permitira dirigirnos a la funcion que requeramos.
ingrediente : (agregar | calculo | lleva | comparar | foto | recetario | tiempo | comentario) PUN_COM? ;
//La instruccion solo realiza comentarios
comentario : OP_COMENTARIO ;
//La instruccion cantidad definira el tipo de dato que tengra la variable.
cantidad : (ENTERO | FLOAT | BOOL | CHAR | CADENA)? INGREDIENTE;
//La instruccion agregar le asigna valores a la variable
agregar : cantidad ('-->' calculo)? ;
//La instruccion calculo indica que si los ingredientes (alimentos) se deben sumar o restar.
calculo : alimento ((OP_SUM | OP_RES) alimento)* ;
//La instruccion alimento indica si la racion se debe multiplicar o dividir.
alimento : racion ((OP_MUL | OP_DIV) racion)* ;
//La instruccion racion realiza la potencia o la raiz de la proporcion.
racion : proporcion ((OP_POTE | OP_RAI) proporcion)* ;
//La instruccion lleva nos dara condicionales que nos indicara si lleva o no lleva instrucciones de cocina y/o ingredentes
lleva : GATO INGREDIENTE IF es proporcion TERMINA LLA_D cocina LLA_I (GATO comparar TERMINA ELSEIF LLA_D cocina LLA_I)* (ELSE LLA_D cocina LLA_I)? ;
//La instruccion tiempo indica por cuanto tiempo se debe realizar la cocina o el ingrediente.
tiempo : (GATO comparar WHILE TERMINA LLA_D cocina LLA_I) | (GATO (agregar | INGREDIENTE INCREMENTO) PUN_COM FOR GATO agregar PUN_COM comparar TERMINA LLA_D cocina LLA_I) ;
//La instruccion comparar nos permite comparar ingredientes o como lo dice la intruccion porciones.
comparar : proporcion es proporcion ;
//La instruccion es nos permite escoger o utilizar los operadores de comparacion.
es: (OP_MAYA | OP_MENA | OP_IGUAL | OP_MAYA_IGUAL | OP_MENA_IGUAL | OP_DIFERENTE) ;
//la instruccion foto nos permitira ver la informacion de las instrucciones que se le indique.
foto : IMRPIMIR SERVIR calculo PUN_COM ;
//La instruccion recetario solicitara o leera la informacion informacion necesaria y se le asiganar a un ingrediente.
recetario : INGREDIENTE RECETARIO LEER PAR_D PAR_I PUN_COM ;
//La instruccion proporcion indica en que identificador se encuentra el dato o si es requerido hacer alguna otra operacion.
proporcion : INGREDIENTE | RECETA | PORCION | GRAMO | PAR_D calculo PAR_I;
//platillo : INGREDIENTE | RECETA | PORCION | GRAMO ;//| IPAR expresion DPAR ;

//Simbolos o iconos requeridos para indicar operaciones o limitaciones.
OP_SUM : '+' ;
OP_RES : '-' ;
OP_MUL : '*' ;
OP_DIV : '/' ;
OP_POTE : '^' ;
OP_RAI : '*/' ;
PAR_D : '(' ;
PAR_I : ')' ;
LLA_D : '{' ;
LLA_I : '}' ;
PUN_COM : '$' ;
GATO : '#';
TERMINA : '!' ;
SERVIR : '#>' ;
RECETARIO : '<#' ;
INCREMENTO : '++' ;

//Tokens definidos para realizar ciclos o condiciones de true o false
IF : 'servilleta' ;
ELSEIF : 'trapo' ;
ELSE : 'mancha' ;
WHILE : 'microondas' ;
FOR : 'guisar' ;
OR : 'horno' ;
AND : 'añadir' ;
NOT : 'quitamos' ;

//Tokens que nos identificara si se hara lectura, impresion o solo se comentara sin alterar las instrucciones.
IMRPIMIR : 'servir' ;
LEER : 'ponsarten' ;
OP_COMENTARIO : '---E' ~[\r\n]* ('\r' | '\n')? -> skip ;

//Tokens de comparacion
OP_MAYA : 'trigliceridos' ;
OP_MENA : 'colesterol' ;
OP_ASIGNAR : '-->' ;
OP_IGUAL : '<-->' ;
OP_MAYA_IGUAL : 'fideo' ;
OP_MENA_IGUAL : 'pepino' ;
OP_DIFERENTE : 'aceituna' ;

//Tokens de identificadores de tipo de variable
ENTERO : 'porcion' ;
FLOAT : 'gramo' ;
CADENA : 'receta' ;
BOOL : 'cebolla' ;
CHAR : 'charal' ;

//formatos en los que se admite los datos.
PORCION : [0-9]+ ;
GRAMO : [0-9]+ '.' [0-9]+ ;
RECETA : '"' [a-zA-Z][a-zA-Z0-9]* '"' ;
CEBOLLA : 'tambien' | 'tamal' ;
CHARAL : [a-zA-Z] ;

INGREDIENTE : [a-zA-Z][a-zA-Z0-9]* ;
WS : [ \t\r\n]+ -> skip ;