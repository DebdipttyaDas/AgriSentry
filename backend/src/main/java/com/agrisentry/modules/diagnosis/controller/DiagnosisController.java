package com.agrisentry.modules.diagnosis.controller;

import com.agrisentry.common.response.ApiResponse;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/diagnosis")
public class DiagnosisController {

    // 1. New Diagnosis: Initialize detection session
    @PostMapping("/session/init")
    public ResponseEntity<ApiResponse<Map<String, Object>>> initDiagnosisSession() {
        return ResponseEntity.ok(ApiResponse.success("Diagnosis session started", Map.of("sessionId", "DIAG-2026-0091")));
    }

    // 2. Select Crop: Choose crop type
    @GetMapping("/supported-crops")
    public ResponseEntity<ApiResponse<List<Map<String, String>>>> getSupportedCrops() {
        return ResponseEntity.ok(ApiResponse.success("Supported crops retrieved", List.of(
                Map.of("id", "tomato", "name", "Tomato", "icon", "tomato.png"),
                Map.of("id", "potato", "name", "Potato", "icon", "potato.png"),
                Map.of("id", "corn", "name", "Corn / Maize", "icon", "corn.png"),
                Map.of("id", "rice", "name", "Paddy / Rice", "icon", "rice.png"),
                Map.of("id", "apple", "name", "Apple", "icon", "apple.png"),
                Map.of("id", "grape", "name", "Grape", "icon", "grape.png")
        )));
    }

    // 3. Capture / Upload + 4. Image Validation: Upload leaf image and check image quality
    @PostMapping(value = "/validate-image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Map<String, Object>>> validateLeafImage(
            @RequestParam("cropType") String cropType,
            @RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(ApiResponse.success("Image quality checked", Map.of(
                "isValid", true,
                "blurScore", 0.92,
                "lightingQuality", "Optimal",
                "isPlantLeafDetected", true,
                "temporaryImageId", "TEMP-IMG-8821"
        )));
    }

    // 5. Diagnosis Result: Disease data & AI model detection
    @PostMapping(value = "/detect", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Map<String, Object>>> runAiDetection(
            @RequestParam("cropType") String cropType,
            @RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(ApiResponse.success("AI Disease diagnosis completed", Map.of(
                "diagnosisId", "DIAG-RECORD-104",
                "cropType", cropType,
                "detectedDisease", "Tomato Early Blight (Alternaria solani)",
                "confidenceScore", 96.4,
                "severityLevel", "Moderate"
        )));
    }

    // 5.1. Disease Details: Symptoms & causes
    @GetMapping("/{diagnosisId}/details")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDiseaseDetails(@PathVariable String diagnosisId) {
        return ResponseEntity.ok(ApiResponse.success("Disease symptoms and causes retrieved", Map.of(
                "diseaseName", "Early Blight",
                "pathogen", "Alternaria solani (Fungus)",
                "symptoms", List.of("Concentric brown rings on older leaves", "Yellow halo surrounding spots", "Stem cankers"),
                "primaryCauses", List.of("Warm humid conditions", "Overhead irrigation", "Soil-borne spores")
        )));
    }

    // 5.2. Treatment: Management plan
    @GetMapping("/{diagnosisId}/treatment")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getTreatmentPlan(@PathVariable String diagnosisId) {
        return ResponseEntity.ok(ApiResponse.success("Treatment management plan retrieved", Map.of(
                "organicTreatment", "Apply copper fungicide or neem oil extract weekly.",
                "chemicalTreatment", "Apply Chlorothalonil or Mancozeb following label instructions.",
                "immediateActions", List.of("Prune lower affected leaves", "Avoid wetting foliage during watering", "Sterilize pruning shears")
        )));
    }

    // 5.3. Prevention: Avoid future infection
    @GetMapping("/{diagnosisId}/prevention")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getPreventionGuide(@PathVariable String diagnosisId) {
        return ResponseEntity.ok(ApiResponse.success("Prevention measures retrieved", Map.of(
                "cropRotation", "Rotate nightshade crops with non-solanaceous crops for 2-3 years.",
                "soilMulching", "Apply straw mulch to prevent soil splashing onto bottom leaves.",
                "resistantVarieties", List.of("Mountain Supreme", "Defiant PhR", "Iron Lady")
        )));
    }

    // 5.4. Expert Review: Request expert verification
    @PostMapping("/{diagnosisId}/request-expert-review")
    public ResponseEntity<ApiResponse<Map<String, Object>>> requestExpertReview(
            @PathVariable String diagnosisId,
            @RequestBody Map<String, Object> reviewRequest) {
        return ResponseEntity.ok(ApiResponse.success("Expert review requested successfully", Map.of(
                "reviewTicketId", "REV-7701",
                "status", "PENDING_AGRONOMIST_REVIEW",
                "assignedSpecialist", "Dr. A. Sharma (Plant Pathologist)",
                "estimatedResponseTime", "24 hours"
        )));
    }

    // 5.5. Verified Report: Expert's final diagnosis
    @GetMapping("/{diagnosisId}/verified-report")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getVerifiedReport(@PathVariable String diagnosisId) {
        return ResponseEntity.ok(ApiResponse.success("Verified expert report retrieved", Map.of(
                "reportId", "VR-2026-904",
                "verifiedBy", "Dr. A. Sharma (Agronomy Specialist)",
                "verificationStatus", "CONFIRMED_WITH_REMARKS",
                "specialistNotes", "Confirmed Early Blight in early stage. Advised mild biological fungicide first before chemical fungicides.",
                "verificationDate", "2026-11-22T09:00:00"
        )));
    }
}
