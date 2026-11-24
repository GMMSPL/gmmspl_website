import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HeroSection from "../features/home/HeroSection";
import MetricsAndBentoSection from "../features/home/MetricsAndBentoSection";
import TestimonialsAndFooter from "../features/home/TestimonialsAndFooter";
import ManagementPage from "../features/management/ManagementPage";
import ContactPage from "@/features/contact/ContactPage";
import MilestonesPage from "@/features/milestones/MilestonesPage";
import PtcProductsPage from "@/pages/product/PtcProductsPage";
import CimatronProductsPage from "@/pages/product/CimatronProductsPage";
import BricsCadProductsPage from "@/pages/product/BricsCadProductsPage";
import TalentAcquisitionPage from "@/pages/service/TalentAcquisitionServicesPage";

function HomeView() {
  return (
    <>
      <HeroSection />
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
      <Route path="/products/ptc" element={<PtcProductsPage />} />
      <Route path="/products/cimatron" element={<CimatronProductsPage />} />
      <Route path="/products/BricsCad" element={<BricsCadProductsPage />} />
      <Route path="/service/TalentAcquisition" element={<TalentAcquisitionPage />} />


      {/* Alias & fallback redirects */}
      <Route
        path="/management"
        element={<Navigate to="/about/management" replace />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}