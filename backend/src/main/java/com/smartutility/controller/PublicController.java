package com.smartutility.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class PublicController {
    @GetMapping("/api/public/status")
    public String status() {
        return "Smart Utility Backend Running 🚀";
    }
}
