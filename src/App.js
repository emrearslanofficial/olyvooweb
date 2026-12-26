import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LanguageProvider } from "./context/LanguageContext";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Preview from "./components/Preview";
import SecuritySection from "./components/SecuritySection";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import DeleteAccount from "./pages/DeleteAccount";
import DeleteKelimeAccount from "./pages/DeleteKelimeSimyaAccount";
import PrivacyPolicy from "./pages/PrivacyPolicy";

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

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <div className="bg-canvas text-ink min-h-screen w-full overflow-x-hidden font-inter selection:bg-brandBlue selection:text-white">
                <Navbar />
                <main>
                  <Hero />
                  <Features />
                  <Preview />
                  <SecuritySection />
                  <CTA />
                </main>
                <Footer />
              </div>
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
  return (
    <LanguageProvider>
      <Router>
        <AnimatedRoutes />
      </Router>
    </LanguageProvider>
  );
}

export default App;
