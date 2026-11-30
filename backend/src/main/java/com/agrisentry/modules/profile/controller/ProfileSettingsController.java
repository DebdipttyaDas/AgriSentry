package com.agrisentry.modules.profile.controller;

import com.agrisentry.common.response.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/profile-settings")
public class ProfileSettingsController {

    // 1. Personal Profile: Manage personal info
    @GetMapping("/personal")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getPersonalProfile() {
        return ResponseEntity.ok(ApiResponse.success("Personal profile retrieved", Map.of(
                "name", "John Doe",
                "phone", "+1-555-0199",
                "email", "john.farmer@agrisentry.org"
        )));
    }

    @PutMapping("/personal")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updatePersonalProfile(@RequestBody Map<String, Object> profile) {
        return ResponseEntity.ok(ApiResponse.success("Personal profile updated", profile));
    }

    // 2. Farm Details: Location, area, crops
    @GetMapping("/farm-details")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getFarmDetails() {
        return ResponseEntity.ok(ApiResponse.success("Farm details retrieved", Map.of(
                "farmName", "Green Valley Organic Farm",
                "location", "Sacramento County, CA",
                "totalArea", "25 Acres",
                "primaryCrops", "Tomato, Potato, Corn"
        )));
    }

    @PutMapping("/farm-details")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateFarmDetails(@RequestBody Map<String, Object> farmDetails) {
        return ResponseEntity.ok(ApiResponse.success("Farm details updated", farmDetails));
    }

    // 3. Language: Change app language
    @PutMapping("/language")
    public ResponseEntity<ApiResponse<Map<String, String>>> changeLanguage(@RequestBody Map<String, String> langRequest) {
        return ResponseEntity.ok(ApiResponse.success("Language preference updated", langRequest));
    }

    // 4. Notifications: Manage alerts
    @PutMapping("/notifications")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateNotificationPreferences(@RequestBody Map<String, Object> preferences) {
        return ResponseEntity.ok(ApiResponse.success("Notification preferences updated", preferences));
    }

    // 5. Privacy & Security: Account security
    @PutMapping("/privacy-security")
    public ResponseEntity<ApiResponse<String>> updateSecurityCredentials(@RequestBody Map<String, String> credentials) {
        return ResponseEntity.ok(ApiResponse.success("Security credentials updated successfully", "Password changed"));
    }

    // 6. Help & Support: Get assistance
    @PostMapping("/help-support")
    public ResponseEntity<ApiResponse<Map<String, Object>>> submitHelpTicket(@RequestBody Map<String, Object> helpTicket) {
        return ResponseEntity.ok(ApiResponse.success("Support ticket created", Map.of(
                "ticketId", "HELP-993",
                "status", "OPEN",
                "subject", helpTicket.getOrDefault("subject", "General Assistance")
        )));
    }

    // 7. Logout: Handled via /api/v1/auth/logout or client token invalidation
}
