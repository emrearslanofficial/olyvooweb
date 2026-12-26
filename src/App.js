import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LanguageProvider } from "./context/LanguageContext";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatchSimulator from "./components/MatchSimulator";
import Features from "./components/Features";
import PassportPlayground from "./components/PassportPlayground";
import Preview from "./components/Preview";
import FAQSection from "./components/FAQSection";
import SecuritySection from "./components/SecuritySection";
import EarlyAccessSection from "./components/EarlyAccessSection";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import DownloadModal from "./components/DownloadModal";

import DeleteAccount from "./pages/DeleteAccount";
import DeleteKelimeAccount from "./pages/DeleteKelimeSimyaAccount";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import SafetyStandards from "./pages/SafetyStandards";
import TermsOfService from "./pages/TermsOfService";
import SmartDownload from "./pages/SmartDownload";
import ShareProfileLanding from "./pages/ShareProfileLanding";
import PressKit from "./pages/PressKit";
import IdiomsGuide from "./pages/IdiomsGuide";

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = ({ onOpenDownload }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <div className="bg-canvas text-ink min-h-screen w-full overflow-x-hidden font-inter selection:bg-brandBlue selection:text-white">
                <Navbar onOpenDownload={onOpenDownload} />
                <main>
                  <Hero onOpenDownload={onOpenDownload} />
                  <MatchSimulator />
                  <Features />
                  <PassportPlayground />
                  <Preview />
                  <FAQSection />
                  <SecuritySection />
                  <EarlyAccessSection />
                  <CTA onOpenDownload={onOpenDownload} />
                </main>
                <Footer />
              </div>
            </PageWrapper>
          }
        />

        <Route
          path="/go"
          element={
            <PageWrapper>
              <SmartDownload />
            </PageWrapper>
          }
        />
        <Route
          path="/download"
          element={
            <PageWrapper>
              <SmartDownload />
            </PageWrapper>
          }
        />
        <Route
          path="/safety"
          element={
            <PageWrapper>
              <SafetyStandards />
            </PageWrapper>
          }
        />
        <Route
          path="/press"
          element={
            <PageWrapper>
              <PressKit />
            </PageWrapper>
          }
        />
        <Route
          path="/idioms"
          element={
            <PageWrapper>
              <IdiomsGuide />
            </PageWrapper>
          }
        />
        <Route
          path="/terms"
          element={
            <PageWrapper>
              <TermsOfService />
            </PageWrapper>
          }
        />
        <Route
          path="/u/:handle"
          element={
            <PageWrapper>
              <ShareProfileLanding onOpenDownload={onOpenDownload} />
            </PageWrapper>
          }
        />
        <Route
          path="/passport/:handle"
          element={
            <PageWrapper>
              <ShareProfileLanding onOpenDownload={onOpenDownload} />
            </PageWrapper>
          }
        />
        <Route
          path="/invite/:handle"
          element={
            <PageWrapper>
              <ShareProfileLanding onOpenDownload={onOpenDownload} />
            </PageWrapper>
          }
        />
        <Route
          path="/delete-account"
          element={
            <PageWrapper>
              <DeleteAccount />
            </PageWrapper>
          }
        />
        <Route
          path="/delete-kelime-account"
          element={
            <PageWrapper>
              <DeleteKelimeAccount />
            </PageWrapper>
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <PageWrapper>
              <PrivacyPolicy />
            </PageWrapper>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const [downloadOpen, setDownloadOpen] = useState(false);

  return (
    <LanguageProvider>
      <Router>
        <AnimatedRoutes onOpenDownload={() => setDownloadOpen(true)} />
        <DownloadModal
          isOpen={downloadOpen}
          onClose={() => setDownloadOpen(false)}
        />
      </Router>
    </LanguageProvider>
  );
}

export default App;
