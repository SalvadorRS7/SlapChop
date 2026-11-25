package com.slapchop;

import java.util.HashMap;
import java.util.Scanner;

import com.slapchop.slapchopParser.AgregarContext;
import com.slapchop.slapchopParser.AlimentoContext;
import com.slapchop.slapchopParser.CalculoContext;
import com.slapchop.slapchopParser.CicloForContext;
import com.slapchop.slapchopParser.CicloWhileContext;
import com.slapchop.slapchopParser.CocinaContext;
import com.slapchop.slapchopParser.CompararContext;
import com.slapchop.slapchopParser.FotoContext;
import com.slapchop.slapchopParser.IncrementoContext;
import com.slapchop.slapchopParser.IngredienteContext;
import com.slapchop.slapchopParser.LlevaContext;
import com.slapchop.slapchopParser.PonerContext;
import com.slapchop.slapchopParser.ProgramaContext;
import com.slapchop.slapchopParser.ProporcionContext;
import com.slapchop.slapchopParser.RacionContext;
import com.slapchop.slapchopParser.RecetarioContext;

public class slapchopCustomVisitor extends slapchopBaseVisitor<Integer> {

    public final HashMap<String, Integer> variables = new HashMap<>();
    public final HashMap<String, String> tipos = new HashMap<>();

    private final Scanner entrada = new Scanner(System.in);

    @Override
    public Integer visitPrograma(ProgramaContext ctx) {
        System.out.println("Cocina visitada" + " (Linea : " + ctx.getStart().getLine() + ")");
        return visit(ctx.cocina());
    }

    @Override
    public Integer visitCocina(CocinaContext ctx) {
        for (IngredienteContext ingrediente : ctx.ingrediente()) {
            visit(ingrediente);
            System.out.println("Visitando un ingrediente: " + ingrediente.getText() + " (Linea : " + ctx.getStart().getLine() + ")");
        }
        return 0;
    }

    @Override
    public Integer visitIngrediente(IngredienteContext ctx) {
    try {
        return visitChildren(ctx);
        } catch (RuntimeException e) {
        System.out.println(e.getMessage());
        e.printStackTrace();   // <-- aquí
        return 0;
        }
    }

    @Override
    public Integer visitAgregar(AgregarContext ctx) {
        String nombre = ctx.INGREDIENTE().getText();
        String tipo = ctx.cantidad().getText();

        if (variables.containsKey(nombre)) {
            throw new IllegalStateException("Error semántico: La variable '" + nombre + "' ya fue declarada. (Linea " + ctx.getStart().getLine() + ")" );
        } else {
            int valor = 0;

            if (ctx.comparar() != null) {
                valor = visit(ctx.comparar());
            } else if (ctx.calculo() != null) {
                valor = visit(ctx.calculo());
            }

            variables.put(nombre, valor);
            tipos.put(nombre, tipo);

            System.out.println("Declaración válida: " + tipo + " " + nombre + " = " + valor +  " (Linea : " + ctx.getStart().getLine() + ")");
        }

        return 0;
    }

    @Override
    public Integer visitPoner(PonerContext ctx) {
        String nombre = ctx.INGREDIENTE().getText();

        int valor;
        if (ctx.comparar() != null) {
            valor = visit(ctx.comparar());
        } else {
            valor = visit(ctx.calculo());
        }

        if (!variables.containsKey(nombre)) {
            throw new IllegalStateException("Error semántico: La variable '" + nombre + "' no ha sido declarada. (linea " + ctx.getStart().getLine() + ")");
        } else {
            variables.put(nombre, valor);
            System.out.println("Asignación válida: " + nombre + " = " + valor + " (Linea : " + ctx.getStart().getLine() + ")");
        }

        return 0;
    }

