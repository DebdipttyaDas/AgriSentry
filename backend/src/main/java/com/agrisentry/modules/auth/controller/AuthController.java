package com.agrisentry.modules.auth.controller;

import com.agrisentry.common.response.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    // Workflow: Register / Login -> Authentication (Verify user credentials)

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<Map<String, Object>>> registerUser(@RequestBody Map<String, Object> registerRequest) {
        return ResponseEntity.ok(ApiResponse.success("Farmer registered successfully", registerRequest));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<Map<String, Object>>> authenticateUser(@RequestBody Map<String, Object> loginRequest) {
        return ResponseEntity.ok(ApiResponse.success("Authentication successful", Map.of("token", "jwt-placeholder-token", "role", "ROLE_FARMER")));
    }

    @PostMapping("/refresh-token")
    public ResponseEntity<ApiResponse<Map<String, Object>>> refreshToken(@RequestBody Map<String, String> tokenRequest) {
        return ResponseEntity.ok(ApiResponse.success("Token refreshed successfully", Map.of("token", "new-jwt-token")));
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getCurrentFarmer() {
        return ResponseEntity.ok(ApiResponse.success("Current authenticated farmer retrieved", Map.of("farmerId", 1, "username", "farmer_john")));
    }

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<Void>> logoutFarmer() {
        return ResponseEntity.ok(ApiResponse.success("Farmer logged out successfully", null));
    }
}
