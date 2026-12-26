import React from "react";
import { Lock, ShieldCheck, FileCheck2, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import MotionWrapper from "./MotionWrapper";
import { useLanguage } from "../context/LanguageContext";

const cardIcons = [Lock, ShieldCheck, FileCheck2];

const SecuritySection = () => {
  const { t } = useLanguage();
  const s = t.security;

  return (
    <section
      id="security"
      className="py-16 md:py-20 scroll-mt-16 bg-canvas border-b border-borderSlate/70"
    >
      <div className="max-w-6xl mx-auto px-5">
        <MotionWrapper>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-display font-bold uppercase tracking-widest text-emerald">
                {s.eyebrow}
              </span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-extrabold text-ink tracking-tight">
                {s.title}
              </h2>
            </div>
            <p className="text-inkMuted text-sm md:text-base max-w-md leading-relaxed">
              {s.subtitle}
            </p>
          </div>
        </MotionWrapper>

        <div className="grid md:grid-cols-3 gap-5">
          {s.cards.map((card, idx) => {
            const Icon = cardIcons[idx] || ShieldCheck;
            return (
              <MotionWrapper key={card.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl bg-surface border border-borderSlate hover:border-emerald/40 transition-colors p-6 shadow-card">
                  <div className="w-10 h-10 rounded-xl bg-emerald/15 border border-emerald/35 flex items-center justify-center text-emerald mb-4">
                    <Icon size={19} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-inkMuted leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </MotionWrapper>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            to="/safety"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald bg-emerald/10 hover:bg-emerald/20 border border-emerald/35 px-4 py-2.5 rounded-xl transition-colors"
          >
            <span>{s.safetyLink}</span>
            <ArrowUpRight size={14} />
          </Link>
          <Link
            to="/privacy-policy"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-ink bg-surface hover:bg-surfaceElevated border border-borderSlate px-4 py-2.5 rounded-xl transition-colors"
          >
            <span>{s.privacyLink}</span>
            <ArrowUpRight size={14} className="text-brandBlueLight" />
          </Link>
          <Link
            to="/terms"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-inkMuted hover:text-ink bg-surface hover:bg-surfaceElevated border border-borderSlate px-4 py-2.5 rounded-xl transition-colors"
          >
            <span>{s.termsLink}</span>
            <ArrowUpRight size={14} className="text-inkSubtle" />
          </Link>
          <Link
            to="/delete-account"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-inkMuted hover:text-ink bg-surface hover:bg-surfaceElevated border border-borderSlate px-4 py-2.5 rounded-xl transition-colors"
          >
            <span>{s.deleteLink}</span>
            <ArrowUpRight size={14} className="text-inkSubtle" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