    @Override
    public Integer visitComparar(CompararContext ctx) {
        int expr1 = visit(ctx.proporcion(0));
        int expr2 = visit(ctx.proporcion(1));
        String operador = ctx.es().getText();

        switch (operador) {
            case "<-->":
                return expr1 == expr2 ? 1 : 0;
            case "aceituna":
                return expr1 != expr2 ? 1 : 0;
            case "colesterol":
                return expr1 < expr2 ? 1 : 0;
            case "trigliceridos":
                return expr1 > expr2 ? 1 : 0;
            case "pepino":
                return expr1 <= expr2 ? 1 : 0;
            case "fideo":
                return expr1 >= expr2 ? 1 : 0;
        }
        return 0;
    }

    @Override
    public Integer visitCalculo(CalculoContext ctx) {
        int result = visit(ctx.alimento(0));
        for (int i = 1; i < ctx.alimento().size(); i++) {
            String operador = ctx.getChild(2 * i - 1).getText();
            if (operador.equals("+")) {
                result += visit(ctx.alimento(i));
            } else if (operador.equals("-")) {
                result -= visit(ctx.alimento(i));
            }
        }
        return result;
    }

    @Override
    public Integer visitAlimento(AlimentoContext ctx) {
        int result = visit(ctx.racion(0));
        for (int i = 1; i < ctx.racion().size(); i++) {
            String operador = ctx.getChild(2 * i - 1).getText();
            if (operador.equals("*")) {
                result *= visit(ctx.racion(i));
            } else if (operador.equals("/")) {
                int divisor = visit(ctx.racion(i));
                if (divisor == 0) {
                    throw new ArithmeticException("Error semántico: División entre cero. (linea " + ctx.getStart().getLine() + ")");
                }
                result /= divisor;
            }
        }
        return result;
    }

    @Override
    public Integer visitRacion(RacionContext ctx) {
        int result = visit(ctx.proporcion(0));
        for (int i = 1; i < ctx.proporcion().size(); i++) {
            String operador = ctx.getChild(2 * i - 1).getText();
            if (operador.equals("^")) {
                result = (int) Math.pow(result, visit(ctx.proporcion(i)));
            } else if (operador.equals("*/")) {
                int indice = visit(ctx.proporcion(i));
                if (indice == 0) {
                    throw new ArithmeticException("Error semántico: Índice de raíz no puede ser cero. (linea " + ctx.getStart().getLine() + ")");
                }
                result = (int) Math.pow(result, 1.0 / indice);
            }
        }
        return result;
    }

    @Override
    public Integer visitProporcion(ProporcionContext ctx) {
        if (ctx.PORCION() != null) {
            System.out.println("Visitando un entero: " + ctx.PORCION().getText() + " (Linea : " + ctx.getStart().getLine() + ")");
            return Integer.parseInt(ctx.PORCION().getText());
        } else if (ctx.INGREDIENTE() != null) {
            String id = ctx.INGREDIENTE().getText();
            if (variables.containsKey(id)) {
                System.out.println("Visitando una variable: " + id + " (Linea : " + ctx.getStart().getLine() + ")");
                return variables.get(id);
            } else {
                throw new IllegalArgumentException("Error semántico: Variable no definida '" + id + "'. (linea " + ctx.getStart().getLine() + ")");
            }
        } else if (ctx.PAR_I() != null && ctx.PAR_D() != null) {
            System.out.println("Visitando una expresión entre paréntesis" + " (Linea : " + ctx.getStart().getLine() + ")");
            return visit(ctx.calculo());
        } else if (ctx.GRAMO() != null) {
            System.out.println("Visitando un decimal: " + ctx.GRAMO().getText() + " (Linea : " + ctx.getStart().getLine() + ")");
            return (int) Double.parseDouble(ctx.GRAMO().getText());
        } else if (ctx.VERDADERO() != null) {
            return 1;
        } else if (ctx.FALSO() != null) {
            return 0;
        }
        return 0;
    }

