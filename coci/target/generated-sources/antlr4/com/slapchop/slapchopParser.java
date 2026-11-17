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
		OP_SUM=1, OP_RES=2, OP_MUL=3, OP_DIV=4, OP_POTE=5, OP_RAI=6, PAR_I=7, 
		PAR_D=8, LLA_I=9, LLA_D=10, PUN_COM=11, GATO=12, TERMINA=13, SERVIR=14, 
		RECETARIO=15, INCREMENTO=16, IF=17, ELSEIF=18, ELSE=19, WHILE=20, FOR=21, 
		OR=22, AND=23, NOT=24, IMRPIMIR=25, LEER=26, OP_MAYA=27, OP_MENA=28, OP_ASIGNAR=29, 
		OP_IGUAL=30, OP_MAYA_IGUAL=31, OP_MENA_IGUAL=32, OP_DIFERENTE=33, ENTERO=34, 
		FLOAT=35, CADENA=36, BOOL=37, CHAR=38, VERDADERO=39, FALSO=40, PORCION=41, 
		GRAMO=42, RECETA=43, INGREDIENTE=44, COMENTARIO=45, WS=46;
	public static final int
		RULE_programa = 0, RULE_cocina = 1, RULE_ingrediente = 2, RULE_cantidad = 3, 
		RULE_agregar = 4, RULE_poner = 5, RULE_calculo = 6, RULE_alimento = 7, 
		RULE_racion = 8, RULE_proporcion = 9, RULE_lleva = 10, RULE_tiempo = 11, 
		RULE_incremento = 12, RULE_comparar = 13, RULE_es = 14, RULE_foto = 15, 
		RULE_recetario = 16;
	private static String[] makeRuleNames() {
		return new String[] {
			"programa", "cocina", "ingrediente", "cantidad", "agregar", "poner", 
			"calculo", "alimento", "racion", "proporcion", "lleva", "tiempo", "incremento", 
			"comparar", "es", "foto", "recetario"
		};
	}
	public static final String[] ruleNames = makeRuleNames();

	private static String[] makeLiteralNames() {
		return new String[] {
			null, "'+'", "'-'", "'*'", "'/'", "'^'", "'*/'", "'('", "')'", "'{'", 
			"'}'", "'$'", "'#'", "'!'", "'#>'", "'<#'", "'++'", "'servilleta'", "'trapo'", 
			"'mancha'", "'microondas'", "'guisar'", "'horno'", "'a\u00F1adir'", "'quitamos'", 
			"'servir'", "'ponsarten'", "'trigliceridos'", "'colesterol'", "'-->'", 
			"'<-->'", "'fideo'", "'pepino'", "'aceituna'", "'porcion'", "'gramo'", 
			"'receta'", "'cebolla'", "'charal'", "'tambien'", "'tamal'"
		};
	}
	private static final String[] _LITERAL_NAMES = makeLiteralNames();
	private static String[] makeSymbolicNames() {
		return new String[] {
			null, "OP_SUM", "OP_RES", "OP_MUL", "OP_DIV", "OP_POTE", "OP_RAI", "PAR_I", 
			"PAR_D", "LLA_I", "LLA_D", "PUN_COM", "GATO", "TERMINA", "SERVIR", "RECETARIO", 
			"INCREMENTO", "IF", "ELSEIF", "ELSE", "WHILE", "FOR", "OR", "AND", "NOT", 
			"IMRPIMIR", "LEER", "OP_MAYA", "OP_MENA", "OP_ASIGNAR", "OP_IGUAL", "OP_MAYA_IGUAL", 
			"OP_MENA_IGUAL", "OP_DIFERENTE", "ENTERO", "FLOAT", "CADENA", "BOOL", 
			"CHAR", "VERDADERO", "FALSO", "PORCION", "GRAMO", "RECETA", "INGREDIENTE", 
			"COMENTARIO", "WS"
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

	public static class ProgramaContext extends ParserRuleContext {
		public CocinaContext cocina() {
			return getRuleContext(CocinaContext.class,0);
		}
		public TerminalNode EOF() { return getToken(slapchopParser.EOF, 0); }
		public ProgramaContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_programa; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterPrograma(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitPrograma(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitPrograma(this);
			else return visitor.visitChildren(this);
		}
	}

	public final ProgramaContext programa() throws RecognitionException {
		ProgramaContext _localctx = new ProgramaContext(_ctx, getState());
		enterRule(_localctx, 0, RULE_programa);
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(34);
			cocina();
			setState(35);
			match(EOF);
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
		enterRule(_localctx, 2, RULE_cocina);
		int _la;
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(38); 
			_errHandler.sync(this);
			_la = _input.LA(1);
			do {
				{
				{
				setState(37);
				ingrediente();
				}
				}
				setState(40); 
				_errHandler.sync(this);
				_la = _input.LA(1);
			} while ( (((_la) & ~0x3f) == 0 && ((1L << _la) & ((1L << PAR_I) | (1L << GATO) | (1L << IMRPIMIR) | (1L << ENTERO) | (1L << FLOAT) | (1L << CADENA) | (1L << BOOL) | (1L << CHAR) | (1L << VERDADERO) | (1L << FALSO) | (1L << PORCION) | (1L << GRAMO) | (1L << RECETA) | (1L << INGREDIENTE))) != 0) );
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
		public TerminalNode PUN_COM() { return getToken(slapchopParser.PUN_COM, 0); }
		public AgregarContext agregar() {
			return getRuleContext(AgregarContext.class,0);
		}
		public PonerContext poner() {
			return getRuleContext(PonerContext.class,0);
		}
		public CalculoContext calculo() {
			return getRuleContext(CalculoContext.class,0);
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
		public IncrementoContext incremento() {
			return getRuleContext(IncrementoContext.class,0);
		}
		public LlevaContext lleva() {
			return getRuleContext(LlevaContext.class,0);
		}
		public TiempoContext tiempo() {
			return getRuleContext(TiempoContext.class,0);
		}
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
		enterRule(_localctx, 4, RULE_ingrediente);
		try {
			setState(55);
			_errHandler.sync(this);
			switch ( getInterpreter().adaptivePredict(_input,2,_ctx) ) {
			case 1:
				enterOuterAlt(_localctx, 1);
				{
				setState(49);
				_errHandler.sync(this);
				switch ( getInterpreter().adaptivePredict(_input,1,_ctx) ) {
				case 1:
					{
					setState(42);
					agregar();
					}
					break;
				case 2:
					{
					setState(43);
					poner();
					}
					break;
				case 3:
					{
					setState(44);
					calculo();
					}
					break;
				case 4:
					{
					setState(45);
					comparar();
					}
					break;
				case 5:
					{
					setState(46);
					foto();
					}
					break;
				case 6:
					{
					setState(47);
					recetario();
					}
					break;
				case 7:
					{
					setState(48);
					incremento();
					}
					break;
				}
				setState(51);
				match(PUN_COM);
				}
				break;
			case 2:
				enterOuterAlt(_localctx, 2);
				{
				setState(53);
				lleva();
				}
				break;
			case 3:
				enterOuterAlt(_localctx, 3);
				{
				setState(54);
				tiempo();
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

	public static class CantidadContext extends ParserRuleContext {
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
			setState(57);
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
		public TerminalNode INGREDIENTE() { return getToken(slapchopParser.INGREDIENTE, 0); }
		public TerminalNode OP_ASIGNAR() { return getToken(slapchopParser.OP_ASIGNAR, 0); }
		public CompararContext comparar() {
			return getRuleContext(CompararContext.class,0);
		}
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
			setState(59);
			cantidad();
			setState(60);
			match(INGREDIENTE);
			setState(66);
			_errHandler.sync(this);
			_la = _input.LA(1);
			if (_la==OP_ASIGNAR) {
				{
				setState(61);
				match(OP_ASIGNAR);
				setState(64);
				_errHandler.sync(this);
				switch ( getInterpreter().adaptivePredict(_input,3,_ctx) ) {
				case 1:
					{
					setState(62);
					comparar();
					}
					break;
				case 2:
					{
					setState(63);
					calculo();
					}
					break;
				}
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

	public static class PonerContext extends ParserRuleContext {
		public TerminalNode INGREDIENTE() { return getToken(slapchopParser.INGREDIENTE, 0); }
		public TerminalNode OP_ASIGNAR() { return getToken(slapchopParser.OP_ASIGNAR, 0); }
		public CompararContext comparar() {
			return getRuleContext(CompararContext.class,0);
		}
		public CalculoContext calculo() {
			return getRuleContext(CalculoContext.class,0);
		}
		public PonerContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_poner; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterPoner(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitPoner(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitPoner(this);
			else return visitor.visitChildren(this);
		}
	}

	public final PonerContext poner() throws RecognitionException {
		PonerContext _localctx = new PonerContext(_ctx, getState());
		enterRule(_localctx, 10, RULE_poner);
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(68);
			match(INGREDIENTE);
			setState(69);
			match(OP_ASIGNAR);
			setState(72);
			_errHandler.sync(this);
			switch ( getInterpreter().adaptivePredict(_input,5,_ctx) ) {
			case 1:
				{
				setState(70);
				comparar();
				}
				break;
			case 2:
				{
				setState(71);
				calculo();
				}
				break;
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
		enterRule(_localctx, 12, RULE_calculo);
		int _la;
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(74);
			alimento();
			setState(79);
			_errHandler.sync(this);
			_la = _input.LA(1);
			while (_la==OP_SUM || _la==OP_RES) {
				{
				{
				setState(75);
				_la = _input.LA(1);
				if ( !(_la==OP_SUM || _la==OP_RES) ) {
				_errHandler.recoverInline(this);
				}
				else {
					if ( _input.LA(1)==Token.EOF ) matchedEOF = true;
					_errHandler.reportMatch(this);
					consume();
				}
				setState(76);
				alimento();
				}
				}
				setState(81);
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
		enterRule(_localctx, 14, RULE_alimento);
		int _la;
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(82);
			racion();
			setState(87);
			_errHandler.sync(this);
			_la = _input.LA(1);
			while (_la==OP_MUL || _la==OP_DIV) {
				{
				{
				setState(83);
				_la = _input.LA(1);
				if ( !(_la==OP_MUL || _la==OP_DIV) ) {
				_errHandler.recoverInline(this);
				}
				else {
					if ( _input.LA(1)==Token.EOF ) matchedEOF = true;
					_errHandler.reportMatch(this);
					consume();
				}
				setState(84);
				racion();
				}
				}
				setState(89);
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
		enterRule(_localctx, 16, RULE_racion);
		int _la;
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(90);
			proporcion();
			setState(95);
			_errHandler.sync(this);
			_la = _input.LA(1);
			while (_la==OP_POTE || _la==OP_RAI) {
				{
				{
				setState(91);
				_la = _input.LA(1);
				if ( !(_la==OP_POTE || _la==OP_RAI) ) {
				_errHandler.recoverInline(this);
				}
				else {
					if ( _input.LA(1)==Token.EOF ) matchedEOF = true;
					_errHandler.reportMatch(this);
					consume();
				}
				setState(92);
				proporcion();
				}
				}
				setState(97);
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

	public static class ProporcionContext extends ParserRuleContext {
		public TerminalNode INGREDIENTE() { return getToken(slapchopParser.INGREDIENTE, 0); }
		public TerminalNode RECETA() { return getToken(slapchopParser.RECETA, 0); }
		public TerminalNode PORCION() { return getToken(slapchopParser.PORCION, 0); }
		public TerminalNode GRAMO() { return getToken(slapchopParser.GRAMO, 0); }
		public TerminalNode VERDADERO() { return getToken(slapchopParser.VERDADERO, 0); }
		public TerminalNode FALSO() { return getToken(slapchopParser.FALSO, 0); }
		public TerminalNode PAR_I() { return getToken(slapchopParser.PAR_I, 0); }
		public CalculoContext calculo() {
			return getRuleContext(CalculoContext.class,0);
		}
		public TerminalNode PAR_D() { return getToken(slapchopParser.PAR_D, 0); }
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
		enterRule(_localctx, 18, RULE_proporcion);
		try {
			setState(108);
			_errHandler.sync(this);
			switch (_input.LA(1)) {
			case INGREDIENTE:
				enterOuterAlt(_localctx, 1);
				{
				setState(98);
				match(INGREDIENTE);
				}
				break;
			case RECETA:
				enterOuterAlt(_localctx, 2);
				{
				setState(99);
				match(RECETA);
				}
				break;
			case PORCION:
				enterOuterAlt(_localctx, 3);
				{
				setState(100);
				match(PORCION);
				}
				break;
			case GRAMO:
				enterOuterAlt(_localctx, 4);
				{
				setState(101);
				match(GRAMO);
				}
				break;
			case VERDADERO:
				enterOuterAlt(_localctx, 5);
				{
				setState(102);
				match(VERDADERO);
				}
				break;
			case FALSO:
				enterOuterAlt(_localctx, 6);
				{
				setState(103);
				match(FALSO);
				}
				break;
			case PAR_I:
				enterOuterAlt(_localctx, 7);
				{
				setState(104);
				match(PAR_I);
				setState(105);
				calculo();
				setState(106);
				match(PAR_D);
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

	public static class LlevaContext extends ParserRuleContext {
		public List<TerminalNode> GATO() { return getTokens(slapchopParser.GATO); }
		public TerminalNode GATO(int i) {
			return getToken(slapchopParser.GATO, i);
		}
		public List<CompararContext> comparar() {
			return getRuleContexts(CompararContext.class);
		}
		public CompararContext comparar(int i) {
			return getRuleContext(CompararContext.class,i);
		}
		public List<TerminalNode> TERMINA() { return getTokens(slapchopParser.TERMINA); }
		public TerminalNode TERMINA(int i) {
			return getToken(slapchopParser.TERMINA, i);
		}
		public TerminalNode IF() { return getToken(slapchopParser.IF, 0); }
		public List<TerminalNode> LLA_I() { return getTokens(slapchopParser.LLA_I); }
		public TerminalNode LLA_I(int i) {
			return getToken(slapchopParser.LLA_I, i);
		}
		public List<CocinaContext> cocina() {
			return getRuleContexts(CocinaContext.class);
		}
		public CocinaContext cocina(int i) {
			return getRuleContext(CocinaContext.class,i);
		}
		public List<TerminalNode> LLA_D() { return getTokens(slapchopParser.LLA_D); }
		public TerminalNode LLA_D(int i) {
			return getToken(slapchopParser.LLA_D, i);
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
		enterRule(_localctx, 20, RULE_lleva);
		int _la;
		try {
			int _alt;
			enterOuterAlt(_localctx, 1);
			{
			setState(110);
			match(GATO);
			setState(111);
			comparar();
			setState(112);
			match(TERMINA);
			setState(113);
			match(IF);
			setState(114);
			match(LLA_I);
			setState(115);
			cocina();
			setState(116);
			match(LLA_D);
			setState(127);
			_errHandler.sync(this);
			_alt = getInterpreter().adaptivePredict(_input,10,_ctx);
			while ( _alt!=2 && _alt!=org.antlr.v4.runtime.atn.ATN.INVALID_ALT_NUMBER ) {
				if ( _alt==1 ) {
					{
					{
					setState(117);
					match(GATO);
					setState(118);
					comparar();
					setState(119);
					match(TERMINA);
					setState(120);
					match(ELSEIF);
					setState(121);
					match(LLA_I);
					setState(122);
					cocina();
					setState(123);
					match(LLA_D);
					}
					} 
				}
				setState(129);
				_errHandler.sync(this);
				_alt = getInterpreter().adaptivePredict(_input,10,_ctx);
			}
			setState(135);
			_errHandler.sync(this);
			_la = _input.LA(1);
			if (_la==ELSE) {
				{
				setState(130);
				match(ELSE);
				setState(131);
				match(LLA_I);
				setState(132);
				cocina();
				setState(133);
				match(LLA_D);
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
		public TiempoContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_tiempo; }
	 
		public TiempoContext() { }
		public void copyFrom(TiempoContext ctx) {
			super.copyFrom(ctx);
		}
	}
	public static class CicloWhileContext extends TiempoContext {
		public TerminalNode GATO() { return getToken(slapchopParser.GATO, 0); }
		public CompararContext comparar() {
			return getRuleContext(CompararContext.class,0);
		}
		public TerminalNode WHILE() { return getToken(slapchopParser.WHILE, 0); }
		public TerminalNode TERMINA() { return getToken(slapchopParser.TERMINA, 0); }
		public TerminalNode LLA_I() { return getToken(slapchopParser.LLA_I, 0); }
		public CocinaContext cocina() {
			return getRuleContext(CocinaContext.class,0);
		}
		public TerminalNode LLA_D() { return getToken(slapchopParser.LLA_D, 0); }
		public CicloWhileContext(TiempoContext ctx) { copyFrom(ctx); }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterCicloWhile(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitCicloWhile(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitCicloWhile(this);
			else return visitor.visitChildren(this);
		}
	}
	public static class CicloForContext extends TiempoContext {
		public TerminalNode GATO() { return getToken(slapchopParser.GATO, 0); }
		public AgregarContext agregar() {
			return getRuleContext(AgregarContext.class,0);
		}
		public List<TerminalNode> PUN_COM() { return getTokens(slapchopParser.PUN_COM); }
		public TerminalNode PUN_COM(int i) {
			return getToken(slapchopParser.PUN_COM, i);
		}
		public CompararContext comparar() {
			return getRuleContext(CompararContext.class,0);
		}
		public IncrementoContext incremento() {
			return getRuleContext(IncrementoContext.class,0);
		}
		public TerminalNode FOR() { return getToken(slapchopParser.FOR, 0); }
		public TerminalNode TERMINA() { return getToken(slapchopParser.TERMINA, 0); }
		public TerminalNode LLA_I() { return getToken(slapchopParser.LLA_I, 0); }
		public CocinaContext cocina() {
			return getRuleContext(CocinaContext.class,0);
		}
		public TerminalNode LLA_D() { return getToken(slapchopParser.LLA_D, 0); }
		public CicloForContext(TiempoContext ctx) { copyFrom(ctx); }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterCicloFor(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitCicloFor(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitCicloFor(this);
			else return visitor.visitChildren(this);
		}
	}

	public final TiempoContext tiempo() throws RecognitionException {
		TiempoContext _localctx = new TiempoContext(_ctx, getState());
		enterRule(_localctx, 22, RULE_tiempo);
		try {
			setState(157);
			_errHandler.sync(this);
			switch ( getInterpreter().adaptivePredict(_input,12,_ctx) ) {
			case 1:
				_localctx = new CicloWhileContext(_localctx);
				enterOuterAlt(_localctx, 1);
				{
				setState(137);
				match(GATO);
				setState(138);
				comparar();
				setState(139);
				match(WHILE);
				setState(140);
				match(TERMINA);
				setState(141);
				match(LLA_I);
				setState(142);
				cocina();
				setState(143);
				match(LLA_D);
				}
				break;
			case 2:
				_localctx = new CicloForContext(_localctx);
				enterOuterAlt(_localctx, 2);
				{
				setState(145);
				match(GATO);
				setState(146);
				agregar();
				setState(147);
				match(PUN_COM);
				setState(148);
				comparar();
				setState(149);
				match(PUN_COM);
				setState(150);
				incremento();
				setState(151);
				match(FOR);
				setState(152);
				match(TERMINA);
				setState(153);
				match(LLA_I);
				setState(154);
				cocina();
				setState(155);
				match(LLA_D);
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

	public static class IncrementoContext extends ParserRuleContext {
		public TerminalNode INGREDIENTE() { return getToken(slapchopParser.INGREDIENTE, 0); }
		public TerminalNode INCREMENTO() { return getToken(slapchopParser.INCREMENTO, 0); }
		public IncrementoContext(ParserRuleContext parent, int invokingState) {
			super(parent, invokingState);
		}
		@Override public int getRuleIndex() { return RULE_incremento; }
		@Override
		public void enterRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).enterIncremento(this);
		}
		@Override
		public void exitRule(ParseTreeListener listener) {
			if ( listener instanceof slapchopListener ) ((slapchopListener)listener).exitIncremento(this);
		}
		@Override
		public <T> T accept(ParseTreeVisitor<? extends T> visitor) {
			if ( visitor instanceof slapchopVisitor ) return ((slapchopVisitor<? extends T>)visitor).visitIncremento(this);
			else return visitor.visitChildren(this);
		}
	}

	public final IncrementoContext incremento() throws RecognitionException {
		IncrementoContext _localctx = new IncrementoContext(_ctx, getState());
		enterRule(_localctx, 24, RULE_incremento);
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(159);
			match(INGREDIENTE);
			setState(160);
			match(INCREMENTO);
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
		enterRule(_localctx, 26, RULE_comparar);
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(162);
			proporcion();
			setState(163);
			es();
			setState(164);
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
		enterRule(_localctx, 28, RULE_es);
		int _la;
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(166);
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
		enterRule(_localctx, 30, RULE_foto);
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(168);
			match(IMRPIMIR);
			setState(169);
			match(SERVIR);
			setState(170);
			calculo();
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
		public TerminalNode PAR_I() { return getToken(slapchopParser.PAR_I, 0); }
		public TerminalNode PAR_D() { return getToken(slapchopParser.PAR_D, 0); }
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
		enterRule(_localctx, 32, RULE_recetario);
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(172);
			match(INGREDIENTE);
			setState(173);
			match(RECETARIO);
			setState(174);
			match(LEER);
			setState(175);
			match(PAR_I);
			setState(176);
			match(PAR_D);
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
		"\3\u608b\ua72a\u8133\ub9ed\u417c\u3be7\u7786\u5964\3\60\u00b5\4\2\t\2"+
		"\4\3\t\3\4\4\t\4\4\5\t\5\4\6\t\6\4\7\t\7\4\b\t\b\4\t\t\t\4\n\t\n\4\13"+
		"\t\13\4\f\t\f\4\r\t\r\4\16\t\16\4\17\t\17\4\20\t\20\4\21\t\21\4\22\t\22"+
		"\3\2\3\2\3\2\3\3\6\3)\n\3\r\3\16\3*\3\4\3\4\3\4\3\4\3\4\3\4\3\4\5\4\64"+
		"\n\4\3\4\3\4\3\4\3\4\5\4:\n\4\3\5\3\5\3\6\3\6\3\6\3\6\3\6\5\6C\n\6\5\6"+
		"E\n\6\3\7\3\7\3\7\3\7\5\7K\n\7\3\b\3\b\3\b\7\bP\n\b\f\b\16\bS\13\b\3\t"+
		"\3\t\3\t\7\tX\n\t\f\t\16\t[\13\t\3\n\3\n\3\n\7\n`\n\n\f\n\16\nc\13\n\3"+
		"\13\3\13\3\13\3\13\3\13\3\13\3\13\3\13\3\13\3\13\5\13o\n\13\3\f\3\f\3"+
		"\f\3\f\3\f\3\f\3\f\3\f\3\f\3\f\3\f\3\f\3\f\3\f\3\f\7\f\u0080\n\f\f\f\16"+
		"\f\u0083\13\f\3\f\3\f\3\f\3\f\3\f\5\f\u008a\n\f\3\r\3\r\3\r\3\r\3\r\3"+
		"\r\3\r\3\r\3\r\3\r\3\r\3\r\3\r\3\r\3\r\3\r\3\r\3\r\3\r\3\r\5\r\u00a0\n"+
		"\r\3\16\3\16\3\16\3\17\3\17\3\17\3\17\3\20\3\20\3\21\3\21\3\21\3\21\3"+
		"\22\3\22\3\22\3\22\3\22\3\22\3\22\2\2\23\2\4\6\b\n\f\16\20\22\24\26\30"+
		"\32\34\36 \"\2\7\3\2$(\3\2\3\4\3\2\5\6\3\2\7\b\4\2\35\36 #\2\u00bb\2$"+
		"\3\2\2\2\4(\3\2\2\2\69\3\2\2\2\b;\3\2\2\2\n=\3\2\2\2\fF\3\2\2\2\16L\3"+
		"\2\2\2\20T\3\2\2\2\22\\\3\2\2\2\24n\3\2\2\2\26p\3\2\2\2\30\u009f\3\2\2"+
		"\2\32\u00a1\3\2\2\2\34\u00a4\3\2\2\2\36\u00a8\3\2\2\2 \u00aa\3\2\2\2\""+
		"\u00ae\3\2\2\2$%\5\4\3\2%&\7\2\2\3&\3\3\2\2\2\')\5\6\4\2(\'\3\2\2\2)*"+
		"\3\2\2\2*(\3\2\2\2*+\3\2\2\2+\5\3\2\2\2,\64\5\n\6\2-\64\5\f\7\2.\64\5"+
		"\16\b\2/\64\5\34\17\2\60\64\5 \21\2\61\64\5\"\22\2\62\64\5\32\16\2\63"+
		",\3\2\2\2\63-\3\2\2\2\63.\3\2\2\2\63/\3\2\2\2\63\60\3\2\2\2\63\61\3\2"+
		"\2\2\63\62\3\2\2\2\64\65\3\2\2\2\65\66\7\r\2\2\66:\3\2\2\2\67:\5\26\f"+
		"\28:\5\30\r\29\63\3\2\2\29\67\3\2\2\298\3\2\2\2:\7\3\2\2\2;<\t\2\2\2<"+
		"\t\3\2\2\2=>\5\b\5\2>D\7.\2\2?B\7\37\2\2@C\5\34\17\2AC\5\16\b\2B@\3\2"+
		"\2\2BA\3\2\2\2CE\3\2\2\2D?\3\2\2\2DE\3\2\2\2E\13\3\2\2\2FG\7.\2\2GJ\7"+
		"\37\2\2HK\5\34\17\2IK\5\16\b\2JH\3\2\2\2JI\3\2\2\2K\r\3\2\2\2LQ\5\20\t"+
		"\2MN\t\3\2\2NP\5\20\t\2OM\3\2\2\2PS\3\2\2\2QO\3\2\2\2QR\3\2\2\2R\17\3"+
		"\2\2\2SQ\3\2\2\2TY\5\22\n\2UV\t\4\2\2VX\5\22\n\2WU\3\2\2\2X[\3\2\2\2Y"+
		"W\3\2\2\2YZ\3\2\2\2Z\21\3\2\2\2[Y\3\2\2\2\\a\5\24\13\2]^\t\5\2\2^`\5\24"+
		"\13\2_]\3\2\2\2`c\3\2\2\2a_\3\2\2\2ab\3\2\2\2b\23\3\2\2\2ca\3\2\2\2do"+
		"\7.\2\2eo\7-\2\2fo\7+\2\2go\7,\2\2ho\7)\2\2io\7*\2\2jk\7\t\2\2kl\5\16"+
		"\b\2lm\7\n\2\2mo\3\2\2\2nd\3\2\2\2ne\3\2\2\2nf\3\2\2\2ng\3\2\2\2nh\3\2"+
		"\2\2ni\3\2\2\2nj\3\2\2\2o\25\3\2\2\2pq\7\16\2\2qr\5\34\17\2rs\7\17\2\2"+
		"st\7\23\2\2tu\7\13\2\2uv\5\4\3\2v\u0081\7\f\2\2wx\7\16\2\2xy\5\34\17\2"+
		"yz\7\17\2\2z{\7\24\2\2{|\7\13\2\2|}\5\4\3\2}~\7\f\2\2~\u0080\3\2\2\2\177"+
		"w\3\2\2\2\u0080\u0083\3\2\2\2\u0081\177\3\2\2\2\u0081\u0082\3\2\2\2\u0082"+
		"\u0089\3\2\2\2\u0083\u0081\3\2\2\2\u0084\u0085\7\25\2\2\u0085\u0086\7"+
		"\13\2\2\u0086\u0087\5\4\3\2\u0087\u0088\7\f\2\2\u0088\u008a\3\2\2\2\u0089"+
		"\u0084\3\2\2\2\u0089\u008a\3\2\2\2\u008a\27\3\2\2\2\u008b\u008c\7\16\2"+
		"\2\u008c\u008d\5\34\17\2\u008d\u008e\7\26\2\2\u008e\u008f\7\17\2\2\u008f"+
		"\u0090\7\13\2\2\u0090\u0091\5\4\3\2\u0091\u0092\7\f\2\2\u0092\u00a0\3"+
		"\2\2\2\u0093\u0094\7\16\2\2\u0094\u0095\5\n\6\2\u0095\u0096\7\r\2\2\u0096"+
		"\u0097\5\34\17\2\u0097\u0098\7\r\2\2\u0098\u0099\5\32\16\2\u0099\u009a"+
		"\7\27\2\2\u009a\u009b\7\17\2\2\u009b\u009c\7\13\2\2\u009c\u009d\5\4\3"+
		"\2\u009d\u009e\7\f\2\2\u009e\u00a0\3\2\2\2\u009f\u008b\3\2\2\2\u009f\u0093"+
		"\3\2\2\2\u00a0\31\3\2\2\2\u00a1\u00a2\7.\2\2\u00a2\u00a3\7\22\2\2\u00a3"+
		"\33\3\2\2\2\u00a4\u00a5\5\24\13\2\u00a5\u00a6\5\36\20\2\u00a6\u00a7\5"+
		"\24\13\2\u00a7\35\3\2\2\2\u00a8\u00a9\t\6\2\2\u00a9\37\3\2\2\2\u00aa\u00ab"+
		"\7\33\2\2\u00ab\u00ac\7\20\2\2\u00ac\u00ad\5\16\b\2\u00ad!\3\2\2\2\u00ae"+
		"\u00af\7.\2\2\u00af\u00b0\7\21\2\2\u00b0\u00b1\7\34\2\2\u00b1\u00b2\7"+
		"\t\2\2\u00b2\u00b3\7\n\2\2\u00b3#\3\2\2\2\17*\639BDJQYan\u0081\u0089\u009f";
	public static final ATN _ATN =
		new ATNDeserializer().deserialize(_serializedATN.toCharArray());
	static {
		_decisionToDFA = new DFA[_ATN.getNumberOfDecisions()];
		for (int i = 0; i < _ATN.getNumberOfDecisions(); i++) {
			_decisionToDFA[i] = new DFA(_ATN.getDecisionState(i), i);
		}
	}
}