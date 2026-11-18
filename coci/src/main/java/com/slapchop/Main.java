package com.slapchop;

import java.io.IOException;

import org.antlr.v4.gui.Trees;
import org.antlr.v4.runtime.CharStream;
import org.antlr.v4.runtime.CharStreams;
import org.antlr.v4.runtime.CommonTokenStream;

public class Main {

    
    private static final String EXTENSION = "coci";
    private static final String DIRBASE = "coci\\src\\test\\resources\\";

    public static void main(String[] args) throws IOException {
        String files[] = args.length == 0 ? new String[]{ "test." + EXTENSION } : args;
        System.out.println("Dirbase: " + DIRBASE);

        for (String file : files) {
            System.out.println("START: " + file);

            CharStream in = CharStreams.fromFileName(DIRBASE + file);
            slapchopLexer lexer = new slapchopLexer(in);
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
            slapchopParser.ProgramaContext tree = parser.programa();

            Trees.inspect(tree, parser);

            if (parser.getNumberOfSyntaxErrors() == 0) {
                slapchopCustomVisitor visitor = new slapchopCustomVisitor();
                try {
                    visitor.visit(tree);
                } catch (RuntimeException e) {
                    System.err.println(e.getMessage());
                }
            } else {
                System.out.println("Se encontraron " + parser.getNumberOfSyntaxErrors() + " errores sintácticos. Ejecución abortada.");
            }
            System.out.println("FINISH: " + file);
        }
    }
}