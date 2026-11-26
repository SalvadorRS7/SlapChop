package com.slapchop.api;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;

import org.antlr.v4.runtime.CharStream;
import org.antlr.v4.runtime.CharStreams;
import org.antlr.v4.runtime.CommonTokenStream;

import com.slapchop.slapchopCustomVisitor;
import com.slapchop.slapchopLexer;
import com.slapchop.slapchopParser;

/**
 * Executes SlapChop source code using the ANTLR4 lexer/parser and {@link slapchopCustomVisitor},
 * capturing {@code System.out} and redirecting {@code System.in}.
 */
public final class SlapChopExecutor {

    private static final Object EXECUTION_LOCK = new Object();

    private SlapChopExecutor() {
    }

    /**
     * Parses and executes the given SlapChop code with optional standard input.
     *
     * @param code  SlapChop source code to execute
     * @param input optional standard input string (may be null)
     * @return execution result containing captured output and any lexical, syntax, or runtime errors
     */
    public static ExecuteResponse execute(String code, String input) {
        synchronized (EXECUTION_LOCK) {
            PrintStream originalOut = System.out;
            InputStream originalIn = System.in;

            ByteArrayOutputStream outputBuffer = new ByteArrayOutputStream();
            PrintStream captureOut = new PrintStream(outputBuffer, true, StandardCharsets.UTF_8);
            byte[] inputBytes = (input != null ? input : "").getBytes(StandardCharsets.UTF_8);
            ByteArrayInputStream customIn = new ByteArrayInputStream(inputBytes);

            String errorMessage = "";

            try {
                // Redirect System.in before instantiating slapchopCustomVisitor because its Scanner field reads System.in in the constructor.
                System.setOut(captureOut);
                System.setIn(customIn);

                CharStream charStream = CharStreams.fromString(code);
                SlapChopErrorListener errorListener = new SlapChopErrorListener();

                slapchopLexer lexer = new slapchopLexer(charStream);
                lexer.removeErrorListeners();
                lexer.addErrorListener(errorListener);

                CommonTokenStream tokens = new CommonTokenStream(lexer);
                tokens.fill();

                if (errorListener.hasErrors()) {
                    errorMessage = errorListener.getFormattedErrors();
                } else {
                    slapchopParser parser = new slapchopParser(tokens);
                    parser.removeErrorListeners();
                    parser.addErrorListener(errorListener);

                    slapchopParser.ProgramaContext tree = parser.programa();

                    if (errorListener.hasErrors() || parser.getNumberOfSyntaxErrors() > 0) {
                        errorMessage = errorListener.getFormattedErrors();
                        if (errorMessage.isBlank()) {
                            errorMessage = "Syntax error.";
                        }
                    } else {
                        slapchopCustomVisitor visitor = new slapchopCustomVisitor();
                        visitor.visit(tree);
                    }
                }
            } catch (RuntimeException | StackOverflowError e) {
                String detail = e.getMessage();
                errorMessage = e.getClass().getSimpleName()
                        + (detail != null && !detail.isBlank() ? ": " + detail : "");
            } finally {
                captureOut.flush();
                System.setOut(originalOut);
                System.setIn(originalIn);
            }

            String output = errorMessage.isEmpty()
                    ? outputBuffer.toString(StandardCharsets.UTF_8).replace("\r\n", "\n")
                    : "";

            return new ExecuteResponse(output, errorMessage);
        }
    }
}
