import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { ArrowLeft, Download, Copy, Check, Mail } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { STORE_CONFIG } from "../config/storeConfig";

const COLORS = [
  { name: "Canvas Graphite", hex: "#090A0D" },
  { name: "Surface Dark", hex: "#12141A" },
  { name: "Klein Blue", hex: "#2E6BFF" },
  { name: "Champagne Gold", hex: "#E5B44A" },
  { name: "Emerald Live", hex: "#10B981" },
  { name: "Coral Heart", hex: "#FF4D6D" },
];

const ASSETS = [
  { name: "Olyvoo Logo (PNG)", src: "/assets/logo.png" },
  { name: "VIP Crown (PNG)", src: "/assets/crown.png" },
  { name: "VIP Diamond (PNG)", src: "/assets/vip_diamond.png" },
  { name: "Premium Rocket (PNG)", src: "/assets/premium_rocket.png" },
];

const PressKit = () => {
  const { lang } = useLanguage();
  const isTr = lang === "tr";
  const [copiedKey, setCopiedKey] = useState("");

  const copy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 2000);
    } catch {}
  };

  const shortDesc = isTr
    ? "Olyvoo — 180+ ülkeden insanlarla canlı uçuş radarı, anlık AI çeviri ve dijital pasaportla tanış."
    : "Olyvoo — Meet people across 180+ countries with live flight radar, instant AI translation, and digital passport stamps.";

  const longDesc = isTr
    ? "Olyvoo, yabancı dil engeli olmadan dünyanın dört bir yanından insanlarla doğal ve güvenli sohbetler kurmanı sağlayan yeni nesil küresel sosyal keşif uygulamasıdır. Canlı uçuş radarı ile hedef ülkeni seç, anlık çift yönlü yapay zeka çevirisi ve kültürel nüans kartlarıyla deyimlerin gerçek anlamını öğren, tanıştığın her ülkeden altın çerçeveli dijital pasaport damgası topla."
    : "Olyvoo is a next-generation global social discovery app connecting people across 180+ countries with zero language barriers. Launch the live flight radar to match worldwide, chat effortlessly with two-way instant AI translation and cultural nuance cards, and collect gold-framed digital passport stamps from every country you meet.";

  return (
    <section className="min-h-screen bg-canvas text-ink px-5 py-12">
      <Helmet>
        <title>{isTr ? "Basın & Influencer Kiti – Olyvoo" : "Press & Creator Kit – Olyvoo"}</title>
        <meta name="description" content="Official Olyvoo logos, brand colors, app store showcase screenshots, and press descriptions." />
      </Helmet>

      <div className="max-w-5xl mx-auto space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-inkMuted hover:text-ink text-xs font-semibold px-3 py-1.5 rounded-xl bg-surface border border-borderSlate transition-colors"
          >
            <ArrowLeft size={14} />
            <span>{isTr ? "Ana Sayfaya Dön" : "Back to Home"}</span>
          </Link>
          <a
            href={`mailto:${STORE_CONFIG.SUPPORT_EMAIL}?subject=Olyvoo%20Press%20Inquiry`}
            className="inline-flex items-center gap-1.5 bg-brandBlue hover:bg-brandBlueHover text-white text-xs font-bold px-4 py-2 rounded-xl"
          >
            <Mail size={14} />
            <span>{STORE_CONFIG.SUPPORT_EMAIL}</span>
          </a>
        </div>

        <header className="space-y-2">
          <span className="text-xs font-display font-bold uppercase tracking-widest text-gold">
            {isTr ? "Medya & İçerik Üreticileri" : "Media & Creators"}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            {isTr ? "Olyvoo Basın Kiti" : "Olyvoo Press Kit"}
          </h1>
          <p className="text-sm text-inkMuted max-w-2xl">
            {isTr
              ? "Video, inceleme veya sosyal medya paylaşımlarında kullanabileceğin resmi logo, renk kodları, hazır metinler ve gerçek uygulama görselleri."
              : "Official logos, brand palette, copy blocks, and real product screenshots ready for reviews, TikTok/Reels, and press coverage."}
          </p>
        </header>

        {/* Copy Blocks */}
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { key: "short", title: isTr ? "Kısa Tanıtım" : "Short Blurb", text: shortDesc },
            { key: "long", title: isTr ? "Uzun Tanıtım" : "Boilerplate Description", text: longDesc },
          ].map((block) => (
            <div key={block.key} className="rounded-2xl bg-surface border border-borderSlate p-5 flex flex-col justify-between gap-4">
              <div>
                <h2 className="font-display text-sm font-bold text-ink mb-2">{block.title}</h2>
                <p className="text-xs text-inkMuted leading-relaxed">{block.text}</p>
              </div>
              <button
                type="button"
                onClick={() => copy(block.key, block.text)}
                className="inline-flex items-center justify-center gap-1.5 bg-surfaceElevated hover:bg-canvas border border-borderSlate text-xs font-bold py-2 rounded-xl transition-colors"
              >
                {copiedKey === block.key ? <Check size={13} className="text-emerald" /> : <Copy size={13} />}
                <span>{copiedKey === block.key ? (isTr ? "Kopyalandı" : "Copied") : (isTr ? "Metni Kopyala" : "Copy Text")}</span>
              </button>
            </div>
          ))}
        </div>

        {/* Brand Palette */}
        <div className="space-y-3">
          <h2 className="font-display text-xl font-bold">{isTr ? "Marka Renkleri" : "Brand Colors"}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {COLORS.map((c) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => copy(c.hex, c.hex)}
                className="rounded-2xl bg-surface border border-borderSlate hover:border-brandBlue/50 p-3 text-start transition-colors"
              >
                <div className="h-14 rounded-xl border border-white/10 mb-2.5" style={{ backgroundColor: c.hex }} />
                <div className="text-xs font-bold text-ink truncate">{c.name}</div>
                <div className="text-[11px] font-mono text-inkSubtle mt-0.5">
                  {copiedKey === c.hex ? "Copied!" : c.hex}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Logos & Icons */}
        <div className="space-y-3">
          <h2 className="font-display text-xl font-bold">{isTr ? "Logo & İkonlar" : "Logos & Icons"}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {ASSETS.map((a) => (
              <div key={a.src} className="rounded-2xl bg-surface border border-borderSlate p-4 flex flex-col items-center gap-3">
                <div className="h-24 w-full rounded-xl bg-canvas flex items-center justify-center p-3">
                  <img src={a.src} alt={a.name} className="max-h-full max-w-full object-contain" />
                </div>
                <div className="text-xs font-semibold text-ink text-center">{a.name}</div>
                <a
                  href={a.src}
                  download
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-surfaceElevated hover:bg-brandBlue hover:text-white border border-borderSlate text-xs font-bold py-2 rounded-xl transition-colors"
                >
                  <Download size={13} />
                  <span>{isTr ? "İndir" : "Download"}</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Showcase Posters */}
        <div className="space-y-3">
          <h2 className="font-display text-xl font-bold">
            {isTr ? `Uygulama Görselleri (${lang.toUpperCase()})` : `App Showcase Posters (${lang.toUpperCase()})`}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {["01", "02", "03", "04", "05", "06"].map((num) => {
              const src = `/showcase/${lang}/${num}.jpg`;
              return (
                <div key={num} className="rounded-2xl bg-surface border border-borderSlate p-3 flex flex-col gap-3">
                  <img src={src} alt={`Olyvoo screen ${num}`} className="w-full h-auto rounded-xl" />
                  <a
                    href={src}
                    download={`olyvoo-${lang}-${num}.jpg`}
                    className="w-full inline-flex items-center justify-center gap-1.5 bg-surfaceElevated hover:bg-brandBlue hover:text-white border border-borderSlate text-xs font-bold py-2 rounded-xl transition-colors"
                  >
                    <Download size={13} />
                    <span>{num}.jpg</span>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PressKit;
