import React from "react";
import { ArrowUpRight, Megaphone, Wrench, Sparkles } from "lucide-react";
import { STORE_CONFIG } from "../config/storeConfig";
import { useLanguage } from "../context/LanguageContext";

const AnnouncementBanner = () => {
  const { lang } = useLanguage();
  const a = STORE_CONFIG.ANNOUNCEMENT;
  if (!a || !a.enabled) return null;

  const isTr = lang === "tr";
  const text = (isTr ? a.textTr : a.textEn) || a.textTr || a.textEn;
  if (!text) return null;

  const ctaLabel = (isTr ? a.ctaLabelTr : a.ctaLabelEn) || a.ctaLabelTr || a.ctaLabelEn;
  const href = a.ctaHref || "";

  const isMaintenance = a.type === "maintenance";
  const isPromo = a.type === "promo";

  const toneClass = isMaintenance
    ? "bg-amber-500/15 border-amber-500/35 text-amber-200"
    : isPromo
    ? "bg-gold/15 border-gold/40 text-gold"
    : "bg-brandBlue/15 border-brandBlue/40 text-brandBlueLight";

  const Icon = isMaintenance ? Wrench : isPromo ? Sparkles : Megaphone;

  return (
    <div className={`w-full border-b px-4 py-2 text-xs font-semibold relative z-[60] ${toneClass}`}>
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
        <span className="inline-flex items-center gap-1.5">
          <Icon size={13} className="shrink-0" />
          <span>{text}</span>
        </span>
        {ctaLabel && href && (
          <a
            href={href}
            className="inline-flex items-center gap-1 underline underline-offset-4 hover:opacity-80 font-bold"
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight size={12} />
          </a>
        )}
      </div>
    </div>
  );
};

export default AnnouncementBanner;
