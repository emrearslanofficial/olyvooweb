import React from "react";
import { Helmet } from "react-helmet";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Globe2, Award, Sparkles, ExternalLink } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const ShareProfileLanding = ({ onOpenDownload }) => {
  const { handle } = useParams();
  const { t } = useLanguage();
  const inv = t.invite;

  const safeHandle = (handle || "traveler").replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 28) || "traveler";

  return (
    <section className="min-h-screen bg-canvas text-ink px-5 py-12 flex flex-col justify-center">
      <Helmet>
        <title>@{safeHandle} · Olyvoo</title>
        <meta
          name="description"
          content={`Connect with @${safeHandle} on Olyvoo — live flight radar, instant AI translation, and digital travel passport across 180+ countries.`}
        />
      </Helmet>

      <div className="max-w-lg mx-auto w-full">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-inkMuted hover:text-ink text-xs font-semibold px-3 py-1.5 rounded-xl bg-surface border border-borderSlate transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          <span>{t.download.backHome}</span>
        </Link>

        <div className="rounded-3xl bg-surface border border-gold/40 p-7 sm:p-9 shadow-cardHover relative overflow-hidden text-center">
          <div
            className="mask-world-map absolute inset-0 bg-brandBlue/12 pointer-events-none"
            style={{
              WebkitMaskImage: "url('/assets/world-map.png')",
              maskImage: "url('/assets/world-map.png')",
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            <img
              src="/assets/logo.png"
              alt="Olyvoo"
              className="w-16 h-16 rounded-2xl object-cover shadow-glowBlue/40 mb-4"
            />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/35 text-gold text-[11px] font-display font-bold uppercase tracking-wider">
              <Award size={12} />
              {inv.badge}
            </span>

            <h1 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-ink" dir="ltr">
              @{safeHandle}
            </h1>
            <p className="mt-1 text-xs font-semibold text-emerald">{inv.verifiedLabel}</p>
            <p className="mt-4 text-sm text-inkMuted leading-relaxed">
              <strong className="text-ink">@{safeHandle}</strong> {inv.titlePrefix}{" "}
              {inv.desc}
            </p>

            <div className="mt-6 w-full flex flex-col gap-2.5">
              <button
                type="button"
                onClick={onOpenDownload}
                className="w-full inline-flex items-center justify-center gap-2 bg-brandBlue hover:bg-brandBlueHover text-white font-bold text-sm px-5 py-3 rounded-xl transition-colors shadow-glowBlue"
              >
                <Sparkles size={16} />
                <span>{inv.getApp}</span>
              </button>
              <Link
                to="/#passport"
                className="w-full inline-flex items-center justify-center gap-2 bg-surfaceElevated hover:bg-canvas border border-borderSlate text-ink font-semibold text-xs px-5 py-3 rounded-xl transition-colors"
              >
                <Globe2 size={14} className="text-gold" />
                <span>{inv.viewPassport}</span>
              </Link>
              <Link
                to="/go"
                className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-inkSubtle hover:text-ink mt-1 transition-colors"
              >
                <span>olyvoo.com/go</span>
                <ExternalLink size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShareProfileLanding;
