import React from "react";
import { motion } from "framer-motion";
import { Globe2, Sparkles, Award, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const Hero = () => {
  const { lang, t } = useLanguage();

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden border-b border-borderSlate/70 bg-canvas"
    >
      {/* Atmospheric World Map Silhouette & Studio Lighting */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="mask-world-map absolute -top-10 left-1/2 -translate-x-1/2 w-[1120px] h-[560px] bg-brandBlue/20 opacity-60"
          style={{
            WebkitMaskImage: "url('/assets/world-map.png')",
            maskImage: "url('/assets/world-map.png')",
          }}
        />
        <div
          className="absolute -top-40 -left-32 w-[620px] h-[620px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(0,71,255,0.28) 0%, rgba(46,107,255,0.08) 46%, transparent 72%)",
          }}
        />
        <div
          className="absolute top-28 -right-40 w-[520px] h-[520px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(229,180,74,0.14) 0%, transparent 68%)",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-5 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: High-Impact Copy & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-7 min-w-0 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-brandBlue/35 mb-6 shadow-subtle">
              <span className="w-2 h-2 rounded-full bg-emerald shadow-[0_0_8px_#10B981]" />
              <span className="text-[11px] sm:text-xs font-display font-bold tracking-wider text-brandBlueLight uppercase">
                {t.hero.badge}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-ink leading-[1.08]">
              {t.hero.titlePart1}{" "}
              <span className="block text-gradient-brand mt-1">
                {t.hero.titleHighlight}
              </span>
            </h1>

            <p className="mt-5 text-inkMuted text-base sm:text-lg leading-relaxed max-w-xl">
              {t.hero.description}
            </p>

            {/* Store Badges + Explore CTA */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#download"
                className="hover:-translate-y-0.5 transition-transform duration-200 rounded-xl overflow-hidden shadow-card"
              >
                <img
                  src="/appstore-badge.svg"
                  alt="Download on the App Store"
                  className="h-12"
                />
              </a>
              <a
                href="#download"
                className="hover:-translate-y-0.5 transition-transform duration-200 rounded-xl overflow-hidden shadow-card"
              >
                <img
                  src="/playstore-badge.svg"
                  alt="Get it on Google Play"
                  className="h-12"
                />
              </a>
              <a
                href="#preview"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-ink bg-surface hover:bg-surfaceElevated border border-borderSlate transition-colors"
              >
                <span>{t.hero.viewPreview}</span>
                <ArrowRight size={15} className="text-brandBlueLight" />
              </a>
            </div>

            {/* Key Product Metrics */}
            <div className="mt-10 pt-7 border-t border-borderSlate/80 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <div className="flex items-center gap-1.5 text-ink font-display font-extrabold text-xl sm:text-2xl">
                  <Globe2 size={18} className="text-brandBlueLight shrink-0" />
                  <span>{t.hero.stat1Value}</span>
                </div>
                <p className="text-xs text-inkMuted mt-1 leading-snug">
                  {t.hero.stat1Label}
                </p>
              </div>
              <div className="border-l border-borderSlate pl-4">
                <div className="flex items-center gap-1.5 text-ink font-display font-extrabold text-xl sm:text-2xl">
                  <Sparkles size={18} className="text-brandBlueLight shrink-0" />
                  <span>{t.hero.stat2Value}</span>
                </div>
                <p className="text-xs text-inkMuted mt-1 leading-snug">
                  {t.hero.stat2Label}
                </p>
              </div>
              <div className="border-l border-borderSlate pl-4">
                <div className="flex items-center gap-1.5 text-ink font-display font-extrabold text-xl sm:text-2xl">
                  <Award size={18} className="text-gold shrink-0" />
                  <span>{t.hero.stat3Value}</span>
                </div>
                <p className="text-xs text-inkMuted mt-1 leading-snug">
                  {t.hero.stat3Label}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Clean Real Olyvoo Showcase (Zero Double Overlay) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-5 min-w-0 relative flex justify-center"
          >
            <div className="relative w-full max-w-[330px]">
              {/* Soft backlight glow */}
              <div
                className="absolute inset-4 -z-10 rounded-full blur-3xl opacity-55"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(46,107,255,0.48), rgba(229,180,74,0.22))",
                }}
              />

              {/* Crisp showcase poster card (no duplicate overlays covering text) */}
              <div className="rounded-3xl overflow-hidden border border-brandBlue/35 bg-surface shadow-cardHover">
                <img
                  src={`/showcase/${lang}/02.jpg`}
                  alt={t.hero.frameLabel}
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
