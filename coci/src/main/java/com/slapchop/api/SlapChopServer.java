package com.slapchop.api;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;

import com.google.gson.Gson;
import com.google.gson.JsonSyntaxException;
import com.sun.net.httpserver.Headers;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpServer;

/**
 * Local HTTP server exposing {@code POST http://localhost:8080/api/execute} with CORS support.
 */
public class SlapChopServer {

    private static final int DEFAULT_PORT = 8080;
    private static final String ENDPOINT = "/api/execute";
    private static final Gson GSON = new Gson();

    public static void main(String[] args) throws IOException {
        int port = resolvePort(args);
        HttpServer server = HttpServer.create(new InetSocketAddress("localhost", port), 0);
        server.createContext(ENDPOINT, new ExecuteHandler());
        server.setExecutor(null);
        server.start();
        System.out.println("SlapChop HTTP server listening on http://localhost:" + port + ENDPOINT);
    }

    private static int resolvePort(String[] args) {
        if (args != null && args.length > 0) {
            try {
                return Integer.parseInt(args[0]);
            } catch (NumberFormatException ignored) {
                // Fall back to environment variable or default port.
            }
        }
        String envPort = System.getenv("PORT");
        if (envPort != null && !envPort.isBlank()) {
            try {
                return Integer.parseInt(envPort.trim());
            } catch (NumberFormatException ignored) {
                // Fall back to default port.
            }
        }
        return DEFAULT_PORT;
    }

    private static void addCorsHeaders(Headers headers) {
        headers.set("Access-Control-Allow-Origin", "*");
        headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
        headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
    }

    private static void sendJson(HttpExchange exchange, int statusCode, ExecuteResponse body) throws IOException {
        byte[] bytes = GSON.toJson(body).getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
        exchange.sendResponseHeaders(statusCode, bytes.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(bytes);
        }
    }

    private static class ExecuteHandler implements HttpHandler {

        @Override
        public void handle(HttpExchange exchange) throws IOException {
            addCorsHeaders(exchange.getResponseHeaders());
            String method = exchange.getRequestMethod();

            if ("OPTIONS".equalsIgnoreCase(method)) {
                exchange.sendResponseHeaders(204, -1);
                exchange.close();
                return;
            }

            if (!"POST".equalsIgnoreCase(method)) {
                sendJson(exchange, 405, new ExecuteResponse("", "Method not allowed. Use POST."));
                return;
            }

            String rawBody = new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
            ExecuteRequest request;
            try {
                request = GSON.fromJson(rawBody, ExecuteRequest.class);
            } catch (JsonSyntaxException e) {
                sendJson(exchange, 400, new ExecuteResponse("", "Invalid JSON payload: " + e.getMessage()));
                return;
            }

            if (request == null || request.getCode() == null) {
                sendJson(exchange, 400, new ExecuteResponse("", "Missing required 'code' field."));
                return;
            }

            ExecuteResponse response = SlapChopExecutor.execute(request.getCode(), request.getInput());
            sendJson(exchange, 200, response);
        }
    }
}
