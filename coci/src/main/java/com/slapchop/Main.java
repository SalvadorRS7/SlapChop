package com.slapchop;

import java.io.IOException;

import org.antlr.v4.gui.Trees;
import org.antlr.v4.runtime.CharStream;
import org.antlr.v4.runtime.CharStreams;
import org.antlr.v4.runtime.CommonTokenStream;

public class Main {

    private static final String EXTENSION = "coci";
    private static final String DIRBASE = "slapchop\\coci\\src\\test\\resources\\";

    public static void main(String[] args) throws IOException {
        String files[] = args.length==0? new String[]{ "test." + EXTENSION } : args;
        System.out.println("Dirbase: " + DIRBASE);
        for (String file : files){
            System.out.println("START: " + file);


            CharStream in = CharStreams.fromFileName(DIRBASE + file);
            slapchopLexer lexer = new slapchopLexer(in);
            CommonTokenStream tokens = new CommonTokenStream(lexer);
            //Se añadio
            tokens.fill();
            System.out.print("TOKENS: ");
            tokens.getTokens().forEach( token -> {
                    System.out.println(
                        "Texto: " + token.getText() +
                        "| Tipo: " + slapchopLexer.VOCABULARY.getSymbolicName
                        (token.getType()) +
                        "| Ln " + token.getLine() + ", Col " + token.getCharPositionInLine()
                    );
                }
            );

            slapchopParser parser = new slapchopParser(tokens);
            //slapchopParser.StartContext tree = parser.start();
            slapchopParser.CocinaContext tree = parser.cocina();

            Trees.inspect(tree, parser);

            slapchopCustomVisitor visitor = new slapchopCustomVisitor();
            visitor.visit(tree);

            System.out.println("FINISH: " + file);
        }
    }
}
