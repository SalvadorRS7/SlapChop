package com.slapchop.api;

/**
 * Response payload returned by the {@code /api/execute} endpoint.
 */
public class ExecuteResponse {

    private final String output;
    private final String error;

    public ExecuteResponse(String output, String error) {
        this.output = output != null ? output : "";
        this.error = error != null ? error : "";
    }

    public String getOutput() {
        return output;
    }

    public String getError() {
        return error;
    }
}
