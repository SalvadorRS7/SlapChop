// Generated from c:/Users/lopez/Desktop/SlapChop/coci/src/main/antlr4/com/slapchop/slapchop.g4 by ANTLR 4.13.1
import org.antlr.v4.runtime.atn.*;
import org.antlr.v4.runtime.dfa.DFA;
import org.antlr.v4.runtime.*;
import org.antlr.v4.runtime.misc.*;
import org.antlr.v4.runtime.tree.*;
import java.util.List;
import java.util.Iterator;
import java.util.ArrayList;

@SuppressWarnings({"all", "warnings", "unchecked", "unused", "cast", "CheckReturnValue"})
public class slapchopParser extends Parser {
	static { RuntimeMetaData.checkVersion("4.13.1", RuntimeMetaData.VERSION); }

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
			"'mancha'", "'microondas'", "'guisar'", "'horno'", "'a\\u00F1adir'", 
			"'quitamos'", "'servir'", "'ponsarten'", null, "'trigliceridos'", "'colesterol'", 
			"'-->'", "'<-->'", "'fideo'", "'pepino'", "'aceituna'", "'porcion'", 
			"'gramo'", "'receta'", "'cebolla'", "'charal'"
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

	@SuppressWarnings("CheckReturnValue")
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
			} while ( (((_la) & ~0x3f) == 0 && ((1L << _la) & 43946273149056L) != 0) );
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

	@SuppressWarnings("CheckReturnValue")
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

	@SuppressWarnings("CheckReturnValue")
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

	@SuppressWarnings("CheckReturnValue")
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
			if ((((_la) & ~0x3f) == 0 && ((1L << _la) & 1065151889408L) != 0)) {
				{
				setState(50);
				_la = _input.LA(1);
				if ( !((((_la) & ~0x3f) == 0 && ((1L << _la) & 1065151889408L) != 0)) ) {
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

	@SuppressWarnings("CheckReturnValue")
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

	@SuppressWarnings("CheckReturnValue")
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

	@SuppressWarnings("CheckReturnValue")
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

	@SuppressWarnings("CheckReturnValue")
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

	@SuppressWarnings("CheckReturnValue")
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

	@SuppressWarnings("CheckReturnValue")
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

	@SuppressWarnings("CheckReturnValue")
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

	@SuppressWarnings("CheckReturnValue")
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
			if ( !((((_la) & ~0x3f) == 0 && ((1L << _la) & 33017561088L) != 0)) ) {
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

	@SuppressWarnings("CheckReturnValue")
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

	@SuppressWarnings("CheckReturnValue")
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

	@SuppressWarnings("CheckReturnValue")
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
		"\u0004\u0001.\u00a9\u0002\u0000\u0007\u0000\u0002\u0001\u0007\u0001\u0002"+
		"\u0002\u0007\u0002\u0002\u0003\u0007\u0003\u0002\u0004\u0007\u0004\u0002"+
		"\u0005\u0007\u0005\u0002\u0006\u0007\u0006\u0002\u0007\u0007\u0007\u0002"+
		"\b\u0007\b\u0002\t\u0007\t\u0002\n\u0007\n\u0002\u000b\u0007\u000b\u0002"+
		"\f\u0007\f\u0002\r\u0007\r\u0002\u000e\u0007\u000e\u0001\u0000\u0004\u0000"+
		" \b\u0000\u000b\u0000\f\u0000!\u0001\u0001\u0001\u0001\u0001\u0001\u0001"+
		"\u0001\u0001\u0001\u0001\u0001\u0001\u0001\u0001\u0001\u0003\u0001,\b"+
		"\u0001\u0001\u0001\u0003\u0001/\b\u0001\u0001\u0002\u0001\u0002\u0001"+
		"\u0003\u0003\u00034\b\u0003\u0001\u0003\u0001\u0003\u0001\u0004\u0001"+
		"\u0004\u0001\u0004\u0003\u0004;\b\u0004\u0001\u0005\u0001\u0005\u0001"+
		"\u0005\u0005\u0005@\b\u0005\n\u0005\f\u0005C\t\u0005\u0001\u0006\u0001"+
		"\u0006\u0001\u0006\u0005\u0006H\b\u0006\n\u0006\f\u0006K\t\u0006\u0001"+
		"\u0007\u0001\u0007\u0001\u0007\u0005\u0007P\b\u0007\n\u0007\f\u0007S\t"+
		"\u0007\u0001\b\u0001\b\u0001\b\u0001\b\u0001\b\u0001\b\u0001\b\u0001\b"+
		"\u0001\b\u0001\b\u0001\b\u0001\b\u0001\b\u0001\b\u0001\b\u0001\b\u0001"+
		"\b\u0005\bf\b\b\n\b\f\bi\t\b\u0001\b\u0001\b\u0001\b\u0001\b\u0001\b\u0003"+
		"\bp\b\b\u0001\t\u0001\t\u0001\t\u0001\t\u0001\t\u0001\t\u0001\t\u0001"+
		"\t\u0001\t\u0001\t\u0001\t\u0001\t\u0003\t~\b\t\u0001\t\u0001\t\u0001"+
		"\t\u0001\t\u0001\t\u0001\t\u0001\t\u0001\t\u0001\t\u0001\t\u0001\t\u0003"+
		"\t\u008b\b\t\u0001\n\u0001\n\u0001\n\u0001\n\u0001\u000b\u0001\u000b\u0001"+
		"\f\u0001\f\u0001\f\u0001\f\u0001\f\u0001\r\u0001\r\u0001\r\u0001\r\u0001"+
		"\r\u0001\r\u0001\r\u0001\u000e\u0001\u000e\u0001\u000e\u0001\u000e\u0001"+
		"\u000e\u0001\u000e\u0001\u000e\u0001\u000e\u0003\u000e\u00a7\b\u000e\u0001"+
		"\u000e\u0000\u0000\u000f\u0000\u0002\u0004\u0006\b\n\f\u000e\u0010\u0012"+
		"\u0014\u0016\u0018\u001a\u001c\u0000\u0005\u0001\u0000#\'\u0001\u0000"+
		"\u0001\u0002\u0001\u0000\u0003\u0004\u0001\u0000\u0005\u0006\u0002\u0000"+
		"\u001c\u001d\u001f\"\u00af\u0000\u001f\u0001\u0000\u0000\u0000\u0002+"+
		"\u0001\u0000\u0000\u0000\u00040\u0001\u0000\u0000\u0000\u00063\u0001\u0000"+
		"\u0000\u0000\b7\u0001\u0000\u0000\u0000\n<\u0001\u0000\u0000\u0000\fD"+
		"\u0001\u0000\u0000\u0000\u000eL\u0001\u0000\u0000\u0000\u0010T\u0001\u0000"+
		"\u0000\u0000\u0012\u008a\u0001\u0000\u0000\u0000\u0014\u008c\u0001\u0000"+
		"\u0000\u0000\u0016\u0090\u0001\u0000\u0000\u0000\u0018\u0092\u0001\u0000"+
		"\u0000\u0000\u001a\u0097\u0001\u0000\u0000\u0000\u001c\u00a6\u0001\u0000"+
		"\u0000\u0000\u001e \u0003\u0002\u0001\u0000\u001f\u001e\u0001\u0000\u0000"+
		"\u0000 !\u0001\u0000\u0000\u0000!\u001f\u0001\u0000\u0000\u0000!\"\u0001"+
		"\u0000\u0000\u0000\"\u0001\u0001\u0000\u0000\u0000#,\u0003\b\u0004\u0000"+
		"$,\u0003\n\u0005\u0000%,\u0003\u0010\b\u0000&,\u0003\u0014\n\u0000\',"+
		"\u0003\u0018\f\u0000(,\u0003\u001a\r\u0000),\u0003\u0012\t\u0000*,\u0003"+
		"\u0004\u0002\u0000+#\u0001\u0000\u0000\u0000+$\u0001\u0000\u0000\u0000"+
		"+%\u0001\u0000\u0000\u0000+&\u0001\u0000\u0000\u0000+\'\u0001\u0000\u0000"+
		"\u0000+(\u0001\u0000\u0000\u0000+)\u0001\u0000\u0000\u0000+*\u0001\u0000"+
		"\u0000\u0000,.\u0001\u0000\u0000\u0000-/\u0005\u000b\u0000\u0000.-\u0001"+
		"\u0000\u0000\u0000./\u0001\u0000\u0000\u0000/\u0003\u0001\u0000\u0000"+
		"\u000001\u0005\u001b\u0000\u00001\u0005\u0001\u0000\u0000\u000024\u0007"+
		"\u0000\u0000\u000032\u0001\u0000\u0000\u000034\u0001\u0000\u0000\u0000"+
		"45\u0001\u0000\u0000\u000056\u0005-\u0000\u00006\u0007\u0001\u0000\u0000"+
		"\u00007:\u0003\u0006\u0003\u000089\u0005\u001e\u0000\u00009;\u0003\n\u0005"+
		"\u0000:8\u0001\u0000\u0000\u0000:;\u0001\u0000\u0000\u0000;\t\u0001\u0000"+
		"\u0000\u0000<A\u0003\f\u0006\u0000=>\u0007\u0001\u0000\u0000>@\u0003\f"+
		"\u0006\u0000?=\u0001\u0000\u0000\u0000@C\u0001\u0000\u0000\u0000A?\u0001"+
		"\u0000\u0000\u0000AB\u0001\u0000\u0000\u0000B\u000b\u0001\u0000\u0000"+
		"\u0000CA\u0001\u0000\u0000\u0000DI\u0003\u000e\u0007\u0000EF\u0007\u0002"+
		"\u0000\u0000FH\u0003\u000e\u0007\u0000GE\u0001\u0000\u0000\u0000HK\u0001"+
		"\u0000\u0000\u0000IG\u0001\u0000\u0000\u0000IJ\u0001\u0000\u0000\u0000"+
		"J\r\u0001\u0000\u0000\u0000KI\u0001\u0000\u0000\u0000LQ\u0003\u001c\u000e"+
		"\u0000MN\u0007\u0003\u0000\u0000NP\u0003\u001c\u000e\u0000OM\u0001\u0000"+
		"\u0000\u0000PS\u0001\u0000\u0000\u0000QO\u0001\u0000\u0000\u0000QR\u0001"+
		"\u0000\u0000\u0000R\u000f\u0001\u0000\u0000\u0000SQ\u0001\u0000\u0000"+
		"\u0000TU\u0005\f\u0000\u0000UV\u0005-\u0000\u0000VW\u0005\u0011\u0000"+
		"\u0000WX\u0003\u0016\u000b\u0000XY\u0003\u001c\u000e\u0000YZ\u0005\r\u0000"+
		"\u0000Z[\u0005\t\u0000\u0000[\\\u0003\u0000\u0000\u0000\\g\u0005\n\u0000"+
		"\u0000]^\u0005\f\u0000\u0000^_\u0003\u0014\n\u0000_`\u0005\r\u0000\u0000"+
		"`a\u0005\u0012\u0000\u0000ab\u0005\t\u0000\u0000bc\u0003\u0000\u0000\u0000"+
		"cd\u0005\n\u0000\u0000df\u0001\u0000\u0000\u0000e]\u0001\u0000\u0000\u0000"+
		"fi\u0001\u0000\u0000\u0000ge\u0001\u0000\u0000\u0000gh\u0001\u0000\u0000"+
		"\u0000ho\u0001\u0000\u0000\u0000ig\u0001\u0000\u0000\u0000jk\u0005\u0013"+
		"\u0000\u0000kl\u0005\t\u0000\u0000lm\u0003\u0000\u0000\u0000mn\u0005\n"+
		"\u0000\u0000np\u0001\u0000\u0000\u0000oj\u0001\u0000\u0000\u0000op\u0001"+
		"\u0000\u0000\u0000p\u0011\u0001\u0000\u0000\u0000qr\u0005\f\u0000\u0000"+
		"rs\u0003\u0014\n\u0000st\u0005\u0014\u0000\u0000tu\u0005\r\u0000\u0000"+
		"uv\u0005\t\u0000\u0000vw\u0003\u0000\u0000\u0000wx\u0005\n\u0000\u0000"+
		"x\u008b\u0001\u0000\u0000\u0000y}\u0005\f\u0000\u0000z~\u0003\b\u0004"+
		"\u0000{|\u0005-\u0000\u0000|~\u0005\u0010\u0000\u0000}z\u0001\u0000\u0000"+
		"\u0000}{\u0001\u0000\u0000\u0000~\u007f\u0001\u0000\u0000\u0000\u007f"+
		"\u0080\u0005\u000b\u0000\u0000\u0080\u0081\u0005\u0015\u0000\u0000\u0081"+
		"\u0082\u0005\f\u0000\u0000\u0082\u0083\u0003\b\u0004\u0000\u0083\u0084"+
		"\u0005\u000b\u0000\u0000\u0084\u0085\u0003\u0014\n\u0000\u0085\u0086\u0005"+
		"\r\u0000\u0000\u0086\u0087\u0005\t\u0000\u0000\u0087\u0088\u0003\u0000"+
		"\u0000\u0000\u0088\u0089\u0005\n\u0000\u0000\u0089\u008b\u0001\u0000\u0000"+
		"\u0000\u008aq\u0001\u0000\u0000\u0000\u008ay\u0001\u0000\u0000\u0000\u008b"+
		"\u0013\u0001\u0000\u0000\u0000\u008c\u008d\u0003\u001c\u000e\u0000\u008d"+
		"\u008e\u0003\u0016\u000b\u0000\u008e\u008f\u0003\u001c\u000e\u0000\u008f"+
		"\u0015\u0001\u0000\u0000\u0000\u0090\u0091\u0007\u0004\u0000\u0000\u0091"+
		"\u0017\u0001\u0000\u0000\u0000\u0092\u0093\u0005\u0019\u0000\u0000\u0093"+
		"\u0094\u0005\u000e\u0000\u0000\u0094\u0095\u0003\n\u0005\u0000\u0095\u0096"+
		"\u0005\u000b\u0000\u0000\u0096\u0019\u0001\u0000\u0000\u0000\u0097\u0098"+
		"\u0005-\u0000\u0000\u0098\u0099\u0005\u000f\u0000\u0000\u0099\u009a\u0005"+
		"\u001a\u0000\u0000\u009a\u009b\u0005\u0007\u0000\u0000\u009b\u009c\u0005"+
		"\b\u0000\u0000\u009c\u009d\u0005\u000b\u0000\u0000\u009d\u001b\u0001\u0000"+
		"\u0000\u0000\u009e\u00a7\u0005-\u0000\u0000\u009f\u00a7\u0005*\u0000\u0000"+
		"\u00a0\u00a7\u0005(\u0000\u0000\u00a1\u00a7\u0005)\u0000\u0000\u00a2\u00a3"+
		"\u0005\u0007\u0000\u0000\u00a3\u00a4\u0003\n\u0005\u0000\u00a4\u00a5\u0005"+
		"\b\u0000\u0000\u00a5\u00a7\u0001\u0000\u0000\u0000\u00a6\u009e\u0001\u0000"+
		"\u0000\u0000\u00a6\u009f\u0001\u0000\u0000\u0000\u00a6\u00a0\u0001\u0000"+
		"\u0000\u0000\u00a6\u00a1\u0001\u0000\u0000\u0000\u00a6\u00a2\u0001\u0000"+
		"\u0000\u0000\u00a7\u001d\u0001\u0000\u0000\u0000\r!+.3:AIQgo}\u008a\u00a6";
	public static final ATN _ATN =
		new ATNDeserializer().deserialize(_serializedATN.toCharArray());
	static {
		_decisionToDFA = new DFA[_ATN.getNumberOfDecisions()];
		for (int i = 0; i < _ATN.getNumberOfDecisions(); i++) {
			_decisionToDFA[i] = new DFA(_ATN.getDecisionState(i), i);
		}
	}
}