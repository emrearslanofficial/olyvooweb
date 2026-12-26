import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MotionWrapper from "./MotionWrapper";
import { useLanguage } from "../context/LanguageContext";

const FAQSection = () => {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState(0);
  const f = t.faq;

  return (
    <section
      id="faq"
      className="py-16 md:py-24 scroll-mt-16 bg-canvasAlt border-b border-borderSlate/70"
    >
      <div className="max-w-4xl mx-auto px-5">
        <MotionWrapper>
          <div className="text-center mb-10">
            <span className="text-xs font-display font-bold uppercase tracking-widest text-brandBlueLight">
              {f.eyebrow}
            </span>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-extrabold text-ink tracking-tight">
              {f.title}
            </h2>
            <p className="mt-3 text-inkMuted text-sm md:text-base max-w-xl mx-auto leading-relaxed">
              {f.subtitle}
            </p>
          </div>
        </MotionWrapper>

        <div className="space-y-3">
          {f.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <MotionWrapper key={item.q} delay={idx * 0.04}>
                <div
                  className={`rounded-2xl border transition-colors overflow-hidden ${
                    isOpen
                      ? "bg-surface border-brandBlue/45 shadow-card"
                      : "bg-surface/70 border-borderSlate hover:border-slate-600"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-start"
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-ink">
                      {item.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-brandBlueLight transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 text-sm text-inkMuted leading-relaxed border-t border-borderSlate/60 pt-3.5">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </MotionWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
