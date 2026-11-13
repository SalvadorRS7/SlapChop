
package com.slapchop;

import java.util.HashMap;

import com.slapchop.slapchopParser.AgregarContext;
import com.slapchop.slapchopParser.AlimentoContext;
import com.slapchop.slapchopParser.CalculoContext;
import com.slapchop.slapchopParser.CantidadContext;
import com.slapchop.slapchopParser.CocinaContext;
import com.slapchop.slapchopParser.ComentarioContext;
import com.slapchop.slapchopParser.CompararContext;
import com.slapchop.slapchopParser.EsContext;
import com.slapchop.slapchopParser.FotoContext;
import com.slapchop.slapchopParser.IngredienteContext;
import com.slapchop.slapchopParser.LlevaContext;
import com.slapchop.slapchopParser.ProporcionContext;
import com.slapchop.slapchopParser.RacionContext;
import com.slapchop.slapchopParser.RecetarioContext;

public class slapchopCustomVisitor extends slapchopBaseVisitor<Object> {

    public final HashMap<String, Integer> variables = new HashMap<>();
    public final HashMap<String, String> tipos = new HashMap<>();
    @Override
    public Object visitCocina(CocinaContext ctx) {
        System.out.println("Visitando cocina");
        for(AlimentoContext alimento : ctx.alimento()) {
            System.out.println("Visitando cocina: "+ alimento.getText());
        }
        return null;
    }
    @Override
    public Object visitAlimento(AlimentoContext ctx) {
        return visitChildren(ctx);
    }
    
}
