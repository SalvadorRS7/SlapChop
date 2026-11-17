
package com.slapchop;

import java.util.HashMap;

import com.slapchop.slapchopParser.AgregarContext;
import com.slapchop.slapchopParser.CantidadContext;
import com.slapchop.slapchopParser.CocinaContext;
import com.slapchop.slapchopParser.IngredienteContext;

public class slapchopCustomVisitor extends slapchopBaseVisitor<Object> {

    public final HashMap<String, Integer> variables = new HashMap<>();
    public final HashMap<String, String> tipos = new HashMap<>();

    @Override
    public Object visitCocina(CocinaContext ctx) {
        System.out.println("Cocina visitada");
        for(IngredienteContext ingrediente : ctx.ingrediente()) {
            visit(ingrediente);
            System.out.println("Visitando un ingrediente: " + ingrediente.getText());
        }
        return 0;
    }

    @Override
    public Object visitIngrediente(IngredienteContext ctx) {
        return visitChildren(ctx);
    }

    @Override
    public Object visitAgregar(AgregarContext ctx) {
        return visitChildren(ctx);
    }

    @Override
    public Object visitCantidad(CantidadContext ctx) {
        return visitChildren(ctx);

    }
    
}
