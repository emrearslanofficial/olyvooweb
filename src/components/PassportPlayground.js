import React, { useState, useMemo } from "react";
import { Download, RotateCcw, Check, Globe2, Award } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import CountryFlag from "./CountryFlag";
import { useLanguage } from "../context/LanguageContext";

const COUNTRIES = [
  { code: "TR", flag: "🇹🇷", name: "Türkiye", continent: "EU/AS", miles: 0 },
  { code: "IT", flag: "🇮🇹", name: "Italy", continent: "EU", miles: 1380 },
  { code: "JP", flag: "🇯🇵", name: "Japan", continent: "AS", miles: 8960 },
  { code: "FR", flag: "🇫🇷", name: "France", continent: "EU", miles: 2250 },
  { code: "DE", flag: "🇩🇪", name: "Germany", continent: "EU", miles: 1730 },
  { code: "US", flag: "🇺🇸", name: "USA", continent: "NA", miles: 8060 },
  { code: "KR", flag: "🇰🇷", name: "South Korea", continent: "AS", miles: 7940 },
  { code: "ES", flag: "🇪🇸", name: "Spain", continent: "EU", miles: 2740 },
  { code: "BR", flag: "🇧🇷", name: "Brazil", continent: "SA", miles: 10560 },
  { code: "GB", flag: "🇬🇧", name: "UK", continent: "EU", miles: 2500 },
  { code: "SA", flag: "🇸🇦", name: "Saudi Arabia", continent: "AS", miles: 2150 },
  { code: "CN", flag: "🇨🇳", name: "China", continent: "AS", miles: 6820 },
];

const DEFAULT_SELECTED = ["TR", "IT", "JP", "FR", "US", "BR"];

const drawRoundRect = (ctx, x, y, w, h, r) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
};

