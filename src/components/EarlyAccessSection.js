import React, { useEffect, useState } from "react";
import { Sparkles, Users, ArrowUpRight } from "lucide-react";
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
                  <Sparkles size={13} />
                  <span>{isTr ? "Erken Kayıt · +500 Coin Bonusu" : "Early Access · +500 Bonus Coins"}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                  {isTr
                    ? "Lansmandan Önce Yerini Al, +500 Coin Kazan"
                    : "Claim Your Spot Early & Get +500 Bonus Coins"}
                </h2>
                <p className="text-sm text-inkMuted leading-relaxed">
                  {isTr
                    ? "Uygulama çıktığında kayıt olduğun bu e-posta ile hesap açtığın an +500 Coin otomatik hesabına eklenir. Davet linkini paylaş, her arkadaşında 5 sıra öne geç."
                    : "Sign up in the app with the same email at launch and +500 bonus coins are credited automatically. Share your invite link to move up 5 spots per friend."}
                </p>
                <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold text-inkMuted">
                  <span className="inline-flex items-center gap-1.5 text-emerald">
                    <Sparkles size={14} />
                    {isTr ? "+500 Otomatik Coin" : "+500 Auto Bonus Coins"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-gold">
                    <ArrowUpRight size={14} />
                    {isTr ? "Davet Başına +5 Sıra" : "+5 Spots per Invite"}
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
