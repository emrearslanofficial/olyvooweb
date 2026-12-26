import React, { useEffect, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { ArrowLeft, Smartphone, Monitor } from "lucide-react";
import { DownloadPanel } from "../components/DownloadModal";
import { STORE_CONFIG } from "../config/storeConfig";
import { useLanguage } from "../context/LanguageContext";

const detectPlatform = () => {
  if (typeof navigator === "undefined") return "desktop";
  const ua = navigator.userAgent || "";
  if (/iPad|iPhone|iPod/i.test(ua)) return "ios";
  if (/android/i.test(ua)) return "android";
  return "desktop";
};

const SmartDownload = () => {
  const { t } = useLanguage();
  const d = t.download;
  const platform = useMemo(detectPlatform, []);

  useEffect(() => {
    if (platform === "ios" && STORE_CONFIG.APP_STORE_URL) {
      window.location.replace(STORE_CONFIG.APP_STORE_URL);
    } else if (platform === "android" && STORE_CONFIG.PLAY_STORE_URL) {
      window.location.replace(STORE_CONFIG.PLAY_STORE_URL);
    }
  }, [platform]);

  const desc =
    platform === "ios"
      ? d.pageDescIos
      : platform === "android"
      ? d.pageDescAndroid
      : d.pageDescDesktop;

  return (
    <section className="min-h-screen bg-canvas text-ink px-5 py-12 flex flex-col justify-center">
      <Helmet>
        <title>{d.pageTitle} – Olyvoo</title>
        <meta
          name="description"
          content="Smart download link for Olyvoo on iOS App Store and Google Play."
        />
      </Helmet>

      <div className="max-w-2xl mx-auto w-full">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-inkMuted hover:text-ink text-xs font-semibold px-3 py-1.5 rounded-xl bg-surface border border-borderSlate transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          <span>{d.backHome}</span>
        </Link>

        <div className="rounded-3xl bg-surface border border-brandBlue/35 p-6 sm:p-10 shadow-cardHover relative overflow-hidden">
          <div
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(46,107,255,0.22) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/logo.png"
                alt="Olyvoo"
                className="w-12 h-12 rounded-2xl object-cover shadow-glowBlue/40"
              />
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-display font-bold uppercase tracking-wider text-brandBlueLight">
                  {platform === "desktop" ? <Monitor size={13} /> : <Smartphone size={13} />}
                  <span>{d.pageBadge}</span>
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                  {d.pageTitle}
                </h1>
              </div>
            </div>
            <p className="text-sm text-inkMuted leading-relaxed">{desc}</p>
          </div>

          <div className="relative z-10">
            <DownloadPanel />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartDownload;
