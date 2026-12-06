// Generated from c:/Users/lopez/Desktop/SlapChop/coci/src/main/antlr4/com/slapchop/slapchop.g4 by ANTLR 4.13.1
import org.antlr.v4.runtime.tree.ParseTreeListener;

/**
 * This interface defines a complete listener for a parse tree produced by
 * {@link slapchopParser}.
 */
public interface slapchopListener extends ParseTreeListener {
	/**
	 * Enter a parse tree produced by {@link slapchopParser#programa}.
	 * @param ctx the parse tree
	 */
	void enterPrograma(slapchopParser.ProgramaContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#programa}.
	 * @param ctx the parse tree
	 */
	void exitPrograma(slapchopParser.ProgramaContext ctx);
	/**
	 * Enter a parse tree produced by {@link slapchopParser#cocina}.
	 * @param ctx the parse tree
	 */
	void enterCocina(slapchopParser.CocinaContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#cocina}.
	 * @param ctx the parse tree
	 */
	void exitCocina(slapchopParser.CocinaContext ctx);
	/**
	 * Enter a parse tree produced by {@link slapchopParser#ingrediente}.
	 * @param ctx the parse tree
	 */
	void enterIngrediente(slapchopParser.IngredienteContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#ingrediente}.
	 * @param ctx the parse tree
	 */
	void exitIngrediente(slapchopParser.IngredienteContext ctx);
	/**
	 * Enter a parse tree produced by {@link slapchopParser#cantidad}.
	 * @param ctx the parse tree
	 */
	void enterCantidad(slapchopParser.CantidadContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#cantidad}.
	 * @param ctx the parse tree
	 */
	void exitCantidad(slapchopParser.CantidadContext ctx);
	/**
	 * Enter a parse tree produced by {@link slapchopParser#agregar}.
	 * @param ctx the parse tree
	 */
	void enterAgregar(slapchopParser.AgregarContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#agregar}.
	 * @param ctx the parse tree
	 */
	void exitAgregar(slapchopParser.AgregarContext ctx);
	/**
	 * Enter a parse tree produced by {@link slapchopParser#poner}.
	 * @param ctx the parse tree
	 */
	void enterPoner(slapchopParser.PonerContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#poner}.
	 * @param ctx the parse tree
	 */
	void exitPoner(slapchopParser.PonerContext ctx);
	/**
	 * Enter a parse tree produced by {@link slapchopParser#calculo}.
	 * @param ctx the parse tree
	 */
	void enterCalculo(slapchopParser.CalculoContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#calculo}.
	 * @param ctx the parse tree
	 */
	void exitCalculo(slapchopParser.CalculoContext ctx);
	/**
	 * Enter a parse tree produced by {@link slapchopParser#alimento}.
	 * @param ctx the parse tree
	 */
	void enterAlimento(slapchopParser.AlimentoContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#alimento}.
	 * @param ctx the parse tree
	 */
	void exitAlimento(slapchopParser.AlimentoContext ctx);
	/**
	 * Enter a parse tree produced by {@link slapchopParser#racion}.
	 * @param ctx the parse tree
	 */
	void enterRacion(slapchopParser.RacionContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#racion}.
	 * @param ctx the parse tree
	 */
	void exitRacion(slapchopParser.RacionContext ctx);
	/**
	 * Enter a parse tree produced by {@link slapchopParser#proporcion}.
	 * @param ctx the parse tree
	 */
	void enterProporcion(slapchopParser.ProporcionContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#proporcion}.
	 * @param ctx the parse tree
	 */
	void exitProporcion(slapchopParser.ProporcionContext ctx);
	/**
	 * Enter a parse tree produced by {@link slapchopParser#lleva}.
	 * @param ctx the parse tree
	 */
	void enterLleva(slapchopParser.LlevaContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#lleva}.
	 * @param ctx the parse tree
	 */
	void exitLleva(slapchopParser.LlevaContext ctx);
	/**
	 * Enter a parse tree produced by the {@code cicloWhile}
	 * labeled alternative in {@link slapchopParser#tiempo}.
	 * @param ctx the parse tree
	 */
	void enterCicloWhile(slapchopParser.CicloWhileContext ctx);
	/**
	 * Exit a parse tree produced by the {@code cicloWhile}
	 * labeled alternative in {@link slapchopParser#tiempo}.
	 * @param ctx the parse tree
	 */
	void exitCicloWhile(slapchopParser.CicloWhileContext ctx);
	/**
	 * Enter a parse tree produced by the {@code cicloFor}
	 * labeled alternative in {@link slapchopParser#tiempo}.
	 * @param ctx the parse tree
	 */
	void enterCicloFor(slapchopParser.CicloForContext ctx);
	/**
	 * Exit a parse tree produced by the {@code cicloFor}
	 * labeled alternative in {@link slapchopParser#tiempo}.
	 * @param ctx the parse tree
	 */
	void exitCicloFor(slapchopParser.CicloForContext ctx);
	/**
	 * Enter a parse tree produced by {@link slapchopParser#incremento}.
	 * @param ctx the parse tree
	 */
	void enterIncremento(slapchopParser.IncrementoContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#incremento}.
	 * @param ctx the parse tree
	 */
	void exitIncremento(slapchopParser.IncrementoContext ctx);
	/**
	 * Enter a parse tree produced by {@link slapchopParser#comparar}.
	 * @param ctx the parse tree
	 */
	void enterComparar(slapchopParser.CompararContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#comparar}.
	 * @param ctx the parse tree
	 */
	void exitComparar(slapchopParser.CompararContext ctx);
	/**
	 * Enter a parse tree produced by {@link slapchopParser#es}.
	 * @param ctx the parse tree
	 */
	void enterEs(slapchopParser.EsContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#es}.
	 * @param ctx the parse tree
	 */
	void exitEs(slapchopParser.EsContext ctx);
	/**
	 * Enter a parse tree produced by {@link slapchopParser#foto}.
	 * @param ctx the parse tree
	 */
	void enterFoto(slapchopParser.FotoContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#foto}.
	 * @param ctx the parse tree
	 */
	void exitFoto(slapchopParser.FotoContext ctx);
	/**
	 * Enter a parse tree produced by {@link slapchopParser#recetario}.
	 * @param ctx the parse tree
	 */
	void enterRecetario(slapchopParser.RecetarioContext ctx);
	/**
	 * Exit a parse tree produced by {@link slapchopParser#recetario}.
	 * @param ctx the parse tree
	 */
	void exitRecetario(slapchopParser.RecetarioContext ctx);
}