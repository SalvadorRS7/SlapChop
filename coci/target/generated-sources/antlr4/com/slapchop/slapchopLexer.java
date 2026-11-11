// Generated from com\slapchop\slapchop.g4 by ANTLR 4.9.2
package com.slapchop;
import org.antlr.v4.runtime.Lexer;
import org.antlr.v4.runtime.CharStream;
import org.antlr.v4.runtime.Token;
import org.antlr.v4.runtime.TokenStream;
import org.antlr.v4.runtime.*;
import org.antlr.v4.runtime.atn.*;
import org.antlr.v4.runtime.dfa.DFA;
import org.antlr.v4.runtime.misc.*;

@SuppressWarnings({"all", "warnings", "unchecked", "unused", "cast"})
public class slapchopLexer extends Lexer {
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
	public static String[] channelNames = {
		"DEFAULT_TOKEN_CHANNEL", "HIDDEN"
	};

	public static String[] modeNames = {
		"DEFAULT_MODE"
	};

	private static String[] makeRuleNames() {
		return new String[] {
			"OP_SUM", "OP_RES", "OP_MUL", "OP_DIV", "OP_POTE", "OP_RAI", "PAR_D", 
			"PAR_I", "LLA_D", "LLA_I", "PUN_COM", "GATO", "TERMINA", "SERVIR", "RECETARIO", 
			"INCREMENTO", "IF", "ELSEIF", "ELSE", "WHILE", "FOR", "OR", "AND", "NOT", 
			"IMRPIMIR", "LEER", "OP_COMENTARIO", "OP_MAYA", "OP_MENA", "OP_ASIGNAR", 
			"OP_IGUAL", "OP_MAYA_IGUAL", "OP_MENA_IGUAL", "OP_DIFERENTE", "ENTERO", 
			"FLOAT", "CADENA", "BOOL", "CHAR", "PORCION", "GRAMO", "RECETA", "CEBOLLA", 
			"CHARAL", "INGREDIENTE", "WS"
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


	public slapchopLexer(CharStream input) {
		super(input);
		_interp = new LexerATNSimulator(this,_ATN,_decisionToDFA,_sharedContextCache);
	}

	@Override
	public String getGrammarFileName() { return "slapchop.g4"; }

	@Override
	public String[] getRuleNames() { return ruleNames; }

	@Override
	public String getSerializedATN() { return _serializedATN; }

	@Override
	public String[] getChannelNames() { return channelNames; }

	@Override
	public String[] getModeNames() { return modeNames; }

	@Override
	public ATN getATN() { return _ATN; }

	public static final String _serializedATN =
		"\3\u608b\ua72a\u8133\ub9ed\u417c\u3be7\u7786\u5964\2\60\u0178\b\1\4\2"+
		"\t\2\4\3\t\3\4\4\t\4\4\5\t\5\4\6\t\6\4\7\t\7\4\b\t\b\4\t\t\t\4\n\t\n\4"+
		"\13\t\13\4\f\t\f\4\r\t\r\4\16\t\16\4\17\t\17\4\20\t\20\4\21\t\21\4\22"+
		"\t\22\4\23\t\23\4\24\t\24\4\25\t\25\4\26\t\26\4\27\t\27\4\30\t\30\4\31"+
		"\t\31\4\32\t\32\4\33\t\33\4\34\t\34\4\35\t\35\4\36\t\36\4\37\t\37\4 \t"+
		" \4!\t!\4\"\t\"\4#\t#\4$\t$\4%\t%\4&\t&\4\'\t\'\4(\t(\4)\t)\4*\t*\4+\t"+
		"+\4,\t,\4-\t-\4.\t.\4/\t/\3\2\3\2\3\3\3\3\3\4\3\4\3\5\3\5\3\6\3\6\3\7"+
		"\3\7\3\7\3\b\3\b\3\t\3\t\3\n\3\n\3\13\3\13\3\f\3\f\3\r\3\r\3\16\3\16\3"+
		"\17\3\17\3\17\3\20\3\20\3\20\3\21\3\21\3\21\3\22\3\22\3\22\3\22\3\22\3"+
		"\22\3\22\3\22\3\22\3\22\3\22\3\23\3\23\3\23\3\23\3\23\3\23\3\24\3\24\3"+
		"\24\3\24\3\24\3\24\3\24\3\25\3\25\3\25\3\25\3\25\3\25\3\25\3\25\3\25\3"+
		"\25\3\25\3\26\3\26\3\26\3\26\3\26\3\26\3\26\3\27\3\27\3\27\3\27\3\27\3"+
		"\27\3\30\3\30\3\30\3\30\3\30\3\30\3\30\3\31\3\31\3\31\3\31\3\31\3\31\3"+
		"\31\3\31\3\31\3\32\3\32\3\32\3\32\3\32\3\32\3\32\3\33\3\33\3\33\3\33\3"+
		"\33\3\33\3\33\3\33\3\33\3\33\3\34\3\34\3\34\3\34\3\34\3\34\7\34\u00db"+
		"\n\34\f\34\16\34\u00de\13\34\3\34\5\34\u00e1\n\34\3\34\3\34\3\35\3\35"+
		"\3\35\3\35\3\35\3\35\3\35\3\35\3\35\3\35\3\35\3\35\3\35\3\35\3\36\3\36"+
		"\3\36\3\36\3\36\3\36\3\36\3\36\3\36\3\36\3\36\3\37\3\37\3\37\3\37\3 \3"+
		" \3 \3 \3 \3!\3!\3!\3!\3!\3!\3\"\3\"\3\"\3\"\3\"\3\"\3\"\3#\3#\3#\3#\3"+
		"#\3#\3#\3#\3#\3$\3$\3$\3$\3$\3$\3$\3$\3%\3%\3%\3%\3%\3%\3&\3&\3&\3&\3"+
		"&\3&\3&\3\'\3\'\3\'\3\'\3\'\3\'\3\'\3\'\3(\3(\3(\3(\3(\3(\3(\3)\6)\u0142"+
		"\n)\r)\16)\u0143\3*\6*\u0147\n*\r*\16*\u0148\3*\3*\6*\u014d\n*\r*\16*"+
		"\u014e\3+\3+\3+\7+\u0154\n+\f+\16+\u0157\13+\3+\3+\3,\3,\3,\3,\3,\3,\3"+
		",\3,\3,\3,\3,\3,\5,\u0167\n,\3-\3-\3.\3.\7.\u016d\n.\f.\16.\u0170\13."+
		"\3/\6/\u0173\n/\r/\16/\u0174\3/\3/\2\2\60\3\3\5\4\7\5\t\6\13\7\r\b\17"+
		"\t\21\n\23\13\25\f\27\r\31\16\33\17\35\20\37\21!\22#\23%\24\'\25)\26+"+
		"\27-\30/\31\61\32\63\33\65\34\67\359\36;\37= ?!A\"C#E$G%I&K\'M(O)Q*S+"+
		"U,W-Y.[/]\60\3\2\7\4\2\f\f\17\17\3\2\62;\4\2C\\c|\5\2\62;C\\c|\5\2\13"+
		"\f\17\17\"\"\2\u0180\2\3\3\2\2\2\2\5\3\2\2\2\2\7\3\2\2\2\2\t\3\2\2\2\2"+
		"\13\3\2\2\2\2\r\3\2\2\2\2\17\3\2\2\2\2\21\3\2\2\2\2\23\3\2\2\2\2\25\3"+
		"\2\2\2\2\27\3\2\2\2\2\31\3\2\2\2\2\33\3\2\2\2\2\35\3\2\2\2\2\37\3\2\2"+
		"\2\2!\3\2\2\2\2#\3\2\2\2\2%\3\2\2\2\2\'\3\2\2\2\2)\3\2\2\2\2+\3\2\2\2"+
		"\2-\3\2\2\2\2/\3\2\2\2\2\61\3\2\2\2\2\63\3\2\2\2\2\65\3\2\2\2\2\67\3\2"+
		"\2\2\29\3\2\2\2\2;\3\2\2\2\2=\3\2\2\2\2?\3\2\2\2\2A\3\2\2\2\2C\3\2\2\2"+
		"\2E\3\2\2\2\2G\3\2\2\2\2I\3\2\2\2\2K\3\2\2\2\2M\3\2\2\2\2O\3\2\2\2\2Q"+
		"\3\2\2\2\2S\3\2\2\2\2U\3\2\2\2\2W\3\2\2\2\2Y\3\2\2\2\2[\3\2\2\2\2]\3\2"+
		"\2\2\3_\3\2\2\2\5a\3\2\2\2\7c\3\2\2\2\te\3\2\2\2\13g\3\2\2\2\ri\3\2\2"+
		"\2\17l\3\2\2\2\21n\3\2\2\2\23p\3\2\2\2\25r\3\2\2\2\27t\3\2\2\2\31v\3\2"+
		"\2\2\33x\3\2\2\2\35z\3\2\2\2\37}\3\2\2\2!\u0080\3\2\2\2#\u0083\3\2\2\2"+
		"%\u008e\3\2\2\2\'\u0094\3\2\2\2)\u009b\3\2\2\2+\u00a6\3\2\2\2-\u00ad\3"+
		"\2\2\2/\u00b3\3\2\2\2\61\u00ba\3\2\2\2\63\u00c3\3\2\2\2\65\u00ca\3\2\2"+
		"\2\67\u00d4\3\2\2\29\u00e4\3\2\2\2;\u00f2\3\2\2\2=\u00fd\3\2\2\2?\u0101"+
		"\3\2\2\2A\u0106\3\2\2\2C\u010c\3\2\2\2E\u0113\3\2\2\2G\u011c\3\2\2\2I"+
		"\u0124\3\2\2\2K\u012a\3\2\2\2M\u0131\3\2\2\2O\u0139\3\2\2\2Q\u0141\3\2"+
		"\2\2S\u0146\3\2\2\2U\u0150\3\2\2\2W\u0166\3\2\2\2Y\u0168\3\2\2\2[\u016a"+
		"\3\2\2\2]\u0172\3\2\2\2_`\7-\2\2`\4\3\2\2\2ab\7/\2\2b\6\3\2\2\2cd\7,\2"+
		"\2d\b\3\2\2\2ef\7\61\2\2f\n\3\2\2\2gh\7`\2\2h\f\3\2\2\2ij\7,\2\2jk\7\61"+
		"\2\2k\16\3\2\2\2lm\7*\2\2m\20\3\2\2\2no\7+\2\2o\22\3\2\2\2pq\7}\2\2q\24"+
		"\3\2\2\2rs\7\177\2\2s\26\3\2\2\2tu\7&\2\2u\30\3\2\2\2vw\7%\2\2w\32\3\2"+
		"\2\2xy\7#\2\2y\34\3\2\2\2z{\7%\2\2{|\7@\2\2|\36\3\2\2\2}~\7>\2\2~\177"+
		"\7%\2\2\177 \3\2\2\2\u0080\u0081\7-\2\2\u0081\u0082\7-\2\2\u0082\"\3\2"+
		"\2\2\u0083\u0084\7u\2\2\u0084\u0085\7g\2\2\u0085\u0086\7t\2\2\u0086\u0087"+
		"\7x\2\2\u0087\u0088\7k\2\2\u0088\u0089\7n\2\2\u0089\u008a\7n\2\2\u008a"+
		"\u008b\7g\2\2\u008b\u008c\7v\2\2\u008c\u008d\7c\2\2\u008d$\3\2\2\2\u008e"+
		"\u008f\7v\2\2\u008f\u0090\7t\2\2\u0090\u0091\7c\2\2\u0091\u0092\7r\2\2"+
		"\u0092\u0093\7q\2\2\u0093&\3\2\2\2\u0094\u0095\7o\2\2\u0095\u0096\7c\2"+
		"\2\u0096\u0097\7p\2\2\u0097\u0098\7e\2\2\u0098\u0099\7j\2\2\u0099\u009a"+
		"\7c\2\2\u009a(\3\2\2\2\u009b\u009c\7o\2\2\u009c\u009d\7k\2\2\u009d\u009e"+
		"\7e\2\2\u009e\u009f\7t\2\2\u009f\u00a0\7q\2\2\u00a0\u00a1\7q\2\2\u00a1"+
		"\u00a2\7p\2\2\u00a2\u00a3\7f\2\2\u00a3\u00a4\7c\2\2\u00a4\u00a5\7u\2\2"+
		"\u00a5*\3\2\2\2\u00a6\u00a7\7i\2\2\u00a7\u00a8\7w\2\2\u00a8\u00a9\7k\2"+
		"\2\u00a9\u00aa\7u\2\2\u00aa\u00ab\7c\2\2\u00ab\u00ac\7t\2\2\u00ac,\3\2"+
		"\2\2\u00ad\u00ae\7j\2\2\u00ae\u00af\7q\2\2\u00af\u00b0\7t\2\2\u00b0\u00b1"+
		"\7p\2\2\u00b1\u00b2\7q\2\2\u00b2.\3\2\2\2\u00b3\u00b4\7c\2\2\u00b4\u00b5"+
		"\7\u00f3\2\2\u00b5\u00b6\7c\2\2\u00b6\u00b7\7f\2\2\u00b7\u00b8\7k\2\2"+
		"\u00b8\u00b9\7t\2\2\u00b9\60\3\2\2\2\u00ba\u00bb\7s\2\2\u00bb\u00bc\7"+
		"w\2\2\u00bc\u00bd\7k\2\2\u00bd\u00be\7v\2\2\u00be\u00bf\7c\2\2\u00bf\u00c0"+
		"\7o\2\2\u00c0\u00c1\7q\2\2\u00c1\u00c2\7u\2\2\u00c2\62\3\2\2\2\u00c3\u00c4"+
		"\7u\2\2\u00c4\u00c5\7g\2\2\u00c5\u00c6\7t\2\2\u00c6\u00c7\7x\2\2\u00c7"+
		"\u00c8\7k\2\2\u00c8\u00c9\7t\2\2\u00c9\64\3\2\2\2\u00ca\u00cb\7r\2\2\u00cb"+
		"\u00cc\7q\2\2\u00cc\u00cd\7p\2\2\u00cd\u00ce\7u\2\2\u00ce\u00cf\7c\2\2"+
		"\u00cf\u00d0\7t\2\2\u00d0\u00d1\7v\2\2\u00d1\u00d2\7g\2\2\u00d2\u00d3"+
		"\7p\2\2\u00d3\66\3\2\2\2\u00d4\u00d5\7/\2\2\u00d5\u00d6\7/\2\2\u00d6\u00d7"+
		"\7/\2\2\u00d7\u00d8\7G\2\2\u00d8\u00dc\3\2\2\2\u00d9\u00db\n\2\2\2\u00da"+
		"\u00d9\3\2\2\2\u00db\u00de\3\2\2\2\u00dc\u00da\3\2\2\2\u00dc\u00dd\3\2"+
		"\2\2\u00dd\u00e0\3\2\2\2\u00de\u00dc\3\2\2\2\u00df\u00e1\t\2\2\2\u00e0"+
		"\u00df\3\2\2\2\u00e0\u00e1\3\2\2\2\u00e1\u00e2\3\2\2\2\u00e2\u00e3\b\34"+
		"\2\2\u00e38\3\2\2\2\u00e4\u00e5\7v\2\2\u00e5\u00e6\7t\2\2\u00e6\u00e7"+
		"\7k\2\2\u00e7\u00e8\7i\2\2\u00e8\u00e9\7n\2\2\u00e9\u00ea\7k\2\2\u00ea"+
		"\u00eb\7e\2\2\u00eb\u00ec\7g\2\2\u00ec\u00ed\7t\2\2\u00ed\u00ee\7k\2\2"+
		"\u00ee\u00ef\7f\2\2\u00ef\u00f0\7q\2\2\u00f0\u00f1\7u\2\2\u00f1:\3\2\2"+
		"\2\u00f2\u00f3\7e\2\2\u00f3\u00f4\7q\2\2\u00f4\u00f5\7n\2\2\u00f5\u00f6"+
		"\7g\2\2\u00f6\u00f7\7u\2\2\u00f7\u00f8\7v\2\2\u00f8\u00f9\7g\2\2\u00f9"+
		"\u00fa\7t\2\2\u00fa\u00fb\7q\2\2\u00fb\u00fc\7n\2\2\u00fc<\3\2\2\2\u00fd"+
		"\u00fe\7/\2\2\u00fe\u00ff\7/\2\2\u00ff\u0100\7@\2\2\u0100>\3\2\2\2\u0101"+
		"\u0102\7>\2\2\u0102\u0103\7/\2\2\u0103\u0104\7/\2\2\u0104\u0105\7@\2\2"+
		"\u0105@\3\2\2\2\u0106\u0107\7h\2\2\u0107\u0108\7k\2\2\u0108\u0109\7f\2"+
		"\2\u0109\u010a\7g\2\2\u010a\u010b\7q\2\2\u010bB\3\2\2\2\u010c\u010d\7"+
		"r\2\2\u010d\u010e\7g\2\2\u010e\u010f\7r\2\2\u010f\u0110\7k\2\2\u0110\u0111"+
		"\7p\2\2\u0111\u0112\7q\2\2\u0112D\3\2\2\2\u0113\u0114\7c\2\2\u0114\u0115"+
		"\7e\2\2\u0115\u0116\7g\2\2\u0116\u0117\7k\2\2\u0117\u0118\7v\2\2\u0118"+
		"\u0119\7w\2\2\u0119\u011a\7p\2\2\u011a\u011b\7c\2\2\u011bF\3\2\2\2\u011c"+
		"\u011d\7r\2\2\u011d\u011e\7q\2\2\u011e\u011f\7t\2\2\u011f\u0120\7e\2\2"+
		"\u0120\u0121\7k\2\2\u0121\u0122\7q\2\2\u0122\u0123\7p\2\2\u0123H\3\2\2"+
		"\2\u0124\u0125\7i\2\2\u0125\u0126\7t\2\2\u0126\u0127\7c\2\2\u0127\u0128"+
		"\7o\2\2\u0128\u0129\7q\2\2\u0129J\3\2\2\2\u012a\u012b\7t\2\2\u012b\u012c"+
		"\7g\2\2\u012c\u012d\7e\2\2\u012d\u012e\7g\2\2\u012e\u012f\7v\2\2\u012f"+
		"\u0130\7c\2\2\u0130L\3\2\2\2\u0131\u0132\7e\2\2\u0132\u0133\7g\2\2\u0133"+
		"\u0134\7d\2\2\u0134\u0135\7q\2\2\u0135\u0136\7n\2\2\u0136\u0137\7n\2\2"+
		"\u0137\u0138\7c\2\2\u0138N\3\2\2\2\u0139\u013a\7e\2\2\u013a\u013b\7j\2"+
		"\2\u013b\u013c\7c\2\2\u013c\u013d\7t\2\2\u013d\u013e\7c\2\2\u013e\u013f"+
		"\7n\2\2\u013fP\3\2\2\2\u0140\u0142\t\3\2\2\u0141\u0140\3\2\2\2\u0142\u0143"+
		"\3\2\2\2\u0143\u0141\3\2\2\2\u0143\u0144\3\2\2\2\u0144R\3\2\2\2\u0145"+
		"\u0147\t\3\2\2\u0146\u0145\3\2\2\2\u0147\u0148\3\2\2\2\u0148\u0146\3\2"+
		"\2\2\u0148\u0149\3\2\2\2\u0149\u014a\3\2\2\2\u014a\u014c\7\60\2\2\u014b"+
		"\u014d\t\3\2\2\u014c\u014b\3\2\2\2\u014d\u014e\3\2\2\2\u014e\u014c\3\2"+
		"\2\2\u014e\u014f\3\2\2\2\u014fT\3\2\2\2\u0150\u0151\7$\2\2\u0151\u0155"+
		"\t\4\2\2\u0152\u0154\t\5\2\2\u0153\u0152\3\2\2\2\u0154\u0157\3\2\2\2\u0155"+
		"\u0153\3\2\2\2\u0155\u0156\3\2\2\2\u0156\u0158\3\2\2\2\u0157\u0155\3\2"+
		"\2\2\u0158\u0159\7$\2\2\u0159V\3\2\2\2\u015a\u015b\7v\2\2\u015b\u015c"+
		"\7c\2\2\u015c\u015d\7o\2\2\u015d\u015e\7d\2\2\u015e\u015f\7k\2\2\u015f"+
		"\u0160\7g\2\2\u0160\u0167\7p\2\2\u0161\u0162\7v\2\2\u0162\u0163\7c\2\2"+
		"\u0163\u0164\7o\2\2\u0164\u0165\7c\2\2\u0165\u0167\7n\2\2\u0166\u015a"+
		"\3\2\2\2\u0166\u0161\3\2\2\2\u0167X\3\2\2\2\u0168\u0169\t\4\2\2\u0169"+
		"Z\3\2\2\2\u016a\u016e\t\4\2\2\u016b\u016d\t\5\2\2\u016c\u016b\3\2\2\2"+
		"\u016d\u0170\3\2\2\2\u016e\u016c\3\2\2\2\u016e\u016f\3\2\2\2\u016f\\\3"+
		"\2\2\2\u0170\u016e\3\2\2\2\u0171\u0173\t\6\2\2\u0172\u0171\3\2\2\2\u0173"+
		"\u0174\3\2\2\2\u0174\u0172\3\2\2\2\u0174\u0175\3\2\2\2\u0175\u0176\3\2"+
		"\2\2\u0176\u0177\b/\2\2\u0177^\3\2\2\2\f\2\u00dc\u00e0\u0143\u0148\u014e"+
		"\u0155\u0166\u016e\u0174\3\b\2\2";
	public static final ATN _ATN =
		new ATNDeserializer().deserialize(_serializedATN.toCharArray());
	static {
		_decisionToDFA = new DFA[_ATN.getNumberOfDecisions()];
		for (int i = 0; i < _ATN.getNumberOfDecisions(); i++) {
			_decisionToDFA[i] = new DFA(_ATN.getDecisionState(i), i);
		}
	}
}