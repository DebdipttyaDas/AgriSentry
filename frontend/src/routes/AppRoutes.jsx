import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import MainLayout from '../components/layout/MainLayout';
import AuthLayout from '../components/layout/AuthLayout';

// Auth Pages
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';

// Dashboard Pages
import DashboardOverviewPage from '../pages/dashboard/DashboardOverviewPage';
import RecentActivityPage from '../pages/dashboard/RecentActivityPage';
import CropHealthPage from '../pages/dashboard/CropHealthPage';
import WeatherAlertsPage from '../pages/dashboard/WeatherAlertsPage';

// Disease Diagnosis Flow Pages
import NewDiagnosisPage from '../pages/diagnosis/NewDiagnosisPage';
import SelectCropPage from '../pages/diagnosis/SelectCropPage';
import CaptureUploadPage from '../pages/diagnosis/CaptureUploadPage';
import ImageValidationPage from '../pages/diagnosis/ImageValidationPage';
import DiagnosisResultPage from '../pages/diagnosis/DiagnosisResultPage';
import DiseaseDetailsPage from '../pages/diagnosis/DiseaseDetailsPage';
import TreatmentPlanPage from '../pages/diagnosis/TreatmentPlanPage';
import PreventionGuidePage from '../pages/diagnosis/PreventionGuidePage';
import RequestExpertReviewPage from '../pages/diagnosis/RequestExpertReviewPage';
import VerifiedReportPage from '../pages/diagnosis/VerifiedReportPage';

// My Farm Management Pages
import MyFarmDashboardPage from '../pages/farm/MyFarmDashboardPage';
import MyCropsPage from '../pages/farm/MyCropsPage';
import MyFieldsPage from '../pages/farm/MyFieldsPage';
import DiagnosisHistoryPage from '../pages/farm/DiagnosisHistoryPage';
import TreatmentLogPage from '../pages/farm/TreatmentLogPage';
import CropTimelinePage from '../pages/farm/CropTimelinePage';
import RemindersPage from '../pages/farm/RemindersPage';

// Learn & Support Pages
import LearnSupportDashboardPage from '../pages/learn/LearnSupportDashboardPage';
import CropLibraryPage from '../pages/learn/CropLibraryPage';
import DiseaseLibraryPage from '../pages/learn/DiseaseLibraryPage';
import PreventionGuidesPage from '../pages/learn/PreventionGuidesPage';
import FarmingTipsPage from '../pages/learn/FarmingTipsPage';
import AskExpertPage from '../pages/learn/AskExpertPage';
import CommunityDiscussionsPage from '../pages/learn/CommunityDiscussionsPage';
import FaqsPage from '../pages/learn/FaqsPage';

// Profile & Settings Pages
import ProfileSettingsOverviewPage from '../pages/profile/ProfileSettingsOverviewPage';
import PersonalProfilePage from '../pages/profile/PersonalProfilePage';
import FarmDetailsPage from '../pages/profile/FarmDetailsPage';
import LanguageSettingsPage from '../pages/profile/LanguageSettingsPage';
import NotificationsSettingsPage from '../pages/profile/NotificationsSettingsPage';
import PrivacySecurityPage from '../pages/profile/PrivacySecurityPage';
import HelpSupportPage from '../pages/profile/HelpSupportPage';

const AppRoutes = () => {
  return (
    <Routes>
      {/* 1. Farmer Portal Entry & Authentication */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Authenticated Farmer App Shell */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* 2. Dashboard Modules */}
        <Route path="/dashboard" element={<DashboardOverviewPage />} />
        <Route path="/dashboard/recent-activity" element={<RecentActivityPage />} />
        <Route path="/dashboard/crop-health" element={<CropHealthPage />} />
        <Route path="/dashboard/weather-alerts" element={<WeatherAlertsPage />} />

        {/* 3. Disease Diagnosis Workflow */}
        <Route path="/diagnosis/new" element={<NewDiagnosisPage />} />
        <Route path="/diagnosis/select-crop" element={<SelectCropPage />} />
        <Route path="/diagnosis/capture" element={<CaptureUploadPage />} />
        <Route path="/diagnosis/validate" element={<ImageValidationPage />} />
        <Route path="/diagnosis/result/:id" element={<DiagnosisResultPage />} />
        <Route path="/diagnosis/result/:id/details" element={<DiseaseDetailsPage />} />
        <Route path="/diagnosis/result/:id/treatment" element={<TreatmentPlanPage />} />
        <Route path="/diagnosis/result/:id/prevention" element={<PreventionGuidePage />} />
        <Route path="/diagnosis/result/:id/expert-review" element={<RequestExpertReviewPage />} />
        <Route path="/diagnosis/result/:id/verified-report" element={<VerifiedReportPage />} />

        {/* 4. My Farm Modules */}
        <Route path="/farm" element={<MyFarmDashboardPage />} />
        <Route path="/farm/crops" element={<MyCropsPage />} />
        <Route path="/farm/fields" element={<MyFieldsPage />} />
        <Route path="/farm/history" element={<DiagnosisHistoryPage />} />
        <Route path="/farm/treatments" element={<TreatmentLogPage />} />
        <Route path="/farm/timeline" element={<CropTimelinePage />} />
        <Route path="/farm/reminders" element={<RemindersPage />} />

        {/* 5. Learn & Support Modules */}
        <Route path="/learn" element={<LearnSupportDashboardPage />} />
        <Route path="/learn/crop-library" element={<CropLibraryPage />} />
        <Route path="/learn/disease-library" element={<DiseaseLibraryPage />} />
        <Route path="/learn/prevention-guides" element={<PreventionGuidesPage />} />
        <Route path="/learn/farming-tips" element={<FarmingTipsPage />} />
        <Route path="/learn/ask-expert" element={<AskExpertPage />} />
        <Route path="/learn/community" element={<CommunityDiscussionsPage />} />
        <Route path="/learn/faqs" element={<FaqsPage />} />

        {/* 6. Profile & Settings */}
        <Route path="/profile" element={<ProfileSettingsOverviewPage />} />
        <Route path="/profile/personal" element={<PersonalProfilePage />} />
        <Route path="/profile/farm-details" element={<FarmDetailsPage />} />
        <Route path="/profile/language" element={<LanguageSettingsPage />} />
        <Route path="/profile/notifications" element={<NotificationsSettingsPage />} />
        <Route path="/profile/privacy-security" element={<PrivacySecurityPage />} />
        <Route path="/profile/help-support" element={<HelpSupportPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;
