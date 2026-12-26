import React from "react";
import { Instagram, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { STORE_CONFIG } from "../config/storeConfig";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="py-10 border-t border-borderSlate bg-canvas text-inkMuted">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-borderSlate/70">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/logo.png"
                alt="Olyvoo Logo"
                className="w-7 h-7 rounded-lg object-cover"
              />
              <span className="text-lg font-display font-extrabold text-ink">
                Olyvoo
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-inkMuted">
              {t.footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-3 text-xs font-semibold">
            <a href="#features" className="hover:text-ink transition-colors">
              {t.footer.features}
            </a>
            <a href="#preview" className="hover:text-ink transition-colors">
              {t.footer.preview}
            </a>
            <Link to="/go" className="hover:text-ink transition-colors">
              {t.footer.smartLink}
            </Link>
            <Link to="/idioms" className="hover:text-ink transition-colors">
              Idioms
            </Link>
            <Link to="/press" className="hover:text-ink transition-colors">
              Press Kit
            </Link>
            <Link to="/safety" className="hover:text-ink transition-colors">
              {t.footer.safety}
            </Link>
            <Link to="/terms" className="hover:text-ink transition-colors">
              {t.footer.terms}
            </Link>
            <Link
              to="/privacy-policy"
              className="hover:text-ink transition-colors"
            >
              {t.footer.privacy}
            </Link>
            <Link
              to="/delete-account"
              className="hover:text-ink transition-colors"
            >
              {t.footer.deleteAccount}
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={STORE_CONFIG.INSTAGRAM_URL}
              className="w-9 h-9 rounded-xl border border-borderSlate bg-surface flex items-center justify-center text-inkMuted hover:text-ink hover:border-brandBlue/50 transition-colors"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={16} />
            </a>
            <a
              href={`mailto:${STORE_CONFIG.SUPPORT_EMAIL}`}
              className="w-9 h-9 rounded-xl border border-borderSlate bg-surface flex items-center justify-center text-inkMuted hover:text-ink hover:border-brandBlue/50 transition-colors"
              aria-label={t.footer.contactLabel}
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-inkSubtle">
          <p>
            © {new Date().getFullYear()} Olyvoo · {t.footer.rights}
          </p>
          <a
            href={`mailto:${STORE_CONFIG.SUPPORT_EMAIL}`}
            className="hover:text-ink transition-colors"
          >
            {STORE_CONFIG.SUPPORT_EMAIL}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
