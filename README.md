# 🌱 AgriSentry - Farmer Portal (Plant Disease Detection Platform)

This repository contains the full-stack architecture and scaffolded structure for the **AgriSentry Farmer Portal**, structured strictly in accordance with the **Farmer Portal Workflow** diagram.

---

## 🏗 High-Level Architecture Overview

```text
AgriSentry/
├── backend/                  # Spring Boot 3.3.x (Java 17, Maven, JPA, Security, JWT)
│   ├── pom.xml
│   └── src/main/java/com/agrisentry/
│       ├── AgriSentryApplication.java
│       ├── common/          # Global configs, exceptions, responses, and file utils
│       ├── security/        # JWT Authentication, filters, and UserDetails service
│       └── modules/         # Package-by-feature domain modules matching workflow
│           ├── auth/        # Register, Login, Token verification
│           ├── dashboard/   # Overview, Activity, Crop Health, Weather, Quick Actions
│           ├── diagnosis/   # Image validation, AI model inference, Treatment, Expert review
│           ├── farm/        # Crops, Fields, History, Treatments, Timeline, Reminders
│           ├── knowledge/   # Crop & Disease Library, Prevention, Tips, Expert queries, FAQs
│           └── profile/     # Personal, Farm details, Language, Notifications, Security
│
└── frontend/                 # React 18+ (Vite, React Router v6, Axios)
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── api/             # Axios client and feature API services
        ├── components/      # Reusable and module-specific UI components
        ├── context/         # Auth, Language, Notification contexts
        ├── pages/           # Pages mapped 1-to-1 with every node in the workflow
        │   ├── auth/
        │   ├── dashboard/
        │   ├── diagnosis/
        │   ├── farm/
        │   ├── learn/
        │   └── profile/
        └── routes/          # Central React Router navigation
```

---

## 🗺 Workflow-to-Application Mapping Matrix

