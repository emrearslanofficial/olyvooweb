import React, { useState, useEffect, useRef } from "react";
import { Menu, X, ArrowUpRight, Globe, ChevronDown, Check } from "lucide-react";
import CountryFlag, { getCountryForLang } from "./CountryFlag";
import AnnouncementBanner from "./AnnouncementBanner";
import { useLanguage } from "../context/LanguageContext";

const Navbar = ({ onOpenDownload }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const { lang, setLang, t, languages } = useLanguage();

  const currentLang = languages.find((l) => l.code === lang) || languages[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const navLinks = [
    { label: t.nav.features, href: "#features" },
    { label: t.nav.passport, href: "#passport" },
    { label: t.nav.preview, href: "#preview" },
    { label: t.nav.faq, href: "#faq" },
    { label: t.nav.security, href: "#security" },
  ];

  const handleSelectLang = (code) => {
    setLang(code);
    setLangOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-canvas/88 backdrop-blur-xl border-b border-borderSlate/80 shadow-card"
          : "bg-canvas/45 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <AnnouncementBanner />
      <div className="max-w-6xl mx-auto flex justify-between items-center px-5 h-16">
        <a href="#home" className="flex items-center gap-2.5 group shrink-0">
          <img
            src="/assets/logo.png"
            alt="Olyvoo Logo"
            className="w-8 h-8 rounded-lg object-cover shadow-glowBlue/40"
          />
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-display font-extrabold tracking-tight text-ink">
              Olyvoo
            </span>
            <span className="hidden lg:inline-block text-[11px] font-medium text-inkSubtle border-l border-borderSlate pl-2">
              {t.nav.subtitle}
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-0.5 bg-surface/80 border border-borderSlate rounded-xl p-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-inkMuted hover:text-ink hover:bg-surfaceElevated transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          {/* 8-Language Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLangOpen(!langOpen)}
              className="inline-flex items-center gap-1.5 bg-surface hover:bg-surfaceElevated border border-borderSlate rounded-xl px-3 py-2 text-xs font-bold text-ink transition-colors"
              aria-label="Select Language"
              aria-expanded={langOpen}
            >
              <Globe size={13} className="text-brandBlueLight" />
              <span>{currentLang.short}</span>
              <ChevronDown
                size={13}
                className={`text-inkSubtle transition-transform ${langOpen ? "rotate-180" : ""}`}
              />
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-surfaceElevated border border-borderSlate shadow-cardHover p-1.5 z-50">
                {languages.map((l) => {
                  const active = l.code === lang;
                  return (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => handleSelectLang(l.code)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                        active
                          ? "bg-brandBlue/20 text-brandBlueLight"
                          : "text-inkMuted hover:text-ink hover:bg-surface"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <CountryFlag code={getCountryForLang(l.code)} className="w-[18px] h-[12px]" />
                        <span>{l.nativeName}</span>
                      </span>
                      {active && <Check size={13} className="text-brandBlueLight shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenDownload}
            className="inline-flex items-center gap-1.5 bg-brandBlue hover:bg-brandBlueHover text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-glowBlue whitespace-nowrap"
          >
            <span>{t.nav.cta}</span>
            <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            aria-label="Select Language"
            className="bg-surface border border-borderSlate rounded-lg px-2 py-1.5 text-xs font-bold text-ink outline-none"
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code} className="bg-surface text-ink">
                {l.short}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg border border-borderSlate bg-surface text-ink hover:bg-surfaceElevated transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-surface/95 backdrop-blur-xl border-b border-borderSlate px-5 py-4 space-y-2 shadow-card">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-inkMuted hover:text-ink hover:bg-surfaceElevated transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-borderSlate">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDownload();
              }}
              className="w-full inline-flex justify-center items-center gap-1.5 bg-brandBlue hover:bg-brandBlueHover text-white px-4 py-2.5 rounded-xl text-xs font-bold"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
