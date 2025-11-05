package com.smartutility.controller;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Flux;

import java.time.Duration;
import java.time.Instant;
import java.util.Random;

@RestController
public class AnalyticsController {
    private final Random rnd = new Random();

    // SSE stream emitting a JSON string every 2 seconds
    @GetMapping(path = "/api/analytics/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public Flux<String> stream() {
        return Flux.interval(Duration.ofSeconds(2))
                .map(i -> {
                    double usage = 0.5 + rnd.nextDouble() * 5.0;
                    String payload = "{\"timestamp\":\"" + Instant.now().toString() + "\",\"usage\":" + String.format("%.2f", usage) + "}";
                    // reactor will handle formatting; SSE event must be prefixed by "data:"
                    return "data:" + payload + "\n\n";
                });
    }
}
