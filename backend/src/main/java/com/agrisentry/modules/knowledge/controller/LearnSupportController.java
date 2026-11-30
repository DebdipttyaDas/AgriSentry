package com.agrisentry.modules.knowledge.controller;

import com.agrisentry.common.response.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/learn")
public class LearnSupportController {

    // 1. Crop Library: Crop information
    @GetMapping("/crop-library")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getCropLibrary() {
        return ResponseEntity.ok(ApiResponse.success("Crop library retrieved", List.of(
                Map.of("id", "tomato", "name", "Tomato", "optimalTemp", "18-27°C", "waterRequirement", "Moderate", "commonPests", List.of("Aphids", "Whiteflies", "Early Blight"))
        )));
    }

    // 2. Disease Library: Disease database
    @GetMapping("/disease-library")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getDiseaseLibrary() {
        return ResponseEntity.ok(ApiResponse.success("Disease catalog retrieved", List.of(
                Map.of("id", "early-blight", "disease", "Early Blight", "crop", "Tomato/Potato", "pathogenType", "Fungal", "severity", "High")
        )));
    }

    // 3. Prevention Guides: Best practices
    @GetMapping("/prevention-guides")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getPreventionGuides() {
        return ResponseEntity.ok(ApiResponse.success("Prevention best practices retrieved", List.of(
                Map.of("id", 1, "topic", "Integrated Pest Management (IPM)", "summary", "Eco-friendly biological strategies to stop diseases before manifestation.")
        )));
    }

    // 4. Farming Tips: Expert tips & techniques
    @GetMapping("/farming-tips")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getFarmingTips() {
        return ResponseEntity.ok(ApiResponse.success("Expert farming tips retrieved", List.of(
                Map.of("id", 1, "title", "Drip Irrigation Benefits for Foliage Health", "tip", "Delivering water directly to root zones prevents fungal spores from splashing.")
        )));
    }

    // 5. Ask an Expert: Submit your query
    @PostMapping("/ask-expert")
    public ResponseEntity<ApiResponse<Map<String, Object>>> submitExpertQuery(@RequestBody Map<String, Object> queryDto) {
        return ResponseEntity.ok(ApiResponse.success("Query submitted to agronomist specialist", Map.of(
                "queryTicketId", "EXP-QRY-501",
                "status", "QUEUED",
                "submittedData", queryDto
        )));
    }

    // 6. Community: Farmer discussions
    @GetMapping("/community/discussions")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getCommunityDiscussions() {
        return ResponseEntity.ok(ApiResponse.success("Community discussion threads retrieved", List.of(
                Map.of("id", 10, "author", "Farmer Dave", "topic", "Organic neem oil ratios for powdery mildew", "repliesCount", 8)
        )));
    }

    // 7. FAQs: Common questions
    @GetMapping("/faqs")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getFaqs() {
        return ResponseEntity.ok(ApiResponse.success("Frequently asked questions retrieved", List.of(
                Map.of("question", "How accurate is the AI plant disease detection model?", "answer", "Our model delivers >95% accuracy under clear leaf lighting conditions.")
        )));
    }
}
