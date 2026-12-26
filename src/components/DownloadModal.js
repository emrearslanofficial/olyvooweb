import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Mail,
  Loader2,
  AlertCircle,
  Smartphone,
  Clock,
  Copy,
  Check,
  Award,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { STORE_CONFIG, hasAnyStoreLive } from "../config/storeConfig";
import { useLanguage } from "../context/LanguageContext";

const NOTIFY_COOLDOWN_KEY = "olyvoo_waitlist_last";
const FOUNDER_PASS_KEY = "olyvoo_founder_pass";
const COOLDOWN_MS = 25000;

function readRefFromUrl() {
  if (typeof window === "undefined") return "";
  try {
    const params = new URLSearchParams(window.location.search);
    return (params.get("ref") || "").trim().toUpperCase().slice(0, 12);
  } catch {
    return "";
  }
}

function makeLocalRefCode(email) {
  const clean = (email.split("@")[0] || "OLY").replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 3) || "OLY";
  const buf = new Uint32Array(1);
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(buf);
  } else {
    buf[0] = Date.now() >>> 0;
  }
  const num = String((buf[0] % 900) + 100);
  return `${clean}${num}`;
}

export const FounderPassCard = ({ pass, isTr }) => {
  const [copied, setCopied] = useState(false);
  const inviteUrl = `https://olyvoo.com/?ref=${pass.referralCode}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#161922] via-[#12141A] to-[#0D0F14] border border-gold/45 p-4 space-y-3 text-start">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-display font-extrabold uppercase tracking-wider text-gold">
          <Award size={13} />
          {isTr ? "ERKEN ERİŞİM BİLETİ" : "EARLY ACCESS PASS"}
        </span>
        {pass.position ? (
          <span className="px-2.5 py-0.5 rounded-full bg-gold/15 border border-gold/40 text-gold text-[11px] font-mono font-bold">
            #{pass.position}
          </span>
        ) : null}
      </div>

      <p className="text-xs text-ink leading-relaxed">
        {isTr
          ? `Harika! Listedesin. Uygulama çıktığında bu e-postayla kayıt olduğunda +500 Coin otomatik hesabına tanımlanır. Arkadaşını davet ederek her kayıt için 5 sıra öne geç!`
          : `You're in! Register with this email when Olyvoo launches and +500 Coins will be credited automatically. Each friend you invite jumps you 5 spots ahead!`}
      </p>

      <div className="flex items-center gap-2 rounded-xl bg-canvas border border-borderSlate px-3 py-2">
        <span className="text-[11px] font-mono text-brandBlueLight truncate flex-1" dir="ltr">
          {inviteUrl}
        </span>
        <button
          type="button"
          onClick={copyLink}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brandBlue hover:bg-brandBlueHover text-white text-[11px] font-bold shrink-0 transition-colors"
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          <span>{copied ? (isTr ? "Kopyalandı" : "Copied") : (isTr ? "Kopyala" : "Copy")}</span>
        </button>
      </div>

      {typeof pass.referralsCount === "number" && (
        <div className="flex items-center justify-between text-[11px] text-inkSubtle">
          <span>
            {isTr ? "Davet edilen arkadaş:" : "Friends invited:"}{" "}
            <strong className="text-emerald">{pass.referralsCount}</strong>
          </span>
          {pass.totalWaitlist ? (
            <span>
              {isTr ? "Toplam liste:" : "Total waitlist:"}{" "}
              <strong className="text-ink">{pass.totalWaitlist}</strong>
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
};

export const WaitlistForm = ({ onSuccess }) => {
  const { lang, t } = useLanguage();
  const d = t.download;
  const isTr = lang === "tr";

  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [pass, setPass] = useState(null);
  const [refUsed, setRefUsed] = useState("");

  useEffect(() => {
    setRefUsed(readRefFromUrl());
    try {
      const saved = localStorage.getItem(FOUNDER_PASS_KEY);
      if (saved) setPass(JSON.parse(saved));
    } catch {}
  }, []);

  const handleNotify = async (e) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!cleaned || status === "loading") return;

    if (honeypot.trim() !== "") {
      setStatus("success");
      return;
    }

    try {
      const last = Number(sessionStorage.getItem(NOTIFY_COOLDOWN_KEY) || "0");
      if (Date.now() - last < COOLDOWN_MS) {
        setErrorMsg(d.notifyCooldown);
        setStatus("error");
        return;
      }
    } catch {}

    setStatus("loading");
    setErrorMsg("");

    let founderResult = null;

    // 1. Try real Go Backend waitlist API first
    if (STORE_CONFIG.WAITLIST_API_BASE) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 7000);
      try {
        const res = await fetch(`${STORE_CONFIG.WAITLIST_API_BASE}/public/waitlist`, {
          method: "POST",
          signal: ctrl.signal,
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ email: cleaned, lang, ref: refUsed }),
        });
        if (res.ok) {
          const j = await res.json();
          founderResult = {
            email: j.email || cleaned,
            position: j.position,
            referralCode: j.referralCode,
            referralsCount: j.referralsCount ?? 0,
            totalWaitlist: j.totalWaitlist,
            mode: "db",
          };
        }
      } catch {
        // Fallback below if backend route isn't deployed yet
      } finally {
        clearTimeout(timer);
      }
    }

    // 2. Fallback to FormSubmit email so signup never fails
    if (!founderResult) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 12000);
      try {
        const res = await fetch(`https://formsubmit.co/ajax/${STORE_CONFIG.SUPPORT_EMAIL}`, {
          method: "POST",
          signal: ctrl.signal,
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: `[Olyvoo Early Access] ${cleaned}${refUsed ? ` (ref: ${refUsed})` : ""}`,
            _template: "table",
            _captcha: "false",
            _honey: "",
            email: cleaned,
            Davet_Kodu: refUsed || "-",
            Dil: lang,
            Tarih: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error("Request failed");
        founderResult = {
          email: cleaned,
          referralCode: makeLocalRefCode(cleaned),
          mode: "email",
        };
      } catch {
        setErrorMsg(d.notifyError);
        setStatus("error");
        return;
      } finally {
        clearTimeout(timer);
      }
    }

    try {
      sessionStorage.setItem(NOTIFY_COOLDOWN_KEY, String(Date.now()));
      localStorage.setItem(FOUNDER_PASS_KEY, JSON.stringify(founderResult));
    } catch {}

    setPass(founderResult);
    setStatus("success");
    setEmail("");
    if (onSuccess) onSuccess(founderResult);
  };

  if (pass) {
    return <FounderPassCard pass={pass} isTr={isTr} />;
  }

  return (
    <form onSubmit={handleNotify} className="space-y-2.5">
      <input
        type="text"
        name="_honey"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      {refUsed && (
        <div className="text-[11px] text-gold font-semibold">
          {isTr
            ? `Davet kodu uygulandı: ${refUsed}`
            : `Invite code applied: ${refUsed}`}
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          required
          maxLength={140}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={d.notifyPlaceholder}
          className="flex-1 bg-canvas border border-borderSlate focus:border-brandBlue rounded-xl px-3.5 py-2.5 text-sm text-ink placeholder:text-inkSubtle outline-none transition-colors"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 bg-brandBlue hover:bg-brandBlueHover disabled:opacity-60 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-colors shadow-glowBlue shrink-0"
        >
          {status === "loading" ? (
            <>
              <Loader2 size={14} className="animate-spin" />
              <span>{d.notifySending}</span>
            </>
          ) : (
            <span>{isTr ? "Erken Kayıt Ol (+500 Coin)" : d.notifyBtn}</span>
          )}
        </button>
      </div>
      {status === "error" && errorMsg && (
        <div className="flex items-center gap-1.5 text-xs text-coral">
          <AlertCircle size={13} />
          <span>{errorMsg}</span>
        </div>
      )}
    </form>
  );
};

export const DownloadPanel = ({ compact = false }) => {
  const { t } = useLanguage();
  const d = t.download;
  const anyLive = hasAnyStoreLive();

  const renderStoreBadge = (type) => {
    const isIos = type === "ios";
    const url = isIos ? STORE_CONFIG.APP_STORE_URL : STORE_CONFIG.PLAY_STORE_URL;
    const imgSrc = isIos ? "/appstore-badge.svg" : "/playstore-badge.svg";
    const alt = isIos ? "Download on the App Store" : "Get it on Google Play";

    if (url) {
      return (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:-translate-y-0.5 transition-transform duration-200 rounded-xl overflow-hidden shadow-card inline-block"
        >
          <img src={imgSrc} alt={alt} className="h-12" />
        </a>
      );
    }

    return (
      <div className="flex flex-col items-start gap-1.5">
        <div className="rounded-xl overflow-hidden border border-borderSlate bg-canvas/80 px-1.5 py-1 opacity-70">
          <img src={imgSrc} alt={alt} className="h-10" />
        </div>
        <span className="inline-flex items-center gap-1 bg-gold/15 border border-gold/40 text-gold text-[10px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
          <Clock size={10} />
          {d.comingSoon}
        </span>
      </div>
    );
  };

  return (
    <div className={`grid ${compact ? "grid-cols-1" : "md:grid-cols-12"} gap-6 items-center`}>
      <div className={`${compact ? "" : "md:col-span-5"} flex flex-col items-center text-center`}>
        <div className="p-4 rounded-2xl bg-white shadow-card border border-white/20">
          <QRCodeSVG
            value={STORE_CONFIG.SMART_DOWNLOAD_URL}
            size={compact ? 148 : 164}
            level="M"
            fgColor="#090A0D"
            bgColor="#FFFFFF"
          />
        </div>
        <div className="mt-3 flex flex-col items-center gap-0.5 text-xs font-semibold text-inkMuted text-center">
          <span className="inline-flex items-center gap-1.5">
            <Smartphone size={13} className="text-brandBlueLight shrink-0" />
            <span>{d.qrHint.split(":")[0]}</span>
          </span>
          {d.qrHint.includes(":") && (
            <span className="text-brandBlueLight font-mono text-[11px]" dir="ltr">
              olyvoo.com/go
            </span>
          )}
        </div>
      </div>

      <div className={`${compact ? "" : "md:col-span-7"} text-start space-y-5`}>
        <div>
          <p className="text-sm text-inkMuted leading-relaxed">
            {anyLive ? d.modalLiveSubtitle : d.modalSubtitle}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {renderStoreBadge("ios")}
            {renderStoreBadge("android")}
          </div>
        </div>

        <div className="pt-4 border-t border-borderSlate">
          <div className="flex items-center gap-2 text-xs font-display font-bold text-ink mb-2.5">
            <Mail size={14} className="text-gold" />
            <span>{d.notifyTitle}</span>
          </div>
          <WaitlistForm />
        </div>
      </div>
    </div>
  );
};

const DownloadModal = ({ isOpen, onClose }) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={t.download.modalTitle}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-surface border border-brandBlue/35 p-6 sm:p-8 shadow-cardHover relative overflow-hidden"
          >
            <div
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(46,107,255,0.22) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10 flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/logo.png"
                  alt="Olyvoo"
                  className="w-10 h-10 rounded-xl object-cover shadow-glowBlue/30"
                />
                <div>
                  <h3 className="font-display text-xl font-extrabold text-ink">
                    {t.download.modalTitle}
                  </h3>
                  <p className="text-[11px] font-semibold text-gold uppercase tracking-wider">
                    {t.hero.comingSoonBadge}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-surfaceElevated border border-borderSlate text-inkMuted hover:text-ink transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative z-10">
              <DownloadPanel />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DownloadModal;
