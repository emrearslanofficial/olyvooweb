import React, { useEffect, useState } from "react";
import { Award, Sparkles, Users } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import { WaitlistForm } from "./DownloadModal";
import { STORE_CONFIG } from "../config/storeConfig";
import { useLanguage } from "../context/LanguageContext";

const EarlyAccessSection = () => {
  const { lang } = useLanguage();
  const isTr = lang === "tr";
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (!STORE_CONFIG.WAITLIST_API_BASE) return;
    fetch(`${STORE_CONFIG.WAITLIST_API_BASE}/public/waitlist/stats`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (j && typeof j.totalWaitlist === "number") setTotal(j.totalWaitlist);
      })
      .catch(() => {});
  }, []);

  return (
    <section
      id="waitlist"
      className="py-14 md:py-20 scroll-mt-16 bg-canvas border-b border-borderSlate/70"
    >
      <MotionWrapper>
        <div className="max-w-5xl mx-auto px-5">
          <div className="rounded-3xl bg-surface border border-gold/40 p-7 sm:p-10 shadow-cardHover relative overflow-hidden">
            <div
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(229,180,74,0.18) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3 text-start">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold text-[11px] font-display font-bold uppercase tracking-wider">
                  <Award size={13} />
                  <span>{isTr ? "Erken Kayıt · Kurucu Programı" : "Early Access · Founder Program"}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                  {isTr
                    ? "Lansmandan Önce Yerini Al, +500 Coin Kazan"
                    : "Claim Your Spot Early & Get +500 Bonus Coins"}
                </h2>
                <p className="text-sm text-inkMuted leading-relaxed">
                  {isTr
                    ? "İlk kayıt olan Kurucu Gezginler özel profil rozeti ve açılış bonusu kazanır. Sana özel davet linkini paylaş, her arkadaşında 5 sıra öne geç."
                    : "Founding travelers unlock an exclusive profile badge and launch bonus coins. Share your referral link to jump 5 spots ahead per invite."}
                </p>
                <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold text-inkMuted">
                  <span className="inline-flex items-center gap-1.5 text-emerald">
                    <Sparkles size={14} />
                    {isTr ? "+500 Lansman Coin" : "+500 Launch Coins"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-gold">
                    <Award size={14} />
                    {isTr ? "Kurucu Rozeti" : "Founder Badge"}
                  </span>
                  {total > 0 && (
                    <span className="inline-flex items-center gap-1.5 text-brandBlueLight">
                      <Users size={14} />
                      {total} {isTr ? "kayıtlı gezgin" : "joined"}
                    </span>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                <WaitlistForm
                  onSuccess={(p) => {
                    if (p?.totalWaitlist) setTotal(p.totalWaitlist);
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </MotionWrapper>
    </section>
  );
};

export default EarlyAccessSection;
