import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Globe } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: t.nav.features, href: "#features" },
    { label: t.nav.preview, href: "#preview" },
    { label: t.nav.security, href: "#security" },
    { label: t.nav.download, href: "#download" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-canvas/85 backdrop-blur-xl border-b border-borderSlate/80 shadow-card"
          : "bg-canvas/40 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-5 h-16">
        <a href="#home" className="flex items-center gap-2.5 group">
          <img
            src="/assets/logo.png"
            alt="Olyvoo Logo"
            className="w-8 h-8 rounded-lg object-cover shadow-glowBlue/40"
          />
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-display font-extrabold tracking-tight text-ink">
              Olyvoo
            </span>
            <span className="hidden sm:inline-block text-[11px] font-medium text-inkSubtle border-l border-borderSlate pl-2">
              {t.nav.subtitle}
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-1 bg-surface/80 border border-borderSlate rounded-xl p-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-inkMuted hover:text-ink hover:bg-surfaceElevated transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <div
            className="inline-flex items-center bg-surface border border-borderSlate rounded-xl p-0.5"
            role="group"
            aria-label="Language Switcher"
          >
            <Globe size={13} className="text-inkSubtle ml-2 mr-1" />
            <button
              type="button"
              onClick={() => setLang("tr")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                lang === "tr"
                  ? "bg-brandBlue text-white"
                  : "text-inkMuted hover:text-ink"
              }`}
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                lang === "en"
                  ? "bg-brandBlue text-white"
                  : "text-inkMuted hover:text-ink"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#download"
            className="inline-flex items-center gap-1.5 bg-brandBlue hover:bg-brandBlueHover text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-glowBlue"
          >
            <span>{t.nav.cta}</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <div className="inline-flex items-center bg-surface border border-borderSlate rounded-lg p-0.5">
            <button
              type="button"
              onClick={() => setLang("tr")}
              className={`px-2 py-1 rounded-md text-[11px] font-bold transition-colors ${
                lang === "tr"
                  ? "bg-brandBlue text-white"
                  : "text-inkMuted hover:text-ink"
              }`}
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 py-1 rounded-md text-[11px] font-bold transition-colors ${
                lang === "en"
                  ? "bg-brandBlue text-white"
                  : "text-inkMuted hover:text-ink"
              }`}
            >
              EN
            </button>
          </div>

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
            <a
              href="#download"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex justify-center items-center gap-1.5 bg-brandBlue hover:bg-brandBlueHover text-white px-4 py-2.5 rounded-xl text-xs font-bold"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
