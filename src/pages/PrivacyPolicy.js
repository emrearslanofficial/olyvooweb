import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { ShieldCheck, ArrowLeft, Globe } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const Section = ({ title, children }) => (
  <div className="mb-6 pb-6 border-b border-borderSlate last:border-b-0 last:mb-0 last:pb-0">
    <h2 className="font-display text-base font-bold text-ink mb-2 flex items-center gap-2">
      <span className="w-1.5 h-4 rounded-full bg-brandBlueLight inline-block" />
      {title}
    </h2>
    <div className="text-inkMuted leading-relaxed space-y-2 text-sm">
      {children}
    </div>
  </div>
);

const PrivacyPolicy = () => {
  const { lang, setLang, t } = useLanguage();
  const p = t.privacy;

  return (
    <section className="min-h-screen bg-canvas text-ink px-5 py-12">
      <Helmet>
        <title>{p.title} – Olyvoo</title>
        <meta
          name="description"
          content="Privacy Policy for Olyvoo. Learn how we collect and use your personal data."
        />
      </Helmet>

      <div className="max-w-3xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-inkMuted hover:text-ink text-xs font-semibold px-3 py-1.5 rounded-xl bg-surface border border-borderSlate transition-colors"
          >
            <ArrowLeft size={14} />
            <span>{p.backHome}</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-inkSubtle text-xs font-medium">
              <ShieldCheck size={14} className="text-emerald" />
              <span>{p.lastUpdated}</span>
            </div>

            <div className="inline-flex items-center bg-surface border border-borderSlate rounded-xl p-0.5">
              <Globe size={12} className="text-inkSubtle ml-2 mr-1" />
              <button
                type="button"
                onClick={() => setLang("tr")}
                className={`px-2 py-0.5 rounded-lg text-[11px] font-bold transition-colors ${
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
                className={`px-2 py-0.5 rounded-lg text-[11px] font-bold transition-colors ${
                  lang === "en"
                    ? "bg-brandBlue text-white"
                    : "text-inkMuted hover:text-ink"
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
              {p.title}
            </h1>
            <p className="text-xs text-inkSubtle">{p.subtitle}</p>
          </div>
        </div>

        <div className="bg-surface border border-borderSlate rounded-3xl p-6 sm:p-8 shadow-card">
          <p className="text-inkMuted text-sm leading-relaxed mb-6 pb-6 border-b border-borderSlate">
            {p.intro1}{" "}
            <strong className="text-ink font-semibold">Olyvoo</strong>{" "}
            {p.intro2}
          </p>

          <Section title={p.s1Title}>
            <p>{p.s1Desc}</p>
            <ul className="list-disc ml-5 space-y-1 mt-1.5">
              {p.s1Items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section title={p.s2Title}>
            <ul className="list-disc ml-5 space-y-1">
              {p.s2Items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section title={p.s3Title}>
            <p>{p.s3Desc}</p>
            <ul className="list-disc ml-5 space-y-1 mt-1.5">
              <li>
                <strong className="text-ink font-semibold">
                  Google Firebase
                </strong>{" "}
                – {p.s3Firebase}
              </li>
              <li>
                <strong className="text-ink font-semibold">Google AdMob</strong>{" "}
                – {p.s3Admob}
              </li>
              <li>
                <strong className="text-ink font-semibold">
                  Google Play Billing
                </strong>{" "}
                – {p.s3Billing}
              </li>
            </ul>
            <p className="mt-2">
              {p.s3Footer}{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brandBlueLight font-medium hover:underline"
              >
                {p.s3Link}
              </a>
              .
            </p>
          </Section>

          <Section title={p.s4Title}>
            <p>{p.s4Desc}</p>
          </Section>

          <Section title={p.s5Title}>
            <p>{p.s5Desc}</p>
          </Section>

          <Section title={p.s6Title}>
            <p>{p.s6Desc}</p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <Link
                to="/delete-account"
                className="inline-block bg-canvas hover:bg-surfaceElevated border border-borderSlate text-ink text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors"
              >
                {p.deleteOlyvoo}
              </Link>
            </div>
          </Section>

          <Section title={p.s7Title}>
            <p>{p.s7Desc}</p>
          </Section>

          <Section title={p.s8Title}>
            <p>{p.s8Desc}</p>
            <p className="mt-1.5">
              <strong className="text-ink font-semibold">{p.emailLabel}</strong>{" "}
              <a
                href="mailto:support@olyvoo.com"
                className="text-brandBlueLight font-medium hover:underline"
              >
                support@olyvoo.com
              </a>
            </p>
            <p className="mt-1">
              <strong className="text-ink font-semibold">{p.devLabel}</strong>{" "}
              Emmedya
            </p>
          </Section>
        </div>

        <p className="text-center text-inkSubtle text-xs mt-6">
          © {new Date().getFullYear()} Olyvoo · {p.copyright}
        </p>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
