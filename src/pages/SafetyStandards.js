import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { ShieldAlert, ArrowLeft, Mail, Globe } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { STORE_CONFIG } from "../config/storeConfig";

const SafetyStandards = () => {
  const { lang, setLang, t } = useLanguage();
  const s = t.safety;

  return (
    <section className="min-h-screen bg-canvas text-ink px-5 py-12">
      <Helmet>
        <title>{s.title} – Olyvoo</title>
        <meta
          name="description"
          content="Olyvoo Child & Community Safety Standards (Google Play CSAE / CSAM compliance)."
        />
      </Helmet>

      <div className="max-w-3xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-inkMuted hover:text-ink text-xs font-semibold px-3 py-1.5 rounded-xl bg-surface border border-borderSlate transition-colors"
          >
            <ArrowLeft size={14} />
            <span>{s.backHome}</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-inkSubtle text-xs font-medium">
              <ShieldAlert size={14} className="text-emerald" />
              <span>{s.lastUpdated}</span>
            </div>

            <div className="inline-flex items-center bg-surface border border-borderSlate rounded-xl p-0.5">
              <Globe size={12} className="text-inkSubtle ml-2 mr-1" />
              <button
                type="button"
                onClick={() => setLang("tr")}
                className={`px-2 py-0.5 rounded-lg text-[11px] font-bold transition-colors ${
                  lang === "tr" ? "bg-brandBlue text-white" : "text-inkMuted hover:text-ink"
                }`}
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2 py-0.5 rounded-lg text-[11px] font-bold transition-colors ${
                  lang !== "tr" ? "bg-brandBlue text-white" : "text-inkMuted hover:text-ink"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <img
            src="/assets/logo.png"
            alt="Olyvoo Logo"
            className="w-10 h-10 object-cover rounded-xl"
          />
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
              {s.title}
            </h1>
            <p className="text-xs text-inkSubtle">{s.subtitle}</p>
          </div>
        </div>

        <div className="bg-surface border border-borderSlate rounded-3xl p-6 sm:p-8 shadow-card space-y-6">
          <p className="text-inkMuted text-sm leading-relaxed pb-6 border-b border-borderSlate">
            {s.intro}
          </p>

          {s.sections.map((sec) => (
            <div
              key={sec.title}
              className="pb-6 border-b border-borderSlate last:border-b-0 last:pb-0"
            >
              <h2 className="font-display text-base font-bold text-ink mb-2 flex items-center gap-2">
                <span className="w-1.5 h-4 rounded-full bg-emerald inline-block shrink-0" />
                <span>{sec.title}</span>
              </h2>
              <p className="text-inkMuted leading-relaxed text-sm">{sec.body}</p>
            </div>
          ))}

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${STORE_CONFIG.SUPPORT_EMAIL}?subject=Olyvoo%20Safety%20Report`}
              className="inline-flex items-center gap-2 bg-emerald text-canvas font-bold text-xs px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
            >
              <Mail size={14} />
              <span>{s.contactCta}</span>
            </a>
            <Link
              to="/privacy-policy"
              className="text-xs font-semibold text-inkMuted hover:text-ink underline underline-offset-4"
            >
              {t.footer.privacy}
            </Link>
            <Link
              to="/terms"
              className="text-xs font-semibold text-inkMuted hover:text-ink underline underline-offset-4"
            >
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SafetyStandards;
