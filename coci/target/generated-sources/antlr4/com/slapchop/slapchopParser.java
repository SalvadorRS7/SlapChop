// Generated from com\slapchop\slapchop.g4 by ANTLR 4.9.2
package com.slapchop;
import org.antlr.v4.runtime.atn.*;
import org.antlr.v4.runtime.dfa.DFA;
import org.antlr.v4.runtime.*;
import org.antlr.v4.runtime.misc.*;
import org.antlr.v4.runtime.tree.*;
import java.util.List;
import java.util.Iterator;
import java.util.ArrayList;

@SuppressWarnings({"all", "warnings", "unchecked", "unused", "cast"})
public class slapchopParser extends Parser {
	static { RuntimeMetaData.checkVersion("4.9.2", RuntimeMetaData.VERSION); }

	protected static final DFA[] _decisionToDFA;
	protected static final PredictionContextCache _sharedContextCache =
		new PredictionContextCache();
	public static final int
		OP_SUM=1, OP_RES=2, OP_MUL=3, OP_DIV=4, OP_POTE=5, OP_RAI=6, PAR_D=7, 
		PAR_I=8, LLA_D=9, LLA_I=10, PUN_COM=11, GATO=12, TERMINA=13, SERVIR=14, 
		RECETARIO=15, INCREMENTO=16, IF=17, ELSEIF=18, ELSE=19, WHILE=20, FOR=21, 
		OR=22, AND=23, NOT=24, IMRPIMIR=25, LEER=26, OP_COMENTARIO=27, OP_MAYA=28, 
		OP_MENA=29, OP_ASIGNAR=30, OP_IGUAL=31, OP_MAYA_IGUAL=32, OP_MENA_IGUAL=33, 
		OP_DIFERENTE=34, ENTERO=35, FLOAT=36, CADENA=37, BOOL=38, CHAR=39, PORCION=40, 
		GRAMO=41, RECETA=42, CEBOLLA=43, CHARAL=44, INGREDIENTE=45, WS=46;
	public static final int
		RULE_cocina = 0, RULE_ingrediente = 1, RULE_comentario = 2, RULE_cantidad = 3, 
		RULE_agregar = 4, RULE_calculo = 5, RULE_alimento = 6, RULE_racion = 7, 
		RULE_lleva = 8, RULE_tiempo = 9, RULE_comparar = 10, RULE_es = 11, RULE_foto = 12, 
		RULE_recetario = 13, RULE_proporcion = 14;
	private static String[] makeRuleNames() {
		return new String[] {
			"cocina", "ingrediente", "comentario", "cantidad", "agregar", "calculo", 
			"alimento", "racion", "lleva", "tiempo", "comparar", "es", "foto", "recetario", 
			"proporcion"
		};
	}
	public static final String[] ruleNames = makeRuleNames();

	private static String[] makeLiteralNames() {
		return new String[] {
			null, "'+'", "'-'", "'*'", "'/'", "'^'", "'*/'", "'('", "')'", "'{'", 
			"'}'", "'$'", "'#'", "'!'", "'#>'", "'<#'", "'++'", "'servilleta'", "'trapo'", 
			"'mancha'", "'microondas'", "'guisar'", "'horno'", "'a\u00F1adir'", "'quitamos'", 
			"'servir'", "'ponsarten'", null, "'trigliceridos'", "'colesterol'", "'-->'", 
			"'<-->'", "'fideo'", "'pepino'", "'aceituna'", "'porcion'", "'gramo'", 
			"'receta'", "'cebolla'", "'charal'"
		};
	}
	private static final String[] _LITERAL_NAMES = makeLiteralNames();
	private static String[] makeSymbolicNames() {
		return new String[] {
			null, "OP_SUM", "OP_RES", "OP_MUL", "OP_DIV", "OP_POTE", "OP_RAI", "PAR_D", 
			"PAR_I", "LLA_D", "LLA_I", "PUN_COM", "GATO", "TERMINA", "SERVIR", "RECETARIO", 
			"INCREMENTO", "IF", "ELSEIF", "ELSE", "WHILE", "FOR", "OR", "AND", "NOT", 
			"IMRPIMIR", "LEER", "OP_COMENTARIO", "OP_MAYA", "OP_MENA", "OP_ASIGNAR", 
			"OP_IGUAL", "OP_MAYA_IGUAL", "OP_MENA_IGUAL", "OP_DIFERENTE", "ENTERO", 
			"FLOAT", "CADENA", "BOOL", "CHAR", "PORCION", "GRAMO", "RECETA", "CEBOLLA", 
			"CHARAL", "INGREDIENTE", "WS"
		};
	}
	private static final String[] _SYMBOLIC_NAMES = makeSymbolicNames();
	public static final Vocabulary VOCABULARY = new VocabularyImpl(_LITERAL_NAMES, _SYMBOLIC_NAMES);

	/**
	 * @deprecated Use {@link #VOCABULARY} instead.
	 */
	@Deprecated
	public static final String[] tokenNames;
	static {
		tokenNames = new String[_SYMBOLIC_NAMES.length];
		for (int i = 0; i < tokenNames.length; i++) {
			tokenNames[i] = VOCABULARY.getLiteralName(i);
			if (tokenNames[i] == null) {
				tokenNames[i] = VOCABULARY.getSymbolicName(i);
			}

			if (tokenNames[i] == null) {
				tokenNames[i] = "<INVALID>";
			}
		}
	}