const PassportPlayground = () => {
  const { t } = useLanguage();
  const p = t.passport;

  const [handle, setHandle] = useState("traveler");
  const [selected, setSelected] = useState(DEFAULT_SELECTED);
  const [downloaded, setDownloaded] = useState(false);

  const toggleCountry = (code) => {
    setSelected((prev) =>
      prev.includes(code)
        ? prev.length > 1
          ? prev.filter((c) => c !== code)
          : prev
        : [...prev, code]
    );
  };

  const stats = useMemo(() => {
    const active = COUNTRIES.filter((c) => selected.includes(c.code));
    const totalMiles = active.reduce((sum, c) => sum + c.miles, 0) + 420;
    const continentSet = new Set();
    active.forEach((c) => {
      if (c.continent === "EU/AS") {
        continentSet.add("EU");
        continentSet.add("AS");
      } else {
        continentSet.add(c.continent);
      }
    });
    return {
      count: active.length,
      miles: totalMiles,
      continents: continentSet.size,
      active,
    };
  }, [selected]);

  const cleanHandle = (handle.trim().replace(/[^a-zA-Z0-9._-]/g, "") || "traveler").slice(0, 22);

  const exportPNG = () => {
    const width = 1080;
    const height = 680;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background
    ctx.fillStyle = "#090A0D";
    ctx.fillRect(0, 0, width, height);

    // Glows
    const g1 = ctx.createRadialGradient(160, 80, 10, 160, 80, 460);
    g1.addColorStop(0, "rgba(0, 71, 255, 0.38)");
    g1.addColorStop(1, "rgba(9, 10, 13, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, width, height);

    const g2 = ctx.createRadialGradient(930, 560, 10, 930, 560, 420);
    g2.addColorStop(0, "rgba(229, 180, 74, 0.25)");
    g2.addColorStop(1, "rgba(9, 10, 13, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, width, height);

    // Card frame
    drawRoundRect(ctx, 48, 48, width - 96, height - 96, 36);
    ctx.fillStyle = "#12141A";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(229, 180, 74, 0.45)";
    ctx.stroke();

    // Header
    ctx.fillStyle = "#E5B44A";
    ctx.font = "bold 20px 'Plus Jakarta Sans', Inter, sans-serif";
    ctx.fillText("OLYVOO  ·  DIGITAL CULTURAL PASSPORT", 96, 120);

    ctx.fillStyle = "#60A5FA";
    ctx.font = "bold 18px monospace";
    ctx.textAlign = "right";
    ctx.fillText(`@${cleanHandle.toUpperCase()}`, width - 96, 120);
    ctx.textAlign = "left";

    // Title
    ctx.fillStyle = "#F3F5F8";
    ctx.font = "800 50px 'Plus Jakarta Sans', Inter, sans-serif";
    ctx.fillText(`@${cleanHandle}`, 96, 200);

    ctx.fillStyle = "#8E95A4";
    ctx.font = "600 22px Inter, sans-serif";
    ctx.fillText(`${stats.count} / 195 Countries  ·  ${stats.continents} Continents  ·  ${stats.miles.toLocaleString()} km`, 96, 242);

    // Divider
    ctx.strokeStyle = "#262B36";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(96, 280);
    ctx.lineTo(width - 96, 280);
    ctx.stroke();

    // Stamp chips
    let x = 96;
    let y = 316;
    const chipW = 140;
    const chipH = 66;
    const gap = 16;
    stats.active.forEach((c) => {
      if (x + chipW > width - 90) {
        x = 96;
        y += chipH + gap;
      }
      drawRoundRect(ctx, x, y, chipW, chipH, 16);
      ctx.fillStyle = "#1C2029";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(229, 180, 74, 0.45)";
      ctx.stroke();

      ctx.fillStyle = "#F3F5F8";
      ctx.font = "bold 24px Inter, sans-serif";
      ctx.fillText(`${c.code}`, x + 22, y + 32);

      ctx.fillStyle = "#8E95A4";
      ctx.font = "600 14px Inter, sans-serif";
      ctx.fillText(c.continent, x + 22, y + 52);

      ctx.fillStyle = "#E5B44A";
      ctx.font = "bold 18px monospace";
      ctx.fillText("★", x + chipW - 34, y + 38);

      x += chipW + gap;
    });

    // Progress bar at bottom
    const barY = height - 150;
    const barW = width - 192;
    drawRoundRect(ctx, 96, barY, barW, 14, 7);
    ctx.fillStyle = "#1C2029";
    ctx.fill();

    const pct = Math.max(0.08, stats.count / COUNTRIES.length);
    const barGrad = ctx.createLinearGradient(96, barY, 96 + barW * pct, barY);
    barGrad.addColorStop(0, "#2E6BFF");
    barGrad.addColorStop(0.6, "#60A5FA");
    barGrad.addColorStop(1, "#E5B44A");
    drawRoundRect(ctx, 96, barY, barW * pct, 14, 7);
    ctx.fillStyle = barGrad;
    ctx.fill();

    // Footer signature
    ctx.fillStyle = "#646C7C";
    ctx.font = "600 18px Inter, sans-serif";
    ctx.fillText("olyvoo.com  ·  Connect Across Borders", 96, height - 92);

    ctx.fillStyle = "#10B981";
    ctx.font = "bold 18px monospace";
    ctx.textAlign = "right";
    ctx.fillText("VERIFIED STAMP CARD", width - 96, height - 92);

    const link = document.createElement("a");
    link.download = `olyvoo-passport-${cleanHandle}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2400);
  };

  return (
    <section
      id="passport"
      className="py-16 md:py-24 scroll-mt-16 bg-canvas border-b border-borderSlate/70 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5">
        <MotionWrapper>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-display font-bold uppercase tracking-widest text-gold">
                {p.eyebrow}
              </span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-extrabold text-ink tracking-tight">
                {p.title}
              </h2>
            </div>
            <p className="text-inkMuted text-sm md:text-base max-w-md leading-relaxed">
              {p.subtitle}
            </p>
          </div>
        </MotionWrapper>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Controls Column */}
          <MotionWrapper className="lg:col-span-5 flex flex-col">
            <div className="h-full rounded-3xl bg-surface border border-borderSlate p-6 shadow-card flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="passport-handle"
                    className="block text-xs font-display font-bold uppercase tracking-wider text-inkSubtle mb-2"
                  >
                    {p.handleLabel}
                  </label>
                  <div className="relative">
                    <span className="absolute top-1/2 -translate-y-1/2 left-3.5 text-brandBlueLight font-bold text-sm" dir="ltr">
                      @
                    </span>
                    <input
                      id="passport-handle"
                      type="text"
                      maxLength={22}
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      placeholder={p.handlePlaceholder}
                      dir="ltr"
                      className="w-full bg-canvas border border-borderSlate focus:border-brandBlue rounded-xl pl-8 pr-4 py-2.5 text-sm font-semibold text-ink outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-display font-bold uppercase tracking-wider text-inkSubtle">
                      {p.pickCountriesLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelected(DEFAULT_SELECTED)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-inkMuted hover:text-ink transition-colors"
                    >
                      <RotateCcw size={12} />
                      <span>{p.resetBtn}</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {COUNTRIES.map((c) => {
                      const active = selected.includes(c.code);
                      return (
                        <button
                          key={c.code}
                          type="button"
                          onClick={() => toggleCountry(c.code)}
                          className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border text-xs font-display font-bold transition-all ${
                            active
                              ? "bg-gold/15 border-gold/55 text-gold shadow-subtle"
                              : "bg-canvas border-borderSlate text-inkMuted hover:text-ink hover:border-slate-600"
                          }`}
                        >
                          <CountryFlag code={c.code} className="w-[18px] h-[12px]" />
                          <span>{c.code}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={exportPNG}
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-glowBlue ${
                  downloaded
                    ? "bg-emerald text-canvas"
                    : "bg-brandBlue hover:bg-brandBlueHover text-white"
                }`}
              >
                {downloaded ? (
                  <>
                    <Check size={16} />
                    <span>{p.downloadedBtn}</span>
                  </>
                ) : (
                  <>
                    <Download size={16} />
                    <span>{p.downloadBtn}</span>
                  </>
                )}
              </button>
            </div>
          </MotionWrapper>

          {/* Live Passport Card Preview */}
          <MotionWrapper delay={0.08} className="lg:col-span-7 flex">
            <div className="w-full rounded-3xl bg-surface border border-gold/40 p-6 sm:p-8 shadow-cardHover relative overflow-hidden flex flex-col justify-between">
              <div
                className="mask-world-map absolute -bottom-10 -right-10 w-[440px] h-[280px] bg-brandBlue/15 pointer-events-none"
                style={{
                  WebkitMaskImage: "url('/assets/world-map.png')",
                  maskImage: "url('/assets/world-map.png')",
                }}
              />
              <div
                className="absolute -top-20 -left-20 w-72 h-72 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0,71,255,0.24) 0%, transparent 70%)",
                }}
              />
              <div
                className="absolute -bottom-20 right-0 w-72 h-72 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(229,180,74,0.16) 0%, transparent 70%)",
                }}
              />

              {/* Card Header */}
              <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-borderSlate/80">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-display font-extrabold tracking-widest text-gold uppercase">
                    <Award size={14} />
                    <span>{p.cardSubtitle}</span>
                  </div>
                  <div className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight" dir="ltr">
                    @{cleanHandle}
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-canvas/80 border border-borderSlate rounded-xl px-3 py-2">
                  <Globe2 size={15} className="text-brandBlueLight" />
                  <span className="text-xs font-mono font-bold text-ink" dir="ltr">
                    {stats.count} {p.countriesCount}
                  </span>
                </div>
              </div>

              {/* Stamps Grid */}
              <div className="relative z-10 py-6">
                <div className="flex flex-wrap gap-2.5 min-h-[104px]">
                  {stats.active.map((c) => (
                    <div
                      key={c.code}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-surfaceElevated/95 border border-gold/40 shadow-subtle"
                    >
                      <CountryFlag code={c.code} className="w-6 h-4" />
                      <div className="leading-tight" dir="ltr">
                        <div className="text-xs font-display font-extrabold text-ink">
                          {c.code}
                        </div>
                        <div className="text-[9px] font-mono text-inkSubtle">
                          {c.continent}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Metrics & Progress */}
              <div className="relative z-10 pt-5 border-t border-borderSlate/80 space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-[10px] font-display font-bold uppercase tracking-wider text-inkSubtle">
                      {p.selectedLabel}
                    </div>
                    <div className="text-xl font-display font-extrabold text-gold mt-0.5">
                      {stats.count}
                    </div>
                  </div>
                  <div className="border-l border-borderSlate pl-4">
                    <div className="text-[10px] font-display font-bold uppercase tracking-wider text-inkSubtle">
                      {p.continentsLabel}
                    </div>
                    <div className="text-xl font-display font-extrabold text-brandBlueLight mt-0.5">
                      {stats.continents}
                    </div>
                  </div>
                  <div className="border-l border-borderSlate pl-4">
                    <div className="text-[10px] font-display font-bold uppercase tracking-wider text-inkSubtle">
                      {p.milesLabel}
                    </div>
                    <div className="text-xl font-display font-extrabold text-emerald mt-0.5" dir="ltr">
                      {stats.miles.toLocaleString()} km
                    </div>
                  </div>
                </div>

                <div className="w-full h-2.5 rounded-full bg-canvas overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min(100, Math.max(10, Math.round((stats.count / COUNTRIES.length) * 100)))}%`,
                      background:
                        "linear-gradient(90deg, #2E6BFF 0%, #60A5FA 55%, #E5B44A 100%)",
                    }}
                  />
                </div>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
};

export default PassportPlayground;
