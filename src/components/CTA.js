import React from "react";
import { ArrowRight } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import { useLanguage } from "../context/LanguageContext";

const CTA = ({ onOpenDownload }) => {
  const { t } = useLanguage();

  return (
    <section id="download" className="py-16 md:py-24 scroll-mt-16 bg-canvasAlt">
      <MotionWrapper>
        <div className="max-w-6xl mx-auto px-5">
          <div className="rounded-3xl bg-surface border border-brandBlue/40 px-7 py-10 md:px-12 md:py-14 shadow-cardHover relative overflow-hidden">
            <div
              className="mask-world-map absolute inset-y-0 right-0 w-[560px] bg-brandBlue/15 pointer-events-none"
              style={{
                WebkitMaskImage: "url('/assets/world-map.png')",
                maskImage: "url('/assets/world-map.png')",
              }}
            />
            <div
              className="absolute -top-28 -left-24 w-96 h-96 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,71,255,0.28) 0%, transparent 70%)",
              }}
            />
            <div
              className="absolute -bottom-24 right-10 w-80 h-80 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(229,180,74,0.16) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <span className="inline-block text-xs font-display font-bold uppercase tracking-widest text-gold mb-2">
                  {t.cta.eyebrow}
                </span>
                <h3 className="font-display text-3xl md:text-4xl font-extrabold text-ink tracking-tight leading-tight">
                  {t.cta.title}
                </h3>
                <p className="mt-3 text-inkMuted text-sm md:text-base leading-relaxed">
                  {t.cta.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="hover:-translate-y-0.5 transition-transform duration-200 rounded-xl overflow-hidden shadow-card focus:outline-none focus:ring-2 focus:ring-brandBlue"
                  aria-label="Download on the App Store"
                >
                  <img
                    src="/appstore-badge.svg"
                    alt="Download on the App Store"
                    className="h-12"
                  />
                </button>
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="hover:-translate-y-0.5 transition-transform duration-200 rounded-xl overflow-hidden shadow-card focus:outline-none focus:ring-2 focus:ring-brandBlue"
                  aria-label="Get it on Google Play"
                >
                  <img
                    src="/playstore-badge.svg"
                    alt="Get it on Google Play"
                    className="h-12"
                  />
                </button>
                <a
                  href="#preview"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm text-ink bg-canvas/70 border border-borderSlate hover:bg-canvas hover:border-slate-600 transition-colors"
                >
                  <span>{t.cta.secondaryBtn}</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </MotionWrapper>
    </section>
  );
};

export default CTA;