    @Override
    public Integer visitLleva(LlevaContext ctx) {
        int resultadoIf = visit(ctx.comparar(0));
        if (resultadoIf != 0) {
            System.out.println("Condición IF verdadera, ejecutando servilleta" + " (Linea : " + ctx.getStart().getLine() + ")");
            return visit(ctx.cocina(0));
        } else {
            for (int i = 0; i < ctx.ELSEIF().size(); i++) {
                int resultadoElseIf = visit(ctx.comparar(i + 1));
                if (resultadoElseIf != 0) {
                    System.out.println("Condición ELSE IF verdadera, ejecutando trapo" + " (Linea : " + ctx.getStart().getLine() + ")");
                    return visit(ctx.cocina(i + 1));
                }
            }
            if (ctx.ELSE() != null) {
                System.out.println("Ejecutando mancha (else)" + " (Linea : " + ctx.getStart().getLine() + ")");
                return visit(ctx.cocina(ctx.cocina().size() - 1));
            }
        }
        return 0;
    }

    @Override
    public Integer visitCicloFor(CicloForContext ctx) {
        visit(ctx.agregar());
        String nombre = ctx.incremento().INGREDIENTE().getText();
        System.out.println("Iniciando ciclo FOR (guisar) con variable: " + nombre + " (Linea : " + ctx.getStart().getLine() + ")");

        while (visit(ctx.comparar()) != 0) {
            visit(ctx.cocina());
            visit(ctx.incremento());
        }

        System.out.println("Ciclo FOR (guisar) finalizado.");
        return 0;
    }

    @Override
    public Integer visitCicloWhile(CicloWhileContext ctx) {
        System.out.println("Iniciando ciclo WHILE (microondas)" + " (Linea : " + ctx.getStart().getLine() + ")");

        while (visit(ctx.comparar()) != 0) {
            System.out.println("Condición verdadera");
            visit(ctx.cocina());
        }

        System.out.println("Ciclo WHILE (microondas) finalizado." + " (Linea : " + ctx.getStart().getLine() + ")");
        return 0;
    }

    @Override
    public Integer visitFoto(FotoContext ctx) {
        String textoCrudo = ctx.calculo().getText();
        if (textoCrudo.startsWith("\"") && textoCrudo.endsWith("\"")) {
            String cadenaLimpia = textoCrudo.substring(1, textoCrudo.length() - 1);
            System.out.println("Resultado de servir: " + cadenaLimpia + " (Linea : " + ctx.getStart().getLine() + ")");
            return 0;
        }

        int resultado = visit(ctx.calculo());
        System.out.println("Resultado de servir: " + resultado + " (Linea : " + ctx.getStart().getLine() + ")");
        return resultado;
    }

    @Override
    public Integer visitIncremento(IncrementoContext ctx) {
        String nombre = ctx.INGREDIENTE().getText();

        if (!variables.containsKey(nombre)) {
            throw new IllegalStateException("Error semántico: La variable '" + nombre + "' no ha sido declarada. (linea  " + ctx.getStart().getLine() + ")");
        }

        int valor = variables.get(nombre) + 1;
        variables.put(nombre, valor);
        System.out.println("Incremento: " + nombre + " = " + valor + " (Linea : " + ctx.getStart().getLine() + ")");

        return valor;
    }

    @Override
    public Integer visitRecetario(RecetarioContext ctx) {
        String nombre = ctx.INGREDIENTE().getText();

        if (!variables.containsKey(nombre)) {
            throw new IllegalStateException("Error semántico: La variable '" + nombre + "' no ha sido declarada. (linea" + ctx.getStart().getLine() + ")");
        }

        System.out.print("Ingresa un valor para " + nombre + ": ");
        int valor = Integer.parseInt(entrada.nextLine().trim());

        variables.put(nombre, valor);
        System.out.println("Lectura válida: " + nombre + " = " + valor + " (Linea : " + ctx.getStart().getLine() + ")");

        return valor;
    }
}