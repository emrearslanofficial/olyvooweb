import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import { useLanguage } from "../context/LanguageContext";

const Preview = () => {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const screens = t.preview.screens;
  const active = screens[selectedIndex] || screens[0];

  return (
    <section
      id="preview"
      className="py-16 md:py-24 scroll-mt-16 bg-canvas border-b border-borderSlate/70"
    >
      <div className="max-w-6xl mx-auto px-5">
        <MotionWrapper>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-display font-bold uppercase tracking-widest text-brandBlueLight">
                {t.preview.eyebrow}
              </span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-extrabold text-ink tracking-tight">
                {t.preview.title}
              </h2>
            </div>
            <p className="text-inkMuted text-sm md:text-base max-w-md leading-relaxed">
              {t.preview.subtitle}
            </p>
          </div>
        </MotionWrapper>

        {/* Spotlight Active Screen */}
        <div className="rounded-3xl bg-surface border border-borderSlate p-6 sm:p-8 lg:p-10 shadow-card mb-6">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex justify-center min-w-0">
              <div className="w-full max-w-[290px] rounded-3xl overflow-hidden border border-brandBlue/30 bg-canvas shadow-cardHover">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.src}
                    src={active.src}
                    alt={active.title}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-auto block"
                  />
                </AnimatePresence>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="inline-block font-mono text-xs font-bold text-brandBlueLight bg-brandBlue/15 border border-brandBlue/30 px-2.5 py-1 rounded-lg mb-4">
                    {active.id} / 06
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-inkMuted text-sm sm:text-base leading-relaxed max-w-xl">
                    {active.desc}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {active.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2.5 text-sm font-semibold text-ink"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-emerald shrink-0"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              {/* Compact Tab Selector */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {screens.map((sc, idx) => {
                  const isActive = idx === selectedIndex;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className={`text-left px-3.5 py-3 rounded-xl border transition-all ${
                        isActive
                          ? "bg-brandBlue/15 border-brandBlue text-ink shadow-subtle"
                          : "bg-canvasAlt border-borderSlate text-inkMuted hover:text-ink hover:border-slate-600"
                      }`}
                    >
                      <div className="text-[10px] font-mono font-bold text-brandBlueLight">
                        {sc.id}
                      </div>
                      <div className="text-xs sm:text-sm font-display font-bold mt-0.5 truncate">
                        {sc.shortTitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Preview;
