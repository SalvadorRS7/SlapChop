package com.slapchop;

import java.util.HashMap;
import java.util.NoSuchElementException;
import java.util.Objects;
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

    private boolean esTipoBooleano(String tipo) {
        if (tipo == null) return false;
        String t = tipo.toLowerCase();
        return t.contains("cebolla") || t.contains("bool");
    }

    @Override
    public Integer visitPrograma(ProgramaContext ctx) {
        Objects.requireNonNull(ctx.cocina());
        System.out.println("Cocina visitada (Linea : " + ctx.getStart().getLine() + ")");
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
        return visitChildren(ctx);
    }

    @Override
    public Integer visitAgregar(AgregarContext ctx) {
        String nombre = ctx.INGREDIENTE().getText();
        String tipo = ctx.cantidad().getText();

        if (variables.containsKey(nombre)) {
            throw new IllegalStateException();
        }

        int valor = 0;

        if (ctx.comparar() != null) {
            if (!esTipoBooleano(tipo)) {
                throw new IllegalArgumentException();
            }
            valor = visit(ctx.comparar());
        } else if (ctx.calculo() != null) {
            valor = visit(ctx.calculo());
            if (esTipoBooleano(tipo) && (valor != 0 && valor != 1)) {
                throw new IllegalArgumentException();
            }
        }

        variables.put(nombre, valor);
        tipos.put(nombre, tipo);

        System.out.println("Declaración válida: " + tipo + " " + nombre + " = " + valor + " (Linea : " + ctx.getStart().getLine() + ")");
        return 0;
    }

    @Override
    public Integer visitPoner(PonerContext ctx) {
        String nombre = ctx.INGREDIENTE().getText();

        if (!variables.containsKey(nombre)) {
            throw new IllegalStateException();
        }

        String tipoDeclarado = tipos.get(nombre);
        int valor;

        if (ctx.comparar() != null) {
            if (!esTipoBooleano(tipoDeclarado)) {
                throw new IllegalArgumentException();
            }
            valor = visit(ctx.comparar());
        } else {
            valor = visit(ctx.calculo());
            if (esTipoBooleano(tipoDeclarado) && (valor != 0 && valor != 1)) {
                throw new IllegalArgumentException();
            }
        }

        variables.put(nombre, valor);
        System.out.println("Asignación válida: " + nombre + " = " + valor + " (Linea : " + ctx.getStart().getLine() + ")");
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
            default:
                throw new UnsupportedOperationException();
        }
    }

    @Override
    public Integer visitCalculo(CalculoContext ctx) {
        int result = visit(ctx.alimento(0));
        for (int i = 1; i < ctx.alimento().size(); i++) {
            String operador = ctx.getChild(2 * i - 1).getText();
            if (operador.equals("+")) {
                result = Math.addExact(result, visit(ctx.alimento(i)));
            } else if (operador.equals("-")) {
                result = Math.subtractExact(result, visit(ctx.alimento(i)));
            }
        }
        return result;
    }

    @Override
    public Integer visitAlimento(AlimentoContext ctx) {
        int result = visit(ctx.racion(0));
        for (int i = 1; i < ctx.racion().size(); i++) {
            String operador = ctx.getChild(2 * i - 1).getText();
            int divisor = visit(ctx.racion(i));
            if (operador.equals("*")) {
                result = Math.multiplyExact(result, divisor);
            } else if (operador.equals("/")) {
                result /= divisor;
            } else if (operador.equals("%")) {
                result %= divisor;
            }
        }
        return result;
    }

    @Override
    public Integer visitRacion(RacionContext ctx) {
        int result = visit(ctx.proporcion(0));
        for (int i = 1; i < ctx.proporcion().size(); i++) {
            String operador = ctx.getChild(2 * i - 1).getText();
            int operando = visit(ctx.proporcion(i));
            if (operador.equals("^")) {
                if (result == 0 && operando < 0) {
                    throw new ArithmeticException();
                }
                double potencia = Math.pow(result, operando);
                if (Double.isNaN(potencia) || Double.isInfinite(potencia)) {
                    throw new ArithmeticException();
                }
                result = Math.toIntExact((long) potencia);
            } else if (operador.equals("*/")) {
                if (operando == 0 || (result < 0 && operando % 2 == 0)) {
                    throw new ArithmeticException();
                }
                double raiz = (result < 0)
                        ? -Math.pow(-result, 1.0 / operando)
                        : Math.pow(result, 1.0 / operando);
                result = Math.toIntExact((long) raiz);
            }
        }
        return result;
    }

    @Override
    public Integer visitProporcion(ProporcionContext ctx) {
        if (ctx.PORCION() != null) {
            int val = Integer.parseInt(ctx.PORCION().getText());
            System.out.println("Visitando un entero: " + val + " (Linea : " + ctx.getStart().getLine() + ")");
            return val;
        } else if (ctx.INGREDIENTE() != null) {
            String id = ctx.INGREDIENTE().getText();
            if (!variables.containsKey(id)) {
                throw new NoSuchElementException();
            }
            System.out.println("Visitando una variable: " + id + " (Linea : " + ctx.getStart().getLine() + ")");
            return Objects.requireNonNull(variables.get(id));
        } else if (ctx.PAR_I() != null && ctx.PAR_D() != null) {
            System.out.println("Visitando una expresión entre paréntesis (Linea : " + ctx.getStart().getLine() + ")");
            return visit(ctx.calculo());
        } else if (ctx.GRAMO() != null) {
            double d = Double.parseDouble(ctx.GRAMO().getText());
            System.out.println("Visitando un decimal: " + d + " (Linea : " + ctx.getStart().getLine() + ")");
            return Math.toIntExact((long) d);
        } else if (ctx.VERDADERO() != null) {
            return 1;
        } else if (ctx.FALSO() != null) {
            return 0;
        }
        throw new IllegalArgumentException();
    }

    @Override
    public Integer visitLleva(LlevaContext ctx) {
        int resultadoIf = visit(ctx.comparar(0));
        if (resultadoIf != 0) {
            System.out.println("Condición IF verdadera, ejecutando servilleta (Linea : " + ctx.getStart().getLine() + ")");
            return visit(ctx.cocina(0));
        } else {
            for (int i = 0; i < ctx.ELSEIF().size(); i++) {
                int resultadoElseIf = visit(ctx.comparar(i + 1));
                if (resultadoElseIf != 0) {
                    System.out.println("Condición ELSE IF verdadera, ejecutando trapo (Linea : " + ctx.getStart().getLine() + ")");
                    return visit(ctx.cocina(i + 1));
                }
            }
            if (ctx.ELSE() != null) {
                System.out.println("Ejecutando mancha (else) (Linea : " + ctx.getStart().getLine() + ")");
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
        System.out.println("Iniciando ciclo WHILE (microondas) (Linea : " + ctx.getStart().getLine() + ")");

        while (visit(ctx.comparar()) != 0) {
            System.out.println("Condición verdadera");
            visit(ctx.cocina());
        }

        System.out.println("Ciclo WHILE (microondas) finalizado. (Linea : " + ctx.getStart().getLine() + ")");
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
            throw new IllegalStateException();
        }
        if (esTipoBooleano(tipos.get(nombre))) {
            throw new UnsupportedOperationException();
        }

        int valor = Math.addExact(variables.get(nombre), 1);
        variables.put(nombre, valor);
        System.out.println("Incremento: " + nombre + " = " + valor + " (Linea : " + ctx.getStart().getLine() + ")");

        return valor;
    }

    @Override
    public Integer visitRecetario(RecetarioContext ctx) {
        String nombre = ctx.INGREDIENTE().getText();

        if (!variables.containsKey(nombre)) {
            throw new IllegalStateException();
        }

        System.out.print("Ingresa un valor para " + nombre + ": ");
        String input = entrada.nextLine().trim();
        int valor;

        if (esTipoBooleano(tipos.get(nombre))) {
            if (input.equalsIgnoreCase("verdadero") || input.equalsIgnoreCase("tambien") || input.equalsIgnoreCase("true") || input.equals("1")) {
                valor = 1;
            } else if (input.equalsIgnoreCase("falso") || input.equalsIgnoreCase("false") || input.equals("0")) {
                valor = 0;
            } else {
                throw new IllegalArgumentException();
            }
        } else {
            valor = Integer.parseInt(input);
        }

        variables.put(nombre, valor);
        System.out.println("Lectura válida: " + nombre + " = " + valor + " (Linea : " + ctx.getStart().getLine() + ")");

        return valor;
    }
}