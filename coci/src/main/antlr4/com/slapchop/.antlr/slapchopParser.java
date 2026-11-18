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
			"'mancha'", "'microondas'", "'guisar'", "'horno'", "'a\\u00F1adir'", 
			"'quitamos'", "'servir'", "'ponsarten'", "'trigliceridos'", "'colesterol'", 
			"'-->'", "'<-->'", "'fideo'", "'pepino'", "'aceituna'", "'porcion'", 
			"'gramo'", "'receta'", "'cebolla'", "'charal'", "'tambien'", "'tamal'"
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

	@SuppressWarnings("CheckReturnValue")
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
			} while ( (((_la) & ~0x3f) == 0 && ((1L << _la) & 35167225778304L) != 0) );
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

	@SuppressWarnings("CheckReturnValue")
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
			if ( !((((_la) & ~0x3f) == 0 && ((1L << _la) & 532575944704L) != 0)) ) {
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

	@SuppressWarnings("CheckReturnValue")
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

	@SuppressWarnings("CheckReturnValue")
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

	@SuppressWarnings("CheckReturnValue")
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

	@SuppressWarnings("CheckReturnValue")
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
	@SuppressWarnings("CheckReturnValue")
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
	}
	@SuppressWarnings("CheckReturnValue")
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

	@SuppressWarnings("CheckReturnValue")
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
		enterRule(_localctx, 28, RULE_es);
		int _la;
		try {
			enterOuterAlt(_localctx, 1);
			{
			setState(166);
			_la = _input.LA(1);
			if ( !((((_la) & ~0x3f) == 0 && ((1L << _la) & 16508780544L) != 0)) ) {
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

	@SuppressWarnings("CheckReturnValue")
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
		"\u0004\u0001.\u00b3\u0002\u0000\u0007\u0000\u0002\u0001\u0007\u0001\u0002"+
		"\u0002\u0007\u0002\u0002\u0003\u0007\u0003\u0002\u0004\u0007\u0004\u0002"+
		"\u0005\u0007\u0005\u0002\u0006\u0007\u0006\u0002\u0007\u0007\u0007\u0002"+
		"\b\u0007\b\u0002\t\u0007\t\u0002\n\u0007\n\u0002\u000b\u0007\u000b\u0002"+
		"\f\u0007\f\u0002\r\u0007\r\u0002\u000e\u0007\u000e\u0002\u000f\u0007\u000f"+
		"\u0002\u0010\u0007\u0010\u0001\u0000\u0001\u0000\u0001\u0000\u0001\u0001"+
		"\u0004\u0001\'\b\u0001\u000b\u0001\f\u0001(\u0001\u0002\u0001\u0002\u0001"+
		"\u0002\u0001\u0002\u0001\u0002\u0001\u0002\u0001\u0002\u0003\u00022\b"+
		"\u0002\u0001\u0002\u0001\u0002\u0001\u0002\u0001\u0002\u0003\u00028\b"+
		"\u0002\u0001\u0003\u0001\u0003\u0001\u0004\u0001\u0004\u0001\u0004\u0001"+
		"\u0004\u0001\u0004\u0003\u0004A\b\u0004\u0003\u0004C\b\u0004\u0001\u0005"+
		"\u0001\u0005\u0001\u0005\u0001\u0005\u0003\u0005I\b\u0005\u0001\u0006"+
		"\u0001\u0006\u0001\u0006\u0005\u0006N\b\u0006\n\u0006\f\u0006Q\t\u0006"+
		"\u0001\u0007\u0001\u0007\u0001\u0007\u0005\u0007V\b\u0007\n\u0007\f\u0007"+
		"Y\t\u0007\u0001\b\u0001\b\u0001\b\u0005\b^\b\b\n\b\f\ba\t\b\u0001\t\u0001"+
		"\t\u0001\t\u0001\t\u0001\t\u0001\t\u0001\t\u0001\t\u0001\t\u0001\t\u0003"+
		"\tm\b\t\u0001\n\u0001\n\u0001\n\u0001\n\u0001\n\u0001\n\u0001\n\u0001"+
		"\n\u0001\n\u0001\n\u0001\n\u0001\n\u0001\n\u0001\n\u0001\n\u0005\n~\b"+
		"\n\n\n\f\n\u0081\t\n\u0001\n\u0001\n\u0001\n\u0001\n\u0001\n\u0003\n\u0088"+
		"\b\n\u0001\u000b\u0001\u000b\u0001\u000b\u0001\u000b\u0001\u000b\u0001"+
		"\u000b\u0001\u000b\u0001\u000b\u0001\u000b\u0001\u000b\u0001\u000b\u0001"+
		"\u000b\u0001\u000b\u0001\u000b\u0001\u000b\u0001\u000b\u0001\u000b\u0001"+
		"\u000b\u0001\u000b\u0001\u000b\u0003\u000b\u009e\b\u000b\u0001\f\u0001"+
		"\f\u0001\f\u0001\r\u0001\r\u0001\r\u0001\r\u0001\u000e\u0001\u000e\u0001"+
		"\u000f\u0001\u000f\u0001\u000f\u0001\u000f\u0001\u0010\u0001\u0010\u0001"+
		"\u0010\u0001\u0010\u0001\u0010\u0001\u0010\u0001\u0010\u0000\u0000\u0011"+
		"\u0000\u0002\u0004\u0006\b\n\f\u000e\u0010\u0012\u0014\u0016\u0018\u001a"+
		"\u001c\u001e \u0000\u0005\u0001\u0000\"&\u0001\u0000\u0001\u0002\u0001"+
		"\u0000\u0003\u0004\u0001\u0000\u0005\u0006\u0002\u0000\u001b\u001c\u001e"+
		"!\u00b9\u0000\"\u0001\u0000\u0000\u0000\u0002&\u0001\u0000\u0000\u0000"+
		"\u00047\u0001\u0000\u0000\u0000\u00069\u0001\u0000\u0000\u0000\b;\u0001"+
		"\u0000\u0000\u0000\nD\u0001\u0000\u0000\u0000\fJ\u0001\u0000\u0000\u0000"+
		"\u000eR\u0001\u0000\u0000\u0000\u0010Z\u0001\u0000\u0000\u0000\u0012l"+
		"\u0001\u0000\u0000\u0000\u0014n\u0001\u0000\u0000\u0000\u0016\u009d\u0001"+
		"\u0000\u0000\u0000\u0018\u009f\u0001\u0000\u0000\u0000\u001a\u00a2\u0001"+
		"\u0000\u0000\u0000\u001c\u00a6\u0001\u0000\u0000\u0000\u001e\u00a8\u0001"+
		"\u0000\u0000\u0000 \u00ac\u0001\u0000\u0000\u0000\"#\u0003\u0002\u0001"+
		"\u0000#$\u0005\u0000\u0000\u0001$\u0001\u0001\u0000\u0000\u0000%\'\u0003"+
		"\u0004\u0002\u0000&%\u0001\u0000\u0000\u0000\'(\u0001\u0000\u0000\u0000"+
		"(&\u0001\u0000\u0000\u0000()\u0001\u0000\u0000\u0000)\u0003\u0001\u0000"+
		"\u0000\u0000*2\u0003\b\u0004\u0000+2\u0003\n\u0005\u0000,2\u0003\f\u0006"+
		"\u0000-2\u0003\u001a\r\u0000.2\u0003\u001e\u000f\u0000/2\u0003 \u0010"+
		"\u000002\u0003\u0018\f\u00001*\u0001\u0000\u0000\u00001+\u0001\u0000\u0000"+
		"\u00001,\u0001\u0000\u0000\u00001-\u0001\u0000\u0000\u00001.\u0001\u0000"+
		"\u0000\u00001/\u0001\u0000\u0000\u000010\u0001\u0000\u0000\u000023\u0001"+
		"\u0000\u0000\u000034\u0005\u000b\u0000\u000048\u0001\u0000\u0000\u0000"+
		"58\u0003\u0014\n\u000068\u0003\u0016\u000b\u000071\u0001\u0000\u0000\u0000"+
		"75\u0001\u0000\u0000\u000076\u0001\u0000\u0000\u00008\u0005\u0001\u0000"+
		"\u0000\u00009:\u0007\u0000\u0000\u0000:\u0007\u0001\u0000\u0000\u0000"+
		";<\u0003\u0006\u0003\u0000<B\u0005,\u0000\u0000=@\u0005\u001d\u0000\u0000"+
		">A\u0003\u001a\r\u0000?A\u0003\f\u0006\u0000@>\u0001\u0000\u0000\u0000"+
		"@?\u0001\u0000\u0000\u0000AC\u0001\u0000\u0000\u0000B=\u0001\u0000\u0000"+
		"\u0000BC\u0001\u0000\u0000\u0000C\t\u0001\u0000\u0000\u0000DE\u0005,\u0000"+
		"\u0000EH\u0005\u001d\u0000\u0000FI\u0003\u001a\r\u0000GI\u0003\f\u0006"+
		"\u0000HF\u0001\u0000\u0000\u0000HG\u0001\u0000\u0000\u0000I\u000b\u0001"+
		"\u0000\u0000\u0000JO\u0003\u000e\u0007\u0000KL\u0007\u0001\u0000\u0000"+
		"LN\u0003\u000e\u0007\u0000MK\u0001\u0000\u0000\u0000NQ\u0001\u0000\u0000"+
		"\u0000OM\u0001\u0000\u0000\u0000OP\u0001\u0000\u0000\u0000P\r\u0001\u0000"+
		"\u0000\u0000QO\u0001\u0000\u0000\u0000RW\u0003\u0010\b\u0000ST\u0007\u0002"+
		"\u0000\u0000TV\u0003\u0010\b\u0000US\u0001\u0000\u0000\u0000VY\u0001\u0000"+
		"\u0000\u0000WU\u0001\u0000\u0000\u0000WX\u0001\u0000\u0000\u0000X\u000f"+
		"\u0001\u0000\u0000\u0000YW\u0001\u0000\u0000\u0000Z_\u0003\u0012\t\u0000"+
		"[\\\u0007\u0003\u0000\u0000\\^\u0003\u0012\t\u0000][\u0001\u0000\u0000"+
		"\u0000^a\u0001\u0000\u0000\u0000_]\u0001\u0000\u0000\u0000_`\u0001\u0000"+
		"\u0000\u0000`\u0011\u0001\u0000\u0000\u0000a_\u0001\u0000\u0000\u0000"+
		"bm\u0005,\u0000\u0000cm\u0005+\u0000\u0000dm\u0005)\u0000\u0000em\u0005"+
		"*\u0000\u0000fm\u0005\'\u0000\u0000gm\u0005(\u0000\u0000hi\u0005\u0007"+
		"\u0000\u0000ij\u0003\f\u0006\u0000jk\u0005\b\u0000\u0000km\u0001\u0000"+
		"\u0000\u0000lb\u0001\u0000\u0000\u0000lc\u0001\u0000\u0000\u0000ld\u0001"+
		"\u0000\u0000\u0000le\u0001\u0000\u0000\u0000lf\u0001\u0000\u0000\u0000"+
		"lg\u0001\u0000\u0000\u0000lh\u0001\u0000\u0000\u0000m\u0013\u0001\u0000"+
		"\u0000\u0000no\u0005\f\u0000\u0000op\u0003\u001a\r\u0000pq\u0005\r\u0000"+
		"\u0000qr\u0005\u0011\u0000\u0000rs\u0005\t\u0000\u0000st\u0003\u0002\u0001"+
		"\u0000t\u007f\u0005\n\u0000\u0000uv\u0005\f\u0000\u0000vw\u0003\u001a"+
		"\r\u0000wx\u0005\r\u0000\u0000xy\u0005\u0012\u0000\u0000yz\u0005\t\u0000"+
		"\u0000z{\u0003\u0002\u0001\u0000{|\u0005\n\u0000\u0000|~\u0001\u0000\u0000"+
		"\u0000}u\u0001\u0000\u0000\u0000~\u0081\u0001\u0000\u0000\u0000\u007f"+
		"}\u0001\u0000\u0000\u0000\u007f\u0080\u0001\u0000\u0000\u0000\u0080\u0087"+
		"\u0001\u0000\u0000\u0000\u0081\u007f\u0001\u0000\u0000\u0000\u0082\u0083"+
		"\u0005\u0013\u0000\u0000\u0083\u0084\u0005\t\u0000\u0000\u0084\u0085\u0003"+
		"\u0002\u0001\u0000\u0085\u0086\u0005\n\u0000\u0000\u0086\u0088\u0001\u0000"+
		"\u0000\u0000\u0087\u0082\u0001\u0000\u0000\u0000\u0087\u0088\u0001\u0000"+
		"\u0000\u0000\u0088\u0015\u0001\u0000\u0000\u0000\u0089\u008a\u0005\f\u0000"+
		"\u0000\u008a\u008b\u0003\u001a\r\u0000\u008b\u008c\u0005\u0014\u0000\u0000"+
		"\u008c\u008d\u0005\r\u0000\u0000\u008d\u008e\u0005\t\u0000\u0000\u008e"+
		"\u008f\u0003\u0002\u0001\u0000\u008f\u0090\u0005\n\u0000\u0000\u0090\u009e"+
		"\u0001\u0000\u0000\u0000\u0091\u0092\u0005\f\u0000\u0000\u0092\u0093\u0003"+
		"\b\u0004\u0000\u0093\u0094\u0005\u000b\u0000\u0000\u0094\u0095\u0003\u001a"+
		"\r\u0000\u0095\u0096\u0005\u000b\u0000\u0000\u0096\u0097\u0003\u0018\f"+
		"\u0000\u0097\u0098\u0005\u0015\u0000\u0000\u0098\u0099\u0005\r\u0000\u0000"+
		"\u0099\u009a\u0005\t\u0000\u0000\u009a\u009b\u0003\u0002\u0001\u0000\u009b"+
		"\u009c\u0005\n\u0000\u0000\u009c\u009e\u0001\u0000\u0000\u0000\u009d\u0089"+
		"\u0001\u0000\u0000\u0000\u009d\u0091\u0001\u0000\u0000\u0000\u009e\u0017"+
		"\u0001\u0000\u0000\u0000\u009f\u00a0\u0005,\u0000\u0000\u00a0\u00a1\u0005"+
		"\u0010\u0000\u0000\u00a1\u0019\u0001\u0000\u0000\u0000\u00a2\u00a3\u0003"+
		"\u0012\t\u0000\u00a3\u00a4\u0003\u001c\u000e\u0000\u00a4\u00a5\u0003\u0012"+
		"\t\u0000\u00a5\u001b\u0001\u0000\u0000\u0000\u00a6\u00a7\u0007\u0004\u0000"+
		"\u0000\u00a7\u001d\u0001\u0000\u0000\u0000\u00a8\u00a9\u0005\u0019\u0000"+
		"\u0000\u00a9\u00aa\u0005\u000e\u0000\u0000\u00aa\u00ab\u0003\f\u0006\u0000"+
		"\u00ab\u001f\u0001\u0000\u0000\u0000\u00ac\u00ad\u0005,\u0000\u0000\u00ad"+
		"\u00ae\u0005\u000f\u0000\u0000\u00ae\u00af\u0005\u001a\u0000\u0000\u00af"+
		"\u00b0\u0005\u0007\u0000\u0000\u00b0\u00b1\u0005\b\u0000\u0000\u00b1!"+
		"\u0001\u0000\u0000\u0000\r(17@BHOW_l\u007f\u0087\u009d";
	public static final ATN _ATN =
		new ATNDeserializer().deserialize(_serializedATN.toCharArray());
	static {
		_decisionToDFA = new DFA[_ATN.getNumberOfDecisions()];
		for (int i = 0; i < _ATN.getNumberOfDecisions(); i++) {
			_decisionToDFA[i] = new DFA(_ATN.getDecisionState(i), i);
		}
	}
}