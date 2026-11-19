package com.slapchop;

import java.io.IOException;

import org.antlr.v4.gui.Trees;
import org.antlr.v4.runtime.BaseErrorListener;
import org.antlr.v4.runtime.CharStream;
import org.antlr.v4.runtime.CharStreams;
import org.antlr.v4.runtime.CommonTokenStream;
import org.antlr.v4.runtime.RecognitionException;
import org.antlr.v4.runtime.Recognizer;

public class Main {

    private static final String EXTENSION = "coci";
    private static final String DIRBASE = "coci\\src\\test\\resources\\";

    public static void main(String[] args) throws IOException {
        String[] files = args.length == 0 ? new String[]{ "test." + EXTENSION } : args;
        System.out.println("Dirbase: " + DIRBASE);

        for (String file : files) {
            System.out.println("START: " + file);

            CharStream in = CharStreams.fromFileName(DIRBASE + file);

            // Listener para detener el programa inmediatamente ante errores léxicos o sintácticos
            BaseErrorListener errorListener = new BaseErrorListener() {
                @Override
                public void syntaxError(Recognizer<?, ?> recognizer, Object offendingSymbol,
                                        int line, int charPositionInLine, String msg,
                                        RecognitionException e) {
                    System.err.println("line " + line + ":" + charPositionInLine + " " + msg);
                    if (e != null) {
                        e.printStackTrace(System.err);
                    }
                    System.exit(1);
                }
            };

            slapchopLexer lexer = new slapchopLexer(in);
            lexer.removeErrorListeners();
            lexer.addErrorListener(errorListener);

            CommonTokenStream tokens = new CommonTokenStream(lexer);
            tokens.fill();

            System.out.println("TOKENS:");
            tokens.getTokens().forEach(token -> {
                System.out.println(
                    "Texto: " + token.getText() +
                    "| Tipo: " + slapchopLexer.VOCABULARY.getSymbolicName(token.getType()) +
                    "| Ln " + token.getLine() + ", Col " + token.getCharPositionInLine()
                );
            });

            slapchopParser parser = new slapchopParser(tokens);
            parser.removeErrorListeners();
            parser.addErrorListener(errorListener);

            slapchopParser.ProgramaContext tree = parser.programa();

            if (parser.getNumberOfSyntaxErrors() > 0) {
                System.exit(1);
            }

            Trees.inspect(tree, parser);

            slapchopCustomVisitor visitor = new slapchopCustomVisitor();
            try {
                visitor.visit(tree);
            } catch (RuntimeException e) {
                // Imprime el error nativo completo de Java en la terminal y detiene el programa
                e.printStackTrace(System.err);
                System.exit(1);
            }

            System.out.println("FINISH: " + file);
        }
    }
}