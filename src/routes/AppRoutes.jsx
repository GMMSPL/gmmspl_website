import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HeroSection from "../features/home/HeroSection";
import MetricsAndBentoSection from "../features/home/MetricsAndBentoSection";
import TestimonialsAndFooter from "../features/home/TestimonialsAndFooter";
import CustomersSection from "../features/home/CustomersSection";
import ManagementPage from "../features/management/ManagementPage";
import ContactPage from "@/features/contact/ContactPage";
import MilestonesPage from "@/features/milestones/MilestonesPage";
import GalleryPage from "@/features/gallery/GalleryPage";
import PtcProductsPage from "@/pages/product/PtcProductsPage";
import CimatronProductsPage from "@/pages/product/CimatronProductsPage";
import BricsCadProductsPage from "@/pages/product/BricsCadProductsPage";
import MesysProductsPage from "@/pages/product/MesysProductsPage";
import SimsolidPage from "@/pages/product/SimsolidPage";
import TalentAcquisitionPage from "@/pages/service/TalentAcquisitionServicesPage";
import EngineeringAutomationPage from "@/pages/service/EngineeringAutomationPage";
import AIEngineeringServicesPage from "@/pages/service/AIEngineeringServicesPage";

import PtcDigitalThreadPage from "@/pages/service/PtcDigitalThread";
import CareersPage from "@/pages/careers/CareersPage";

function HomeView() {
  return (
    <>
      <HeroSection />
      <CustomersSection />
      <MetricsAndBentoSection />
      <TestimonialsAndFooter />
    </>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomeView />} />
      <Route path="/about/management" element={<ManagementPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/about/milestones" element={<MilestonesPage />} />
      <Route path="/about/gallery" element={<GalleryPage />} />
      <Route path="/products/ptc" element={<PtcProductsPage />} />
      <Route path="/products/cimatron" element={<CimatronProductsPage />} />
      <Route path="/products/BricsCad" element={<BricsCadProductsPage />} />
      <Route path="/products/altair" element={<SimsolidPage/>} />
      <Route path="/products/Mesys" element={<MesysProductsPage />} />
      <Route path="/service/TalentAcquisition" element={<TalentAcquisitionPage />} />
      <Route path="/service/PtcDigitalThread" element={<PtcDigitalThreadPage />} />
      <Route path="/service/EngineeringAutomationPage" element={<EngineeringAutomationPage/>} />
      <Route path="/service/AIEngineering" element={<AIEngineeringServicesPage />} />
      <Route path="/careers" element={<CareersPage />} />


      {/* Alias & fallback redirects */}
      <Route
        path="/management"
        element={<Navigate to="/about/management" replace />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}