| Workflow Node | React Route & Page Component | Spring Boot Controller & REST Endpoint |
| :--- | :--- | :--- |
| **FARMER PORTAL [Start]** | `/` (Redirect to `/dashboard` or `/login`) | Context Root (`/`) |
| **Register / Login** | `/login`, `/register` (`LoginPage`, `RegisterPage`) | `AuthController`: `POST /api/v1/auth/login`, `POST /api/v1/auth/register` |
| **Authentication** | `AuthContext`, `ProtectedRoute.jsx` | `JwtAuthenticationFilter`, `GET /api/v1/auth/me` |
| **Dashboard** | `/dashboard` (`DashboardOverviewPage`) | `DashboardController`: `GET /api/v1/dashboard/overview` |
| ↳ Overview | Embedded in `DashboardOverviewPage` | `GET /api/v1/dashboard/overview` |
| ↳ Recent Activity | `/dashboard/recent-activity` (`RecentActivityPage`) | `GET /api/v1/dashboard/recent-activity` |
| ↳ Crop Health | `/dashboard/crop-health` (`CropHealthPage`) | `GET /api/v1/dashboard/crop-health` |
| ↳ Weather & Alerts | `/dashboard/weather-alerts` (`WeatherAlertsPage`) | `GET /api/v1/dashboard/weather-alerts` |
| ↳ Quick Actions | `QuickActionsBar.jsx` on Dashboard | `GET /api/v1/dashboard/quick-actions` |
| **Disease Diagnosis** | `/diagnosis/new` (`NewDiagnosisPage`) | `DiagnosisController`: `POST /api/v1/diagnosis/session/init` |
| ↳ Select Crop | `/diagnosis/select-crop` (`SelectCropPage`) | `GET /api/v1/diagnosis/supported-crops` |
| ↳ Capture / Upload | `/diagnosis/capture` (`CaptureUploadPage`) | Multipart file upload |
| ↳ Image Validation | `/diagnosis/validate` (`ImageValidationPage`) | `POST /api/v1/diagnosis/validate-image` |
| ↳ Diagnosis Result | `/diagnosis/result/:id` (`DiagnosisResultPage`) | `POST /api/v1/diagnosis/detect` |
| &nbsp;&nbsp;↳ Disease Details | `/diagnosis/result/:id/details` (`DiseaseDetailsPage`) | `GET /api/v1/diagnosis/{id}/details` |
| &nbsp;&nbsp;↳ Treatment | `/diagnosis/result/:id/treatment` (`TreatmentPlanPage`) | `GET /api/v1/diagnosis/{id}/treatment` |
| &nbsp;&nbsp;↳ Prevention | `/diagnosis/result/:id/prevention` (`PreventionGuidePage`) | `GET /api/v1/diagnosis/{id}/prevention` |
| &nbsp;&nbsp;↳ Expert Review | `/diagnosis/result/:id/expert-review` (`RequestExpertReviewPage`) | `POST /api/v1/diagnosis/{id}/request-expert-review` |
| &nbsp;&nbsp;↳ Verified Report | `/diagnosis/result/:id/verified-report` (`VerifiedReportPage`) | `GET /api/v1/diagnosis/{id}/verified-report` |
| **My Farm** | `/farm` (`MyFarmDashboardPage`) | `MyFarmController` |
| ↳ My Crops | `/farm/crops` (`MyCropsPage`) | `GET /api/v1/farm/crops`, `POST /api/v1/farm/crops` |
| ↳ My Fields | `/farm/fields` (`MyFieldsPage`) | `GET /api/v1/farm/fields`, `POST /api/v1/farm/fields` |
| ↳ Diagnosis History | `/farm/history` (`DiagnosisHistoryPage`) | `GET /api/v1/farm/diagnosis-history` |
| ↳ Treatment Log | `/farm/treatments` (`TreatmentLogPage`) | `GET /api/v1/farm/treatments`, `POST /api/v1/farm/treatments` |
| ↳ Crop Timeline | `/farm/timeline` (`CropTimelinePage`) | `GET /api/v1/farm/crops/{id}/timeline` |
| ↳ Reminders | `/farm/reminders` (`RemindersPage`) | `GET /api/v1/farm/reminders` |
| **Learn & Support** | `/learn` (`LearnSupportDashboardPage`) | `LearnSupportController` |
| ↳ Crop Library | `/learn/crop-library` (`CropLibraryPage`) | `GET /api/v1/learn/crop-library` |
| ↳ Disease Library | `/learn/disease-library` (`DiseaseLibraryPage`) | `GET /api/v1/learn/disease-library` |
| ↳ Prevention Guides | `/learn/prevention-guides` (`PreventionGuidesPage`) | `GET /api/v1/learn/prevention-guides` |
| ↳ Farming Tips | `/learn/farming-tips` (`FarmingTipsPage`) | `GET /api/v1/learn/farming-tips` |
| ↳ Ask an Expert | `/learn/ask-expert` (`AskExpertPage`) | `POST /api/v1/learn/ask-expert` |
| ↳ Community | `/learn/community` (`CommunityDiscussionsPage`) | `GET /api/v1/learn/community/discussions` |
| ↳ FAQs | `/learn/faqs` (`FaqsPage`) | `GET /api/v1/learn/faqs` |
| **Profile & Settings** | `/profile` (`ProfileSettingsOverviewPage`) | `ProfileSettingsController` |
| ↳ Personal Profile | `/profile/personal` (`PersonalProfilePage`) | `GET/PUT /api/v1/profile-settings/personal` |
| ↳ Farm Details | `/profile/farm-details` (`FarmDetailsPage`) | `GET/PUT /api/v1/profile-settings/farm-details` |
| ↳ Language | `/profile/language` (`LanguageSettingsPage`) | `PUT /api/v1/profile-settings/language` |
| ↳ Notifications | `/profile/notifications` (`NotificationsSettingsPage`) | `PUT /api/v1/profile-settings/notifications` |
| ↳ Privacy & Security | `/profile/privacy-security` (`PrivacySecurityPage`) | `PUT /api/v1/profile-settings/privacy-security` |
| ↳ Help & Support | `/profile/help-support` (`HelpSupportPage`) | `POST /api/v1/profile-settings/help-support` |
| ↳ Logout | Top Navbar Logout Action | `POST /api/v1/auth/logout` + token clearance |
