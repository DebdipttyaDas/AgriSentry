package com.agrisentry.modules.dashboard.controller;

import com.agrisentry.common.response.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/dashboard")
public class DashboardController {

    // 1. Overview (Platform summary)
    @GetMapping("/overview")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getOverview() {
        return ResponseEntity.ok(ApiResponse.success("Overview retrieved", Map.of(
                "totalCrops", 5,
                "activeDiagnoses", 2,
                "healthyFieldsPercentage", 88.5,
                "pendingTreatments", 1
        )));
    }

    // 2. Recent Activity (Latest actions)
    @GetMapping("/recent-activity")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getRecentActivity() {
        return ResponseEntity.ok(ApiResponse.success("Recent activity retrieved", List.of(
                Map.of("id", 1, "action", "Diagnosed Tomato Early Blight", "timestamp", "2026-11-22T08:30:00"),
                Map.of("id", 2, "action", "Applied organic copper spray on Field A", "timestamp", "2026-11-21T16:00:00")
        )));
    }

    // 3. Crop Health (Crop status & condition)
    @GetMapping("/crop-health")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getCropHealthSummary() {
        return ResponseEntity.ok(ApiResponse.success("Crop health status retrieved", Map.of(
                "overallCondition", "Good",
                "riskLevel", "Moderate",
                "affectedCropsCount", 1
        )));
    }

    // 4. Weather & Alerts (Weather and crop alerts)
    @GetMapping("/weather-alerts")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getWeatherAndAlerts() {
        return ResponseEntity.ok(ApiResponse.success("Weather & crop alerts retrieved", Map.of(
                "temperature", "26°C",
                "humidity", "74%",
                "rainfallForecast", "Heavy showers in 48h - high fungal risk",
                "alertType", "HIGH_HUMIDITY_BLIGHT_RISK"
        )));
    }

    // 5. Quick Actions (Diagnose, add crop, etc.)
    @GetMapping("/quick-actions")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getQuickActions() {
        return ResponseEntity.ok(ApiResponse.success("Quick actions list retrieved", List.of(
                Map.of("title", "New Diagnosis", "route", "/diagnosis/new"),
                Map.of("title", "Add Crop", "route", "/farm/crops/new"),
                Map.of("title", "Log Treatment", "route", "/farm/treatments/new"),
                Map.of("title", "Ask Expert", "route", "/learn/ask-expert")
        )));
    }
}
