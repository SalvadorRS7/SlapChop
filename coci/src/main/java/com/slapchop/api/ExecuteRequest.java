package com.slapchop.api;

/**
 * Request payload for the {@code /api/execute} endpoint.
 */
public class ExecuteRequest {

    private String code;
    private String input;

    public ExecuteRequest() {
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getInput() {
        return input;
    }

    public void setInput(String input) {
        this.input = input;
    }
}
