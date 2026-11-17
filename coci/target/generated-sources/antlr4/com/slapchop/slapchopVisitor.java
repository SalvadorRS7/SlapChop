// Generated from com\slapchop\slapchop.g4 by ANTLR 4.9.2
package com.slapchop;
import org.antlr.v4.runtime.tree.ParseTreeVisitor;

/**
 * This interface defines a complete generic visitor for a parse tree produced
 * by {@link slapchopParser}.
 *
 * @param <T> The return type of the visit operation. Use {@link Void} for
 * operations with no return type.
 */
public interface slapchopVisitor<T> extends ParseTreeVisitor<T> {
	/**
	 * Visit a parse tree produced by {@link slapchopParser#programa}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitPrograma(slapchopParser.ProgramaContext ctx);
	/**
	 * Visit a parse tree produced by {@link slapchopParser#cocina}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitCocina(slapchopParser.CocinaContext ctx);
	/**
	 * Visit a parse tree produced by {@link slapchopParser#ingrediente}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitIngrediente(slapchopParser.IngredienteContext ctx);
	/**
	 * Visit a parse tree produced by {@link slapchopParser#cantidad}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitCantidad(slapchopParser.CantidadContext ctx);
	/**
	 * Visit a parse tree produced by {@link slapchopParser#agregar}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitAgregar(slapchopParser.AgregarContext ctx);
	/**
	 * Visit a parse tree produced by {@link slapchopParser#poner}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitPoner(slapchopParser.PonerContext ctx);
	/**
	 * Visit a parse tree produced by {@link slapchopParser#calculo}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitCalculo(slapchopParser.CalculoContext ctx);
	/**
	 * Visit a parse tree produced by {@link slapchopParser#alimento}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitAlimento(slapchopParser.AlimentoContext ctx);
	/**
	 * Visit a parse tree produced by {@link slapchopParser#racion}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitRacion(slapchopParser.RacionContext ctx);
	/**
	 * Visit a parse tree produced by {@link slapchopParser#proporcion}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitProporcion(slapchopParser.ProporcionContext ctx);
	/**
	 * Visit a parse tree produced by {@link slapchopParser#lleva}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitLleva(slapchopParser.LlevaContext ctx);
	/**
	 * Visit a parse tree produced by the {@code cicloWhile}
	 * labeled alternative in {@link slapchopParser#tiempo}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitCicloWhile(slapchopParser.CicloWhileContext ctx);
	/**
	 * Visit a parse tree produced by the {@code cicloFor}
	 * labeled alternative in {@link slapchopParser#tiempo}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitCicloFor(slapchopParser.CicloForContext ctx);
	/**
	 * Visit a parse tree produced by {@link slapchopParser#incremento}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitIncremento(slapchopParser.IncrementoContext ctx);
	/**
	 * Visit a parse tree produced by {@link slapchopParser#comparar}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitComparar(slapchopParser.CompararContext ctx);
	/**
	 * Visit a parse tree produced by {@link slapchopParser#es}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitEs(slapchopParser.EsContext ctx);
	/**
	 * Visit a parse tree produced by {@link slapchopParser#foto}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitFoto(slapchopParser.FotoContext ctx);
	/**
	 * Visit a parse tree produced by {@link slapchopParser#recetario}.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	T visitRecetario(slapchopParser.RecetarioContext ctx);
}