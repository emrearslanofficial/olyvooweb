import React, { useState } from "react";
import { Plane, Sparkles, ArrowRight, Globe2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CountryFlag from "./CountryFlag";
import MotionWrapper from "./MotionWrapper";
import { useLanguage } from "../context/LanguageContext";

const DESTINATIONS = [
  {
    code: "IT",
    city: "Milan",
    km: "1.670 km",
    name: "Marco R.",
    orig: "In bocca al lupo per la tua settimana!",
    trDst: "Harika bir hafta geçirmeni dilerim, bol şans!",
    enDst: "Wishing you an amazing week, good luck!",
    trNote: "Kelime anlamı 'kurdun ağzına' olsa da İtalya'da sıcak bir iyi şans dileğidir.",
    enNote: "Literally 'into the wolf's mouth' — a warm Italian good luck wish.",
  },
  {
    code: "JP",
    city: "Kyoto",
    km: "8.960 km",
    name: "Haruka T.",
    orig: "今日も頑張ってね！",
    trDst: "Bugün de elinden gelenin en iyisini yap!",
    enDst: "Do your very best today!",
    trNote: "'Ganbatte' kişinin emeğini ve motivasyonunu destekleyen samimi bir ifadedir.",
    enNote: "'Ganbatte' warmly cheers on someone's perseverance and effort.",
  },
  {
    code: "FR",
    city: "Paris",
    km: "2.250 km",
    name: "Camille L.",
    orig: "T'inquiète pas, c'est la vie.",
    trDst: "Merak etme, hayat bu olur böyle şeyler.",
    enDst: "Don't worry, that's just life.",
    trNote: "Fransızcada kontrol dışı durumları zarafetle kabullenmek için kullanılır.",
    enNote: "A classic French phrase for accepting life's twists calmly.",
  },
  {
    code: "BR",
    city: "São Paulo",
    km: "10.560 km",
    name: "Lucas M.",
    orig: "Que saudade de viajar!",
    trDst: "Seyahat etmeyi ne kadar özledim!",
    enDst: "I miss traveling so deeply!",
    trNote: "'Saudade' başka dilde tam karşılığı olmayan tatlı-hüzünlü bir özlem duygusudur.",
    enNote: "'Saudade' describes a tender, bittersweet longing untranslatable in one word.",
  },
  {
    code: "KR",
    city: "Seoul",
    km: "7.940 km",
    name: "Min-ji K.",
    orig: "오늘 하루 파이팅!",
    trDst: "Bugün için tam gaz devam, başarabilirsin!",
    enDst: "Fighting! You've got this today!",
    trNote: "Kore'de 'hwaiting' kelimesi enerji ve destek vermek için söylenir.",
    enNote: "In Korea, 'hwaiting' is a cheerful shout of encouragement.",
  },
  {
    code: "DE",
    city: "Berlin",
    km: "1.730 km",
    name: "Lukas W.",
    orig: "Ich drücke dir die Daumen!",
    trDst: "Senin için şans diliyorum!",
    enDst: "Keeping my fingers crossed for you!",
    trNote: "Almanlar parmak çaprazlamak yerine başparmaklarını sıkarak şans diler.",
    enNote: "Literally 'I press my thumbs for you' — the German good luck gesture.",
  },
  {
    code: "ES",
    city: "Mexico City",
    km: "11.410 km",
    name: "Sofía G.",
    orig: "¡No pasa nada, amigo!",
    trDst: "Hiç sorun değil dostum, boş ver!",
    enDst: "No worries at all, my friend!",
    trNote: "Stresi anında azaltan, samimi ve rahatlatıcı bir ifadedir.",
    enNote: "A warm everyday phrase that instantly eases tension.",
  },
  {
    code: "SA",
    city: "Riyadh",
    km: "2.150 km",
    name: "Tariq A.",
    orig: "أهلاً وسهلاً يا صديقي!",
    trDst: "Hoş geldin dostum, sefalar getirdin!",
    enDst: "Welcome, my friend — make yourself at home!",
    trNote: "Arap kültüründe misafirperverliğin en sıcak karşılamalarından biridir.",
    enNote: "One of the warmest traditional welcomes in Arabic hospitality.",
  },
];

const MatchSimulator = () => {
  const { lang } = useLanguage();
  const isTr = lang === "tr";

  const [selected, setSelected] = useState(DESTINATIONS[0]);
  const [phase, setPhase] = useState("matched"); // matched | flying

  const launch = (dest) => {
    setSelected(dest);
    setPhase("flying");
    setTimeout(() => setPhase("matched"), 950);
  };

  return (
    <section className="py-14 md:py-20 bg-canvas border-b border-borderSlate/70">
      <div className="max-w-6xl mx-auto px-5">
        <MotionWrapper>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-display font-bold uppercase tracking-widest text-emerald">
                {isTr ? "Canlı Simülatör" : "Live Flight Simulator"}
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                {isTr ? "Uygulamayı İndirmeden Dene" : "Try a Flight Match Right Now"}
              </h2>
            </div>
            <p className="text-sm text-inkMuted max-w-md">
              {isTr
                ? "Bir ülke seç, uçuş radarını başlat ve Olyvoo'nun mesajları kültürel nüansıyla nasıl çevirdiğini gör."
                : "Pick a destination, launch the radar, and preview how Olyvoo translates greetings with real cultural nuance."}
            </p>
          </div>
        </MotionWrapper>

        <div className="grid lg:grid-cols-12 gap-5 items-stretch">
          {/* Destination Picker */}
          <div className="lg:col-span-5 rounded-3xl bg-surface border border-borderSlate p-5 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
              {DESTINATIONS.map((dest) => {
                const active = selected.code === dest.code;
                return (
                  <button
                    key={dest.code}
                    type="button"
                    onClick={() => launch(dest)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-start transition-all ${
                      active
                        ? "bg-brandBlue/15 border-brandBlue text-ink shadow-subtle"
                        : "bg-canvas border-borderSlate text-inkMuted hover:text-ink hover:border-slate-600"
                    }`}
                  >
                    <CountryFlag code={dest.code} className="w-5 h-3.5" />
                    <div className="min-w-0 leading-tight">
                      <div className="text-xs font-display font-bold truncate">{dest.city}</div>
                      <div className="text-[10px] font-mono text-inkSubtle">{dest.km}</div>
                    </div>
                  </button>
                );
              })}
            </div>
            <a
              href="#waitlist"
              className="w-full inline-flex items-center justify-center gap-2 bg-brandBlue hover:bg-brandBlueHover text-white font-bold text-xs py-3 rounded-xl transition-colors shadow-glowBlue"
            >
              <span>{isTr ? "Gerçek Eşleşme İçin Erken Kayıt Ol" : "Join Early Access for Real Matches"}</span>
              <ArrowRight size={14} />
            </a>
          </div>

          {/* Flight Match Result */}
          <div className="lg:col-span-7 rounded-3xl bg-surface border border-brandBlue/35 p-6 sm:p-8 relative overflow-hidden flex flex-col justify-center min-h-[260px]">
            <div
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(46,107,255,0.2) 0%, transparent 70%)",
              }}
            />
            <AnimatePresence mode="wait">
              {phase === "flying" ? (
                <motion.div
                  key="flying"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center gap-3 py-10 text-center relative z-10"
                >
                  <div className="w-14 h-14 rounded-2xl bg-brandBlue/20 border border-brandBlue/40 flex items-center justify-center text-brandBlueLight animate-pulse">
                    <Plane size={26} />
                  </div>
                  <div className="font-display font-bold text-ink">
                    {isTr
                      ? `${selected.city} rotasında gezgin aranıyor...`
                      : `Matching traveler in ${selected.city}...`}
                  </div>
                  <div className="text-xs font-mono text-inkSubtle">{selected.km}</div>
                </motion.div>
              ) : (
                <motion.div
                  key={selected.code}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-5 relative z-10 text-start"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-borderSlate">
                    <div className="flex items-center gap-3">
                      <CountryFlag code={selected.code} className="w-8 h-5" />
                      <div>
                        <div className="font-display font-extrabold text-lg text-ink">
                          {selected.name}
                        </div>
                        <div className="text-xs text-inkSubtle flex items-center gap-1.5">
                          <Globe2 size={12} className="text-emerald" />
                          <span>{selected.city} · {selected.km}</span>
                        </div>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald/15 border border-emerald/35 text-emerald text-[11px] font-bold">
                      {isTr ? "Eşleşti" : "Matched"}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-2xl bg-canvas border border-borderSlate p-4">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-inkSubtle mb-1">
                        {isTr ? "Orijinal Mesaj" : "Original Message"}
                      </div>
                      <div className="text-base font-semibold text-ink">{selected.orig}</div>
                    </div>

                    <div className="rounded-2xl bg-brandBlue/12 border border-brandBlue/35 p-4 space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-brandBlueLight">
                        <Sparkles size={12} />
                        <span>{isTr ? "Anlık AI Çevirisi & Kültürel Nüans" : "Instant AI Translation & Nuance"}</span>
                      </div>
                      <div className="text-base font-extrabold text-ink">
                        {isTr ? selected.trDst : selected.enDst}
                      </div>
                      <p className="text-xs text-inkMuted leading-relaxed">
                        {isTr ? selected.trNote : selected.enNote}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MatchSimulator;