	@Override
	@Deprecated
	public String[] getTokenNames() {
		return tokenNames;
	}

	@Override

	public Vocabulary getVocabulary() {
		return VOCABULARY;
	}

	@Override
	public String getGrammarFileName() { return "slapchop.g4"; }

	@Override
	public String[] getRuleNames() { return ruleNames; }

	@Override
	public String getSerializedATN() { return _serializedATN; }

	@Override
	public ATN getATN() { return _ATN; }

	public slapchopParser(TokenStream input) {
		super(input);
		_interp = new ParserATNSimulator(this,_ATN,_decisionToDFA,_sharedContextCache);
	}

	public static class CocinaContext extends ParserRuleContext {
		public List<IngredienteContext> ingrediente() {
			return getRuleContexts(IngredienteContext.class);
		}
		public IngredienteContext ingrediente(int i) {
			return getRuleContext(IngredienteContext.class,i);
		}
		public CocinaContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_cocina; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterCocina(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitCocina(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitCocina(this);
			else return visitor.visitChildren(this);
		}
	}

	public final CocinaContext cocina() throws RecognitionException {
		CocinaContext _localctx = new CocinaContext(_ctx, getState());
		enterRule(_localctx, 0, RULE_cocina);
		int _la;
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(31); 
			_errHandler.sync(this);
			_la = _input.LA(1);
			do {
				{
				{
				setState(30);
				ingrediente();
				}
				}
				setState(33); 
				_errHandler.sync(this);
				_la = _input.LA(1);
			} while ( (((_la) & ~0x3f) == 0 && ((1L << _la) & ((1L << PAR_D) | (1L << GATO) | (1L << IMRPIMIR) | (1L << OP_COMENTARIO) | (1L << ENTERO) | (1L << FLOAT) | (1L << CADENA) | (1L << BOOL) | (1L << CHAR) | (1L << PORCION) | (1L << GRAMO) | (1L << RECETA) | (1L << INGREDIENTE))) != 0) );
			}
		}
		catch (RecognitionException re) {
			_localctx.exception = re;
			_errHandler.reportError(this, re);
			_errHandler.recover(this, re);
		}
		finally {
			exitRule();
		}
		return _localctx;
	}

	public static class IngredienteContext extends ParserRuleContext {
		public AgregarContext agregar() {
			return getRuleContext(AgregarContext.class,0);
		}
		public CalculoContext calculo() {
			return getRuleContext(CalculoContext.class,0);
		}
		public LlevaContext lleva() {
			return getRuleContext(LlevaContext.class,0);
		}
		public CompararContext comparar() {
			return getRuleContext(CompararContext.class,0);
		}
		public FotoContext foto() {
			return getRuleContext(FotoContext.class,0);
		}
		public RecetarioContext recetario() {
			return getRuleContext(RecetarioContext.class,0);
		}
		public TiempoContext tiempo() {
			return getRuleContext(TiempoContext.class,0);
		}
		public ComentarioContext comentario() {
			return getRuleContext(ComentarioContext.class,0);
		}
		public TerminalNode PUN_COM() { return getToken(slapchopParser.PUN_COM, 0); }
		public IngredienteContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_ingrediente; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterIngrediente(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitIngrediente(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitIngrediente(this);
			else return visitor.visitChildren(this);
		}
	}

	public final IngredienteContext ingrediente() throws RecognitionException {
		IngredienteContext _localctx = new IngredienteContext(_ctx, getState());
		enterRule(_localctx, 2, RULE_ingrediente);
		int _la;
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(43);
			_errHandler.sync(this);
			switch ( getInterpreter().adaptivePredict(_input,1,_ctx) ) {
			case 1:
				{
				setState(35);
				agregar();
				}
				break;
			case 2:
				{
				setState(36);
				calculo();
				}
				break;
			case 3:
				{
				setState(37);
				lleva();
				}
				break;
			case 4:
				{
				setState(38);
				comparar();
				}
				break;
			case 5:
				{
				setState(39);
				foto();
				}
				break;
			case 6:
				{
				setState(40);
				recetario();
				}
				break;
			case 7:
				{
				setState(41);
				tiempo();
				}
				break;
			case 8:
				{
				setState(42);
				comentario();
				}
				break;
			}
			setState(46);
			_errHandler.sync(this);
			_la = _input.LA(1);
			if (_la==PUN_COM) {
				{
				setState(45);
				match(PUN_COM);
				}
			}

			}
		}
		catch (RecognitionException re) {
			_localctx.exception = re;
			_errHandler.reportError(this, re);
			_errHandler.recover(this, re);
		}
		finally {
			exitRule();
		}
		return _localctx;
	}

	public static class ComentarioContext extends ParserRuleContext {
		public TerminalNode OP_COMENTARIO() { return getToken(slapchopParser.OP_COMENTARIO, 0); }
		public ComentarioContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_comentario; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterComentario(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitComentario(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitComentario(this);
			else return visitor.visitChildren(this);
		}
	}

	public final ComentarioContext comentario() throws RecognitionException {
		ComentarioContext _localctx = new ComentarioContext(_ctx, getState());
		enterRule(_localctx, 4, RULE_comentario);
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(48);
			match(OP_COMENTARIO);
			}
		}
		catch (RecognitionException re) {
			_localctx.exception = re;
			_errHandler.reportError(this, re);
			_errHandler.recover(this, re);
		}
		finally {
			exitRule();
		}
		return _localctx;
	}

	public static class CantidadContext extends ParserRuleContext {
		public TerminalNode INGREDIENTE() { return getToken(slapchopParser.INGREDIENTE, 0); }
		public TerminalNode ENTERO() { return getToken(slapchopParser.ENTERO, 0); }
		public TerminalNode FLOAT() { return getToken(slapchopParser.FLOAT, 0); }
		public TerminalNode BOOL() { return getToken(slapchopParser.BOOL, 0); }
		public TerminalNode CHAR() { return getToken(slapchopParser.CHAR, 0); }
		public TerminalNode CADENA() { return getToken(slapchopParser.CADENA, 0); }
		public CantidadContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_cantidad; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterCantidad(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitCantidad(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitCantidad(this);
			else return visitor.visitChildren(this);
		}
	}

	public final CantidadContext cantidad() throws RecognitionException {
		CantidadContext _localctx = new CantidadContext(_ctx, getState());
		enterRule(_localctx, 6, RULE_cantidad);
		int _la;
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(51);
			_errHandler.sync(this);
			_la = _input.LA(1);
			if ((((_la) & ~0x3f) == 0 && ((1L << _la) & ((1L << ENTERO) | (1L << FLOAT) | (1L << CADENA) | (1L << BOOL) | (1L << CHAR))) != 0)) {
				{
				setState(50);
				_la = _input.LA(1);
				if ( !((((_la) & ~0x3f) == 0 && ((1L << _la) & ((1L << ENTERO) | (1L << FLOAT) | (1L << CADENA) | (1L << BOOL) | (1L << CHAR))) != 0)) ) {
				_errHandler.recoverInline(this);
				}
				else {
					if ( _input.LA(1)==Token.EOF ) matchedEOF = true;
					_errHandler.reportMatch(this);
					consume();
				}
				}
			}

			setState(53);
			match(INGREDIENTE);
			}
		}
		catch (RecognitionException re) {
			_localctx.exception = re;
			_errHandler.reportError(this, re);
			_errHandler.recover(this, re);
		}
		finally {
			exitRule();
		}
		return _localctx;
	}

	public static class AgregarContext extends ParserRuleContext {
		public CantidadContext cantidad() {
			return getRuleContext(CantidadContext.class,0);
		}
		public TerminalNode OP_ASIGNAR() { return getToken(slapchopParser.OP_ASIGNAR, 0); }
		public CalculoContext calculo() {
			return getRuleContext(CalculoContext.class,0);
		}
		public AgregarContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_agregar; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterAgregar(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitAgregar(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitAgregar(this);
			else return visitor.visitChildren(this);
		}
	}

	public final AgregarContext agregar() throws RecognitionException {
		AgregarContext _localctx = new AgregarContext(_ctx, getState());
		enterRule(_localctx, 8, RULE_agregar);
		int _la;
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(55);
			cantidad();
			setState(58);
			_errHandler.sync(this);
			_la = _input.LA(1);
			if (_la==OP_ASIGNAR) {
				{
				setState(56);
				match(OP_ASIGNAR);
				setState(57);
				calculo();
				}
			}

			}
		}
		catch (RecognitionException re) {
			_localctx.exception = re;
			_errHandler.reportError(this, re);
			_errHandler.recover(this, re);
		}
		finally {
			exitRule();
		}
		return _localctx;
	}

	public static class CalculoContext extends ParserRuleContext {
		public List<AlimentoContext> alimento() {
			return getRuleContexts(AlimentoContext.class);
		}
		public AlimentoContext alimento(int i) {
			return getRuleContext(AlimentoContext.class,i);
		}
		public List<TerminalNode> OP_SUM() { return getTokens(slapchopParser.OP_SUM); }
		public TerminalNode OP_SUM(int i) {
			return getToken(slapchopParser.OP_SUM, i);
		}
		public List<TerminalNode> OP_RES() { return getTokens(slapchopParser.OP_RES); }
		public TerminalNode OP_RES(int i) {
			return getToken(slapchopParser.OP_RES, i);
		}
		public CalculoContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_calculo; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterCalculo(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitCalculo(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitCalculo(this);
			else return visitor.visitChildren(this);
		}
	}

	public final CalculoContext calculo() throws RecognitionException {
		CalculoContext _localctx = new CalculoContext(_ctx, getState());
		enterRule(_localctx, 10, RULE_calculo);
		int _la;
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(60);
			alimento();
			setState(65);
			_errHandler.sync(this);
			_la = _input.LA(1);
			while (_la==OP_SUM || _la==OP_RES) {
				{
				{
				setState(61);
				_la = _input.LA(1);
				if ( !(_la==OP_SUM || _la==OP_RES) ) {
				_errHandler.recoverInline(this);
				}
				else {
					if ( _input.LA(1)==Token.EOF ) matchedEOF = true;
					_errHandler.reportMatch(this);
					consume();
				}
				setState(62);
				alimento();
				}
				}
				setState(67);
				_errHandler.sync(this);
				_la = _input.LA(1);
			}
			}
		}
		catch (RecognitionException re) {
			_localctx.exception = re;
			_errHandler.reportError(this, re);
			_errHandler.recover(this, re);
		}
		finally {
			exitRule();
		}
		return _localctx;
	}

	public static class AlimentoContext extends ParserRuleContext {
		public List<RacionContext> racion() {
			return getRuleContexts(RacionContext.class);
		}
		public RacionContext racion(int i) {
			return getRuleContext(RacionContext.class,i);
		}
		public List<TerminalNode> OP_MUL() { return getTokens(slapchopParser.OP_MUL); }
		public TerminalNode OP_MUL(int i) {
			return getToken(slapchopParser.OP_MUL, i);
		}
		public List<TerminalNode> OP_DIV() { return getTokens(slapchopParser.OP_DIV); }
		public TerminalNode OP_DIV(int i) {
			return getToken(slapchopParser.OP_DIV, i);
		}
		public AlimentoContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_alimento; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterAlimento(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitAlimento(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitAlimento(this);
			else return visitor.visitChildren(this);
		}
	}

	public final AlimentoContext alimento() throws RecognitionException {
		AlimentoContext _localctx = new AlimentoContext(_ctx, getState());
		enterRule(_localctx, 12, RULE_alimento);
		int _la;
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(68);
			racion();
			setState(73);
			_errHandler.sync(this);
			_la = _input.LA(1);
			while (_la==OP_MUL || _la==OP_DIV) {
				{
				{
				setState(69);
				_la = _input.LA(1);
				if ( !(_la==OP_MUL || _la==OP_DIV) ) {
				_errHandler.recoverInline(this);
				}
				else {
					if ( _input.LA(1)==Token.EOF ) matchedEOF = true;
					_errHandler.reportMatch(this);
					consume();
				}
				setState(70);
				racion();
				}
				}
				setState(75);
				_errHandler.sync(this);
				_la = _input.LA(1);
			}
			}
		}
		catch (RecognitionException re) {
			_localctx.exception = re;
			_errHandler.reportError(this, re);
			_errHandler.recover(this, re);
		}
		finally {
			exitRule();
		}
		return _localctx;
	}

	public static class RacionContext extends ParserRuleContext {
		public List<ProporcionContext> proporcion() {
			return getRuleContexts(ProporcionContext.class);
		}
		public ProporcionContext proporcion(int i) {
			return getRuleContext(ProporcionContext.class,i);
		}
		public List<TerminalNode> OP_POTE() { return getTokens(slapchopParser.OP_POTE); }
		public TerminalNode OP_POTE(int i) {
			return getToken(slapchopParser.OP_POTE, i);
		}
		public List<TerminalNode> OP_RAI() { return getTokens(slapchopParser.OP_RAI); }
		public TerminalNode OP_RAI(int i) {
			return getToken(slapchopParser.OP_RAI, i);
		}
		public RacionContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_racion; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterRacion(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitRacion(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitRacion(this);
			else return visitor.visitChildren(this);
		}
	}

	public final RacionContext racion() throws RecognitionException {
		RacionContext _localctx = new RacionContext(_ctx, getState());
		enterRule(_localctx, 14, RULE_racion);
		int _la;
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(76);
			proporcion();
			setState(81);
			_errHandler.sync(this);
			_la = _input.LA(1);
			while (_la==OP_POTE || _la==OP_RAI) {
				{
				{
				setState(77);
				_la = _input.LA(1);
				if ( !(_la==OP_POTE || _la==OP_RAI) ) {
				_errHandler.recoverInline(this);
				}
				else {
					if ( _input.LA(1)==Token.EOF ) matchedEOF = true;
					_errHandler.reportMatch(this);
					consume();
				}
				setState(78);
				proporcion();
				}
				}
				setState(83);
				_errHandler.sync(this);
				_la = _input.LA(1);
			}
			}
		}
		catch (RecognitionException re) {
			_localctx.exception = re;
			_errHandler.reportError(this, re);
			_errHandler.recover(this, re);
		}
		finally {
			exitRule();
		}
		return _localctx;
	}

	public static class LlevaContext extends ParserRuleContext {
		public List<TerminalNode> GATO() { return getTokens(slapchopParser.GATO); }
		public TerminalNode GATO(int i) {
			return getToken(slapchopParser.GATO, i);
		}
		public TerminalNode INGREDIENTE() { return getToken(slapchopParser.INGREDIENTE, 0); }
		public TerminalNode IF() { return getToken(slapchopParser.IF, 0); }
		public EsContext es() {
			return getRuleContext(EsContext.class,0);
		}
		public ProporcionContext proporcion() {
			return getRuleContext(ProporcionContext.class,0);
		}
		public List<TerminalNode> TERMINA() { return getTokens(slapchopParser.TERMINA); }
		public TerminalNode TERMINA(int i) {
			return getToken(slapchopParser.TERMINA, i);
		}
		public List<TerminalNode> LLA_D() { return getTokens(slapchopParser.LLA_D); }
		public TerminalNode LLA_D(int i) {
			return getToken(slapchopParser.LLA_D, i);
		}
		public List<CocinaContext> cocina() {
			return getRuleContexts(CocinaContext.class);
		}
		public CocinaContext cocina(int i) {
			return getRuleContext(CocinaContext.class,i);
		}
		public List<TerminalNode> LLA_I() { return getTokens(slapchopParser.LLA_I); }
		public TerminalNode LLA_I(int i) {
			return getToken(slapchopParser.LLA_I, i);
		}
		public List<CompararContext> comparar() {
			return getRuleContexts(CompararContext.class);
		}
		public CompararContext comparar(int i) {
			return getRuleContext(CompararContext.class,i);
		}
		public List<TerminalNode> ELSEIF() { return getTokens(slapchopParser.ELSEIF); }
		public TerminalNode ELSEIF(int i) {
			return getToken(slapchopParser.ELSEIF, i);
		}
		public TerminalNode ELSE() { return getToken(slapchopParser.ELSE, 0); }
		public LlevaContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_lleva; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterLleva(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitLleva(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitLleva(this);
			else return visitor.visitChildren(this);
		}
	}

	public final LlevaContext lleva() throws RecognitionException {
		LlevaContext _localctx = new LlevaContext(_ctx, getState());
		enterRule(_localctx, 16, RULE_lleva);
		int _la;
		try {
			int _alt;
			enterOuterAlt(_localctx, 1);
			{
			setState(84);
			match(GATO);
			setState(85);
			match(INGREDIENTE);
			setState(86);
			match(IF);
			setState(87);
			es();
			setState(88);
			proporcion();
			setState(89);
			match(TERMINA);
			setState(90);
			match(LLA_D);
			setState(91);
			cocina();
			setState(92);
			match(LLA_I);
			setState(103);
			_errHandler.sync(this);
			_alt = getInterpreter().adaptivePredict(_input,8,_ctx);
			while ( _alt!=2 && _alt!=org.antlr.v4.runtime.atn.ATN.INVALID_ALT_NUMBER ) {
				if ( _alt==1 ) {
					{
					{
					setState(93);
					match(GATO);
					setState(94);
					comparar();
					setState(95);
					match(TERMINA);
					setState(96);
					match(ELSEIF);
					setState(97);
					match(LLA_D);
					setState(98);
					cocina();
					setState(99);
					match(LLA_I);
					}
					} 
				}
				setState(105);
				_errHandler.sync(this);
				_alt = getInterpreter().adaptivePredict(_input,8,_ctx);
			}
			setState(111);
			_errHandler.sync(this);
			_la = _input.LA(1);
			if (_la==ELSE) {
				{
				setState(106);
				match(ELSE);
				setState(107);
				match(LLA_D);
				setState(108);
				cocina();
				setState(109);
				match(LLA_I);
				}
			}

			}
		}
		catch (RecognitionException re) {
			_localctx.exception = re;
			_errHandler.reportError(this, re);
			_errHandler.recover(this, re);
		}
		finally {
			exitRule();
		}
		return _localctx;
	}

	public static class TiempoContext extends ParserRuleContext {
		public List<TerminalNode> GATO() { return getTokens(slapchopParser.GATO); }
		public TerminalNode GATO(int i) {
			return getToken(slapchopParser.GATO, i);
		}
		public CompararContext comparar() {
			return getRuleContext(CompararContext.class,0);
		}
		public TerminalNode WHILE() { return getToken(slapchopParser.WHILE, 0); }
		public TerminalNode TERMINA() { return getToken(slapchopParser.TERMINA, 0); }
		public TerminalNode LLA_D() { return getToken(slapchopParser.LLA_D, 0); }
		public CocinaContext cocina() {
			return getRuleContext(CocinaContext.class,0);
		}
		public TerminalNode LLA_I() { return getToken(slapchopParser.LLA_I, 0); }
		public List<TerminalNode> PUN_COM() { return getTokens(slapchopParser.PUN_COM); }
		public TerminalNode PUN_COM(int i) {
			return getToken(slapchopParser.PUN_COM, i);
		}
		public TerminalNode FOR() { return getToken(slapchopParser.FOR, 0); }
		public List<AgregarContext> agregar() {
			return getRuleContexts(AgregarContext.class);
		}
		public AgregarContext agregar(int i) {
			return getRuleContext(AgregarContext.class,i);
		}
		public TerminalNode INGREDIENTE() { return getToken(slapchopParser.INGREDIENTE, 0); }
		public TerminalNode INCREMENTO() { return getToken(slapchopParser.INCREMENTO, 0); }
		public TiempoContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_tiempo; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterTiempo(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitTiempo(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitTiempo(this);
			else return visitor.visitChildren(this);
		}
	}

	public final TiempoContext tiempo() throws RecognitionException {
		TiempoContext _localctx = new TiempoContext(_ctx, getState());
		enterRule(_localctx, 18, RULE_tiempo);
		try {
			setState(138);
			_errHandler.sync(this);
			switch ( getInterpreter().adaptivePredict(_input,11,_ctx) ) {
			case 1:
				enterOuterAlt(_localctx, 1);
				{
				{
				setState(113);
				match(GATO);
				setState(114);
				comparar();
				setState(115);
				match(WHILE);
				setState(116);
				match(TERMINA);
				setState(117);
				match(LLA_D);
				setState(118);
				cocina();
				setState(119);
				match(LLA_I);
				}
				}
				break;
			case 2:
				enterOuterAlt(_localctx, 2);
				{
				{
				setState(121);
				match(GATO);
				setState(125);
				_errHandler.sync(this);
				switch ( getInterpreter().adaptivePredict(_input,10,_ctx) ) {
				case 1:
					{
					setState(122);
					agregar();
					}
					break;
				case 2:
					{
					setState(123);
					match(INGREDIENTE);
					setState(124);
					match(INCREMENTO);
					}
					break;
				}
				setState(127);
				match(PUN_COM);
				setState(128);
				match(FOR);
				setState(129);
				match(GATO);
				setState(130);
				agregar();
				setState(131);
				match(PUN_COM);
				setState(132);
				comparar();
				setState(133);
				match(TERMINA);
				setState(134);
				match(LLA_D);
				setState(135);
				cocina();
				setState(136);
				match(LLA_I);
				}
				}
				break;
			}
		}
		catch (RecognitionException re) {
			_localctx.exception = re;
			_errHandler.reportError(this, re);
			_errHandler.recover(this, re);
		}
		finally {
			exitRule();
		}
		return _localctx;
	}

	public static class CompararContext extends ParserRuleContext {
		public List<ProporcionContext> proporcion() {
			return getRuleContexts(ProporcionContext.class);
		}
		public ProporcionContext proporcion(int i) {
			return getRuleContext(ProporcionContext.class,i);
		}
		public EsContext es() {
			return getRuleContext(EsContext.class,0);
		}
		public CompararContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_comparar; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterComparar(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitComparar(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitComparar(this);
			else return visitor.visitChildren(this);
		}
	}

	public final CompararContext comparar() throws RecognitionException {
		CompararContext _localctx = new CompararContext(_ctx, getState());
		enterRule(_localctx, 20, RULE_comparar);
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(140);
			proporcion();
			setState(141);
			es();
			setState(142);
			proporcion();
			}
		}
		catch (RecognitionException re) {
			_localctx.exception = re;
			_errHandler.reportError(this, re);
			_errHandler.recover(this, re);
		}
		finally {
			exitRule();
		}
		return _localctx;
	}

	public static class EsContext extends ParserRuleContext {
		public TerminalNode OP_MAYA() { return getToken(slapchopParser.OP_MAYA, 0); }
		public TerminalNode OP_MENA() { return getToken(slapchopParser.OP_MENA, 0); }
		public TerminalNode OP_IGUAL() { return getToken(slapchopParser.OP_IGUAL, 0); }
		public TerminalNode OP_MAYA_IGUAL() { return getToken(slapchopParser.OP_MAYA_IGUAL, 0); }
		public TerminalNode OP_MENA_IGUAL() { return getToken(slapchopParser.OP_MENA_IGUAL, 0); }
		public TerminalNode OP_DIFERENTE() { return getToken(slapchopParser.OP_DIFERENTE, 0); }
		public EsContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_es; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterEs(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitEs(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitEs(this);
			else return visitor.visitChildren(this);
		}
	}

	public final EsContext es() throws RecognitionException {
		EsContext _localctx = new EsContext(_ctx, getState());
		enterRule(_localctx, 22, RULE_es);
		int _la;
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(144);
			_la = _input.LA(1);
			if ( !((((_la) & ~0x3f) == 0 && ((1L << _la) & ((1L << OP_MAYA) | (1L << OP_MENA) | (1L << OP_IGUAL) | (1L << OP_MAYA_IGUAL) | (1L << OP_MENA_IGUAL) | (1L << OP_DIFERENTE))) != 0)) ) {
			_errHandler.recoverInline(this);
			}
			else {
				if ( _input.LA(1)==Token.EOF ) matchedEOF = true;
				_errHandler.reportMatch(this);
				consume();
			}
			}
		}
		catch (RecognitionException re) {
			_localctx.exception = re;
			_errHandler.reportError(this, re);
			_errHandler.recover(this, re);
		}
		finally {
			exitRule();
		}
		return _localctx;
	}

	public static class FotoContext extends ParserRuleContext {
		public TerminalNode IMRPIMIR() { return getToken(slapchopParser.IMRPIMIR, 0); }
		public TerminalNode SERVIR() { return getToken(slapchopParser.SERVIR, 0); }
		public CalculoContext calculo() {
			return getRuleContext(CalculoContext.class,0);
		}
		public TerminalNode PUN_COM() { return getToken(slapchopParser.PUN_COM, 0); }
		public FotoContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_foto; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterFoto(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitFoto(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitFoto(this);
			else return visitor.visitChildren(this);
		}
	}

	public final FotoContext foto() throws RecognitionException {
		FotoContext _localctx = new FotoContext(_ctx, getState());
		enterRule(_localctx, 24, RULE_foto);
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(146);
			match(IMRPIMIR);
			setState(147);
			match(SERVIR);
			setState(148);
			calculo();
			setState(149);
			match(PUN_COM);
			}
		}
		catch (RecognitionException re) {
			_localctx.exception = re;
			_errHandler.reportError(this, re);
			_errHandler.recover(this, re);
		}
		finally {
			exitRule();
		}
		return _localctx;
	}

	public static class RecetarioContext extends ParserRuleContext {
		public TerminalNode INGREDIENTE() { return getToken(slapchopParser.INGREDIENTE, 0); }
		public TerminalNode RECETARIO() { return getToken(slapchopParser.RECETARIO, 0); }
		public TerminalNode LEER() { return getToken(slapchopParser.LEER, 0); }
		public TerminalNode PAR_D() { return getToken(slapchopParser.PAR_D, 0); }
		public TerminalNode PAR_I() { return getToken(slapchopParser.PAR_I, 0); }
		public TerminalNode PUN_COM() { return getToken(slapchopParser.PUN_COM, 0); }
		public RecetarioContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_recetario; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterRecetario(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitRecetario(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitRecetario(this);
			else return visitor.visitChildren(this);
		}
	}

	public final RecetarioContext recetario() throws RecognitionException {
		RecetarioContext _localctx = new RecetarioContext(_ctx, getState());
		enterRule(_localctx, 26, RULE_recetario);
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(151);
			match(INGREDIENTE);
			setState(152);
			match(RECETARIO);
			setState(153);
			match(LEER);
			setState(154);
			match(PAR_D);
			setState(155);
			match(PAR_I);
			setState(156);
			match(PUN_COM);
			}
		}
		catch (RecognitionException re) {
			_localctx.exception = re;
			_errHandler.reportError(this, re);
			_errHandler.recover(this, re);
		}
		finally {
			exitRule();
		}
		return _localctx;
	}

	public static class ProporcionContext extends ParserRuleContext {
		public TerminalNode INGREDIENTE() { return getToken(slapchopParser.INGREDIENTE, 0); }
		public TerminalNode RECETA() { return getToken(slapchopParser.RECETA, 0); }
		public TerminalNode PORCION() { return getToken(slapchopParser.PORCION, 0); }
		public TerminalNode GRAMO() { return getToken(slapchopParser.GRAMO, 0); }
		public TerminalNode PAR_D() { return getToken(slapchopParser.PAR_D, 0); }
		public CalculoContext calculo() {
			return getRuleContext(CalculoContext.class,0);
		}
		public TerminalNode PAR_I() { return getToken(slapchopParser.PAR_I, 0); }
		public ProporcionContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_proporcion; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterProporcion(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitProporcion(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitProporcion(this);
			else return visitor.visitChildren(this);
		}
	}

	public final ProporcionContext proporcion() throws RecognitionException {
		ProporcionContext _localctx = new ProporcionContext(_ctx, getState());
		enterRule(_localctx, 28, RULE_proporcion);
		try {
			setState(166);
			_errHandler.sync(this);
			switch (_input.LA(1)) {
			case INGREDIENTE:
				enterOuterAlt(_localctx, 1);
				{
				setState(158);
				match(INGREDIENTE);
				}
				break;
			case RECETA:
				enterOuterAlt(_localctx, 2);
				{
				setState(159);
				match(RECETA);
				}
				break;
			case PORCION:
				enterOuterAlt(_localctx, 3);
				{
				setState(160);
				match(PORCION);
				}
				break;
			case GRAMO:
				enterOuterAlt(_localctx, 4);
				{
				setState(161);
				match(GRAMO);
				}
				break;
			case PAR_D:
				enterOuterAlt(_localctx, 5);
				{
				setState(162);
				match(PAR_D);
				setState(163);
				calculo();
				setState(164);
				match(PAR_I);
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (RecognitionException re) {
			_localctx.exception = re;
			_errHandler.reportError(this, re);
			_errHandler.recover(this, re);
		}
		finally {
			exitRule();
		}
		return _localctx;
	}

	public static final String _serializedATN =
		"\3\u608b\ua72a\u8133\ub9ed\u417c\u3be7\u7786\u5964\3\60\u00ab\4\2\t\2"+
		"\4\3\t\3\4\4\t\4\4\5\t\5\4\6\t\6\4\7\t\7\4\b\t\b\4\t\t\t\4\n\t\n\4\13"+
		"\t\13\4\f\t\f\4\r\t\r\4\16\t\16\4\17\t\17\4\20\t\20\3\2\6\2\"\n\2\r\2"+
		"\16\2#\3\3\3\3\3\3\3\3\3\3\3\3\3\3\3\3\5\3.\n\3\3\3\5\3\61\n\3\3\4\3\4"+
		"\3\5\5\5\66\n\5\3\5\3\5\3\6\3\6\3\6\5\6=\n\6\3\7\3\7\3\7\7\7B\n\7\f\7"+
		"\16\7E\13\7\3\b\3\b\3\b\7\bJ\n\b\f\b\16\bM\13\b\3\t\3\t\3\t\7\tR\n\t\f"+
		"\t\16\tU\13\t\3\n\3\n\3\n\3\n\3\n\3\n\3\n\3\n\3\n\3\n\3\n\3\n\3\n\3\n"+
		"\3\n\3\n\3\n\7\nh\n\n\f\n\16\nk\13\n\3\n\3\n\3\n\3\n\3\n\5\nr\n\n\3\13"+
		"\3\13\3\13\3\13\3\13\3\13\3\13\3\13\3\13\3\13\3\13\3\13\5\13\u0080\n\13"+
		"\3\13\3\13\3\13\3\13\3\13\3\13\3\13\3\13\3\13\3\13\3\13\5\13\u008d\n\13"+
		"\3\f\3\f\3\f\3\f\3\r\3\r\3\16\3\16\3\16\3\16\3\16\3\17\3\17\3\17\3\17"+
		"\3\17\3\17\3\17\3\20\3\20\3\20\3\20\3\20\3\20\3\20\3\20\5\20\u00a9\n\20"+
		"\3\20\2\2\21\2\4\6\b\n\f\16\20\22\24\26\30\32\34\36\2\7\3\2%)\3\2\3\4"+
		"\3\2\5\6\3\2\7\b\4\2\36\37!$\2\u00b1\2!\3\2\2\2\4-\3\2\2\2\6\62\3\2\2"+
		"\2\b\65\3\2\2\2\n9\3\2\2\2\f>\3\2\2\2\16F\3\2\2\2\20N\3\2\2\2\22V\3\2"+
		"\2\2\24\u008c\3\2\2\2\26\u008e\3\2\2\2\30\u0092\3\2\2\2\32\u0094\3\2\2"+
		"\2\34\u0099\3\2\2\2\36\u00a8\3\2\2\2 \"\5\4\3\2! \3\2\2\2\"#\3\2\2\2#"+
		"!\3\2\2\2#$\3\2\2\2$\3\3\2\2\2%.\5\n\6\2&.\5\f\7\2\'.\5\22\n\2(.\5\26"+
		"\f\2).\5\32\16\2*.\5\34\17\2+.\5\24\13\2,.\5\6\4\2-%\3\2\2\2-&\3\2\2\2"+
		"-\'\3\2\2\2-(\3\2\2\2-)\3\2\2\2-*\3\2\2\2-+\3\2\2\2-,\3\2\2\2.\60\3\2"+
		"\2\2/\61\7\r\2\2\60/\3\2\2\2\60\61\3\2\2\2\61\5\3\2\2\2\62\63\7\35\2\2"+
		"\63\7\3\2\2\2\64\66\t\2\2\2\65\64\3\2\2\2\65\66\3\2\2\2\66\67\3\2\2\2"+
		"\678\7/\2\28\t\3\2\2\29<\5\b\5\2:;\7 \2\2;=\5\f\7\2<:\3\2\2\2<=\3\2\2"+
		"\2=\13\3\2\2\2>C\5\16\b\2?@\t\3\2\2@B\5\16\b\2A?\3\2\2\2BE\3\2\2\2CA\3"+
		"\2\2\2CD\3\2\2\2D\r\3\2\2\2EC\3\2\2\2FK\5\20\t\2GH\t\4\2\2HJ\5\20\t\2"+
		"IG\3\2\2\2JM\3\2\2\2KI\3\2\2\2KL\3\2\2\2L\17\3\2\2\2MK\3\2\2\2NS\5\36"+
		"\20\2OP\t\5\2\2PR\5\36\20\2QO\3\2\2\2RU\3\2\2\2SQ\3\2\2\2ST\3\2\2\2T\21"+
		"\3\2\2\2US\3\2\2\2VW\7\16\2\2WX\7/\2\2XY\7\23\2\2YZ\5\30\r\2Z[\5\36\20"+
		"\2[\\\7\17\2\2\\]\7\13\2\2]^\5\2\2\2^i\7\f\2\2_`\7\16\2\2`a\5\26\f\2a"+
		"b\7\17\2\2bc\7\24\2\2cd\7\13\2\2de\5\2\2\2ef\7\f\2\2fh\3\2\2\2g_\3\2\2"+
		"\2hk\3\2\2\2ig\3\2\2\2ij\3\2\2\2jq\3\2\2\2ki\3\2\2\2lm\7\25\2\2mn\7\13"+
		"\2\2no\5\2\2\2op\7\f\2\2pr\3\2\2\2ql\3\2\2\2qr\3\2\2\2r\23\3\2\2\2st\7"+
		"\16\2\2tu\5\26\f\2uv\7\26\2\2vw\7\17\2\2wx\7\13\2\2xy\5\2\2\2yz\7\f\2"+
		"\2z\u008d\3\2\2\2{\177\7\16\2\2|\u0080\5\n\6\2}~\7/\2\2~\u0080\7\22\2"+
		"\2\177|\3\2\2\2\177}\3\2\2\2\u0080\u0081\3\2\2\2\u0081\u0082\7\r\2\2\u0082"+
		"\u0083\7\27\2\2\u0083\u0084\7\16\2\2\u0084\u0085\5\n\6\2\u0085\u0086\7"+
		"\r\2\2\u0086\u0087\5\26\f\2\u0087\u0088\7\17\2\2\u0088\u0089\7\13\2\2"+
		"\u0089\u008a\5\2\2\2\u008a\u008b\7\f\2\2\u008b\u008d\3\2\2\2\u008cs\3"+
		"\2\2\2\u008c{\3\2\2\2\u008d\25\3\2\2\2\u008e\u008f\5\36\20\2\u008f\u0090"+
		"\5\30\r\2\u0090\u0091\5\36\20\2\u0091\27\3\2\2\2\u0092\u0093\t\6\2\2\u0093"+
		"\31\3\2\2\2\u0094\u0095\7\33\2\2\u0095\u0096\7\20\2\2\u0096\u0097\5\f"+
		"\7\2\u0097\u0098\7\r\2\2\u0098\33\3\2\2\2\u0099\u009a\7/\2\2\u009a\u009b"+
		"\7\21\2\2\u009b\u009c\7\34\2\2\u009c\u009d\7\t\2\2\u009d\u009e\7\n\2\2"+
		"\u009e\u009f\7\r\2\2\u009f\35\3\2\2\2\u00a0\u00a9\7/\2\2\u00a1\u00a9\7"+
		",\2\2\u00a2\u00a9\7*\2\2\u00a3\u00a9\7+\2\2\u00a4\u00a5\7\t\2\2\u00a5"+
		"\u00a6\5\f\7\2\u00a6\u00a7\7\n\2\2\u00a7\u00a9\3\2\2\2\u00a8\u00a0\3\2"+
		"\2\2\u00a8\u00a1\3\2\2\2\u00a8\u00a2\3\2\2\2\u00a8\u00a3\3\2\2\2\u00a8"+
		"\u00a4\3\2\2\2\u00a9\37\3\2\2\2\17#-\60\65<CKSiq\177\u008c\u00a8";
	public static final ATN _ATN =
		new ATNDeserializer().deserialize(_serializedATN.toCharArray());
	static {
		_decisionToDFA = new DFA[_ATN.getNumberOfDecisions()];
		for (int i = 0; i < _ATN.getNumberOfDecisions(); i++) {
			_decisionToDFA[i] = new DFA(_ATN.getDecisionState(i), i);
		}
	}
}