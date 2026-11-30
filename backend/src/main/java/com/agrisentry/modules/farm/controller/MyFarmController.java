package com.agrisentry.modules.farm.controller;

import com.agrisentry.common.response.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/farm")
public class MyFarmController {

    // 1. My Crops: Add / update crops
    @GetMapping("/crops")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getMyCrops() {
        return ResponseEntity.ok(ApiResponse.success("Farmer crops retrieved", List.of(
                Map.of("id", 1, "cropName", "Roma Tomato", "fieldId", 101, "plantingDate", "2026-09-10", "status", "FLOWERING"),
                Map.of("id", 2, "cropName", "Kennebec Potato", "fieldId", 102, "plantingDate", "2026-10-01", "status", "VEGETATIVE")
        )));
    }

    @PostMapping("/crops")
    public ResponseEntity<ApiResponse<Map<String, Object>>> addOrUpdateCrop(@RequestBody Map<String, Object> cropDto) {
        return ResponseEntity.ok(ApiResponse.success("Crop saved successfully", cropDto));
    }

    // 2. My Fields: Add / update fields
    @GetMapping("/fields")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getMyFields() {
        return ResponseEntity.ok(ApiResponse.success("Farmer fields retrieved", List.of(
                Map.of("id", 101, "fieldName", "North Acre 1", "soilType", "Loamy", "areaAcres", 2.5),
                Map.of("id", 102, "fieldName", "South Plot B", "soilType", "Clay Loam", "areaAcres", 1.8)
        )));
    }

    @PostMapping("/fields")
    public ResponseEntity<ApiResponse<Map<String, Object>>> addOrUpdateField(@RequestBody Map<String, Object> fieldDto) {
        return ResponseEntity.ok(ApiResponse.success("Field saved successfully", fieldDto));
    }

    // 3. Diagnosis History: All past reports
    @GetMapping("/diagnosis-history")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getDiagnosisHistory() {
        return ResponseEntity.ok(ApiResponse.success("Past diagnosis history retrieved", List.of(
                Map.of("id", "DIAG-101", "crop", "Tomato", "disease", "Early Blight", "date", "2026-11-20", "status", "TREATED"),
                Map.of("id", "DIAG-098", "crop", "Potato", "disease", "Healthy", "date", "2026-11-15", "status", "VERIFIED")
        )));
    }

    // 4. Treatment Log: Record treatments
    @GetMapping("/treatments")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getTreatmentLogs() {
        return ResponseEntity.ok(ApiResponse.success("Treatment logs retrieved", List.of(
                Map.of("id", 1, "cropId", 1, "treatmentName", "Copper Fungicide 50% WP", "dosage", "2g / Litre", "dateApplied", "2026-11-21")
        )));
    }

    @PostMapping("/treatments")
    public ResponseEntity<ApiResponse<Map<String, Object>>> recordTreatment(@RequestBody Map<String, Object> treatmentDto) {
        return ResponseEntity.ok(ApiResponse.success("Treatment recorded successfully", treatmentDto));
    }

    // 5. Crop Timeline: Track crop progress
    @GetMapping("/crops/{cropId}/timeline")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getCropTimeline(@PathVariable Long cropId) {
        return ResponseEntity.ok(ApiResponse.success("Crop progress timeline retrieved", List.of(
                Map.of("stage", "Sowing / Germination", "status", "COMPLETED", "date", "2026-09-10"),
                Map.of("stage", "Vegetative Growth", "status", "COMPLETED", "date", "2026-10-05"),
                Map.of("stage", "Flowering & Fruit Set", "status", "IN_PROGRESS", "date", "2026-11-15"),
                Map.of("stage", "Maturity & Harvest", "status", "UPCOMING", "date", "2026-12-20")
        )));
    }

    // 6. Reminders: Season & treatment alerts
    @GetMapping("/reminders")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getReminders() {
        return ResponseEntity.ok(ApiResponse.success("Season and treatment reminders retrieved", List.of(
                Map.of("id", 1, "type", "TREATMENT_REPEAT", "message", "Second booster spray of bio-fungicide due in 2 days", "dueDate", "2026-11-24"),
                Map.of("id", 2, "type", "SEASONAL_IRRIGATION", "message", "Reduce overhead watering prior to forecasted rains", "dueDate", "2026-11-23")
        )));
    }
}
