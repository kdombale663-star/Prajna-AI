import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;

/**
 * Optional zero-dependency Java HTTP API starter for Prajna AI.
 * The current live academic prototype runs fully client-side in JavaScript + LocalStorage.
 * Compile & run locally if extending to a Java backend:
 *   javac PrajnaServer.java && java PrajnaServer
 */
public class PrajnaServer {
    public static void main(String[] args) throws IOException {
        int port = 8080;
        HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);

        server.createContext("/api/health", new JsonHandler(
            "{\"status\":\"ok\",\"service\":\"Prajna AI Java Starter\"}"
        ));

        server.createContext("/api/topics/python-loops", new JsonHandler(
            "{\"id\":\"topic-python-loops\",\"title\":\"Python Loops\",\"concepts\":[\"for-iteration\",\"range-bounds\",\"while-termination\",\"break-continue\",\"nested-loops\"]}"
        ));

        server.setExecutor(null);
        System.out.println("Prajna AI Java starter listening on http://localhost:" + port);
        server.start();
    }

    static class JsonHandler implements HttpHandler {
        private final String payload;

        JsonHandler(String payload) {
            this.payload = payload;
        }

        @Override
        public void handle(HttpExchange exchange) throws IOException {
            byte[] bytes = payload.getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().add("Content-Type", "application/json");
            exchange.getResponseHeaders().add("Access-Control-Allow-Origin", "*");
            exchange.sendResponseHeaders(200, bytes.length);
            try (OutputStream out = exchange.getResponseBody()) {
                out.write(bytes);
            }
        }
    }
}
