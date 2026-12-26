import React, { useState } from "react";
import { Sparkles, Globe2, Award, Heart, CheckCircle2 } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import { useLanguage } from "../context/LanguageContext";

const Features = () => {
  const { t } = useLanguage();
  const [activeIdiom, setActiveIdiom] = useState(0);
  const f = t.features;
  const idiom = f.nuanceCard.idioms[activeIdiom] || f.nuanceCard.idioms[0];

  return (
    <section
      id="features"
      className="py-16 md:py-24 scroll-mt-16 border-b border-borderSlate/70 bg-canvasAlt relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5">
        {/* Section Header */}
        <MotionWrapper>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-display font-bold uppercase tracking-widest text-brandBlueLight">
                {f.eyebrow}
              </span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-extrabold text-ink tracking-tight max-w-2xl">
                {f.title}
              </h2>
            </div>
            <p className="text-inkMuted text-sm md:text-base max-w-md leading-relaxed">
              {f.subtitle}
            </p>
          </div>
        </MotionWrapper>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Card 1 (Hero 7 cols): Interactive AI Cultural Nuance Playground */}
          <MotionWrapper className="lg:col-span-7">
            <div className="h-full rounded-3xl bg-surface border border-brandBlue/35 p-6 sm:p-8 shadow-card relative overflow-hidden flex flex-col justify-between">
              <div
                className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(46,107,255,0.20) 0%, transparent 70%)",
                }}
              />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-display font-bold uppercase tracking-wider text-brandBlueLight bg-brandBlue/15 border border-brandBlue/30 px-3 py-1 rounded-full mb-4">
                  <Sparkles size={13} />
                  <span>{f.nuanceCard.eyebrow}</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold text-ink">
                  {f.nuanceCard.title}
                </h3>
                <p className="mt-2 text-sm text-inkMuted max-w-xl leading-relaxed">
                  {f.nuanceCard.desc}
                </p>

                {/* Clickable Idiom Tabs */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {f.nuanceCard.idioms.map((item, idx) => (
                    <button
                      key={item.lang}
                      type="button"
                      onClick={() => setActiveIdiom(idx)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-display font-bold transition-all border ${
                        activeIdiom === idx
                          ? "bg-brandBlue text-white border-brandBlue shadow-glowBlue"
                          : "bg-surfaceElevated text-inkMuted border-borderSlate hover:text-ink hover:border-brandBlue/40"
                      }`}
                    >
                      {item.country} · {item.lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Nuance Preview Card */}
              <div className="relative z-10 mt-6 rounded-2xl bg-canvas border border-borderSlate p-5 grid sm:grid-cols-2 gap-5">
                <div>
                  <div className="text-[10px] font-display font-bold uppercase tracking-wider text-inkSubtle">
                    {f.nuanceCard.originalLabel}
                  </div>
                  <div className="text-lg font-display font-bold text-ink mt-1">
                    {idiom.phrase}
                  </div>
                  <div className="mt-3 text-[10px] font-display font-bold uppercase tracking-wider text-inkSubtle">
                    {f.nuanceCard.literalLabel}
                  </div>
                  <div className="text-sm font-medium text-inkMuted mt-0.5">
                    {idiom.literal}
                  </div>
                </div>
                <div className="sm:border-l sm:border-borderSlate sm:pl-5 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] font-display font-bold uppercase tracking-wider text-gold">
                      {f.nuanceCard.meaningLabel}
                    </div>
                    <div className="text-xl font-display font-extrabold text-gradient-brand mt-1">
                      {idiom.translated}
                    </div>
                  </div>
                  <p className="text-xs text-inkMuted leading-relaxed mt-3">
                    {idiom.note}
                  </p>
                </div>
              </div>
            </div>
          </MotionWrapper>

          {/* Card 2 (5 cols): Live Flight Radar */}
          <MotionWrapper delay={0.06} className="lg:col-span-5">
            <div className="h-full rounded-3xl bg-surface border border-borderSlate hover:border-brandBlue/40 transition-colors p-6 sm:p-7 shadow-card relative overflow-hidden flex flex-col justify-between">
              <div
                className="mask-world-map absolute -bottom-8 -right-8 w-80 h-52 bg-brandBlue/20 pointer-events-none"
                style={{
                  WebkitMaskImage: "url('/assets/world-map.png')",
                  maskImage: "url('/assets/world-map.png')",
                }}
              />
              <div className="relative z-10">
                <div className="w-11 h-11 rounded-2xl bg-brandBlue/15 border border-brandBlue/30 flex items-center justify-center text-brandBlueLight mb-5">
                  <Globe2 size={21} />
                </div>
                <span className="text-[11px] font-display font-bold uppercase tracking-wider text-emerald">
                  {f.radarCard.eyebrow}
                </span>
                <h3 className="mt-1 font-display text-xl font-extrabold text-ink">
                  {f.radarCard.title}
                </h3>
                <p className="mt-2 text-sm text-inkMuted leading-relaxed">
                  {f.radarCard.desc}
                </p>
              </div>

              <div className="relative z-10 mt-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {f.radarCard.codes.map((code, i) => (
                    <span
                      key={code}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-display font-extrabold border ${
                        i === 0
                          ? "bg-gold/15 border-gold/45 text-gold"
                          : "bg-surfaceElevated border-borderSlate text-ink"
                      }`}
                    >
                      {code}
                    </span>
                  ))}
                </div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald">
                  <span className="w-2 h-2 rounded-full bg-emerald shadow-[0_0_8px_#10B981]" />
                  <span>{f.radarCard.stat}</span>
                </div>
              </div>
            </div>
          </MotionWrapper>

          {/* Card 3 (4 cols): Digital Travel Passport */}
          <MotionWrapper delay={0.1} className="lg:col-span-4">
            <div className="h-full rounded-3xl bg-surface border border-gold/30 hover:border-gold/55 transition-colors p-6 shadow-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-gold/15 border border-gold/35 flex items-center justify-center text-gold">
                    <Award size={21} />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald/15 border border-emerald/35 text-emerald text-[11px] font-display font-bold">
                    {f.passportCard.milesBadge}
                  </span>
                </div>
                <span className="text-[11px] font-display font-bold uppercase tracking-wider text-gold">
                  {f.passportCard.eyebrow}
                </span>
                <h3 className="mt-1 font-display text-xl font-extrabold text-ink">
                  {f.passportCard.title}
                </h3>
                <p className="mt-2 text-sm text-inkMuted leading-relaxed">
                  {f.passportCard.desc}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-borderSlate">
                <div className="flex justify-between text-xs font-semibold text-inkMuted mb-2">
                  <span>{f.passportCard.progressLabel}</span>
                  <span className="text-gold">{f.passportCard.continentsLabel}</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surfaceElevated overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: "64%",
                      background:
                        "linear-gradient(90deg, #2E6BFF 0%, #60A5FA 55%, #E5B44A 100%)",
                    }}
                  />
                </div>
              </div>
            </div>
          </MotionWrapper>

          {/* Card 4 (4 cols): Global Explore Feed */}
          <MotionWrapper delay={0.14} className="lg:col-span-4">
            <div className="h-full rounded-3xl bg-surface border border-borderSlate hover:border-coral/40 transition-colors p-6 shadow-card flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-coral/15 border border-coral/35 flex items-center justify-center text-coral mb-5">
                  <Heart size={20} />
                </div>
                <span className="text-[11px] font-display font-bold uppercase tracking-wider text-coral">
                  {f.exploreCard.eyebrow}
                </span>
                <h3 className="mt-1 font-display text-xl font-extrabold text-ink">
                  {f.exploreCard.title}
                </h3>
                <p className="mt-2 text-sm text-inkMuted leading-relaxed">
                  {f.exploreCard.desc}
                </p>
              </div>
              <div className="mt-6">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {f.exploreCard.moods.map((m, i) => (
                    <span
                      key={m}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-display font-bold border ${
                        i === 0
                          ? "bg-brandBlue border-brandBlue text-white"
                          : "bg-surfaceElevated border-borderSlate text-inkMuted"
                      }`}
                    >
                      {m}
                    </span>
                  ))}
                </div>
                <div className="rounded-xl bg-canvas border border-borderSlate p-3">
                  <p className="text-xs text-ink font-medium">
                    {f.exploreCard.caption}
                  </p>
                  <div className="flex items-center gap-1.5 mt-2 text-[11px] font-bold text-coral">
                    <Heart size={12} fill="#FF4D6D" />
                    <span>{f.exploreCard.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          </MotionWrapper>

          {/* Card 5 (4 cols): Leaderboard, Wheel & VIP */}
          <MotionWrapper delay={0.18} className="lg:col-span-4">
            <div className="h-full rounded-3xl bg-surface border border-borderSlate hover:border-gold/45 transition-colors p-6 shadow-card flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <img
                    src="/assets/crown.png"
                    alt="VIP Crown"
                    className="w-10 h-10 object-contain"
                  />
                  <img
                    src="/assets/vip_diamond.png"
                    alt="VIP Diamond"
                    className="w-9 h-9 object-contain"
                  />
                  <img
                    src="/assets/premium_rocket.png"
                    alt="Premium Rocket"
                    className="w-9 h-9 object-contain"
                  />
                </div>
                <span className="text-[11px] font-display font-bold uppercase tracking-wider text-gold">
                  {f.rewardsCard.eyebrow}
                </span>
                <h3 className="mt-1 font-display text-xl font-extrabold text-ink">
                  {f.rewardsCard.title}
                </h3>
                <p className="mt-2 text-sm text-inkMuted leading-relaxed">
                  {f.rewardsCard.desc}
                </p>
              </div>
              <ul className="mt-6 space-y-2 pt-4 border-t border-borderSlate">
                {f.rewardsCard.perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-center gap-2 text-xs font-semibold text-ink"
                  >
                    <CheckCircle2 size={14} className="text-emerald shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
};

export default Features;
