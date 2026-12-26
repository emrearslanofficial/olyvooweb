import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Globe,
  Loader2,
  Send,
  AlertCircle,
  ShieldAlert,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const COOLDOWN_KEY = "kelime_del_last_submit";
const COOLDOWN_MS = 30000;

const generateSecureRef = (prefix) => {
  const buf = new Uint32Array(1);
  if (typeof window !== "undefined" && window.crypto && window.crypto.getRandomValues) {
    window.crypto.getRandomValues(buf);
  } else {
    buf[0] = Date.now() >>> 0;
  }
  const code = (buf[0] % 900000) + 100000;
  return `${prefix}-${code}`;
};

const DeleteKelimeAccount = () => {
  const { lang, setLang, t } = useLanguage();
  const d = t.deleteAccount;

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [refId, setRefId] = useState("");

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState("full_delete");
  const [reason, setReason] = useState(d.reasons[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const selectedScopeObj =
    d.scopes.find((s) => s.id === scope) || d.scopes[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!confirmed || isSubmitting) return;

    if (honeypot.trim() !== "") {
      setRefId(generateSecureRef("KLM"));
      setSubmitted(true);
      return;
    }

    try {
      const last = Number(sessionStorage.getItem(COOLDOWN_KEY) || "0");
      if (Date.now() - last < COOLDOWN_MS) {
        setError(d.cooldownMsg);
        return;
      }
    } catch (_) {}

    setIsSubmitting(true);
    setError("");
    const generatedRef = generateSecureRef("KLM");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/support@olyvoo.net",
        {
          method: "POST",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `[${generatedRef}] Kelime Simyası - Hesap Silme Talebi (${email.trim()})`,
            _template: "table",
            _captcha: "false",
            _honey: "",
            Referans_No: generatedRef,
            Uygulama: "Kelime Simyası: Harf Birleştir",
            email: email.trim(),
            Kayitli_Eposta: email.trim(),
            Kullanici_Adi: username.trim().slice(0, 80),
            Talep_Kapsami: selectedScopeObj.title,
            Ayrilma_Nedeni: reason,
            Ek_Aciklama_UserID: message.trim().slice(0, 1000) || "Belirtilmedi",
            Kalici_Silme_Onayi: "Onaylandı (Evet)",
            Dil: lang.toUpperCase(),
            Talep_Tarihi: new Date().toISOString(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Request failed");
      }

      try {
        sessionStorage.setItem(COOLDOWN_KEY, String(Date.now()));
      } catch (_) {}

      setRefId(generatedRef);
      setSubmitted(true);
    } catch (err) {
      setError(d.errorMsg);
    } finally {
      clearTimeout(timer);
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-canvas text-ink px-5 py-12">
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
        <title>Account Deletion – Kelime Simyası</title>
      </Helmet>

      <div className="max-w-xl w-full">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-inkMuted hover:text-ink text-xs font-semibold px-3 py-1.5 rounded-xl bg-surface border border-borderSlate transition-colors"
          >
            <ArrowLeft size={14} />
            <span>{d.backHome}</span>
          </Link>

          <div className="inline-flex items-center bg-surface border border-borderSlate rounded-xl p-0.5">
            <Globe size={12} className="text-inkSubtle ml-2 mr-1" />
            <button
              type="button"
              onClick={() => setLang("tr")}
              className={`px-2 py-0.5 rounded-lg text-[11px] font-bold transition-colors ${
                lang === "tr"
                  ? "bg-brandBlue text-white"
                  : "text-inkMuted hover:text-ink"
              }`}
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 py-0.5 rounded-lg text-[11px] font-bold transition-colors ${
                lang === "en"
                  ? "bg-brandBlue text-white"
                  : "text-inkMuted hover:text-ink"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        <div className="bg-surface border border-borderSlate rounded-3xl p-6 sm:p-8 shadow-card">
          <div className="flex items-start gap-4 pb-6 mb-6 border-b border-borderSlate">
            <img
              src="/logok.png"
              alt="Kelime Simyası Logo"
              className="w-12 h-12 object-contain rounded-xl shrink-0"
            />
            <div>
              <span className="inline-block text-[10px] font-display font-bold uppercase tracking-widest text-brandBlueLight mb-1">
                {d.badge}
              </span>
              <h1 className="font-display text-xl sm:text-2xl font-extrabold text-ink">
                {d.titleKelime}
              </h1>
              <p className="text-inkMuted text-xs sm:text-sm leading-relaxed mt-1">
                {d.descKelime1}{" "}
                <strong className="text-ink font-semibold">
                  Kelime Simyası: Harf Birleştir
                </strong>{" "}
                {d.descKelime2}
              </p>
            </div>
          </div>

          {!submitted ? (
            <>
              <div className="mb-6 rounded-2xl bg-canvas border border-borderSlate p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-ink mb-2">
                  <ShieldAlert size={15} className="text-gold shrink-0" />
                  <span>{d.infoTitle}</span>
                </div>
                <ul className="list-disc ml-5 space-y-1 text-xs text-inkMuted">
                  {d.infoItems.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="klm_website">Leave this empty</label>
                  <input
                    id="klm_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {error && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-coral/10 border border-coral/35 text-coral text-xs font-medium">
                    <AlertCircle size={15} className="shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5 text-ink">
                      {d.usernameLabel} <span className="text-coral">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      disabled={isSubmitting}
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-canvas border border-borderSlate text-ink placeholder-inkSubtle focus:outline-none focus:ring-2 focus:ring-brandBlueLight disabled:opacity-60"
                      placeholder={d.usernamePlaceholder}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5 text-ink">
                      {d.emailLabel} <span className="text-coral">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={120}
                      disabled={isSubmitting}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-canvas border border-borderSlate text-ink placeholder-inkSubtle focus:outline-none focus:ring-2 focus:ring-brandBlueLight disabled:opacity-60"
                      placeholder={d.emailPlaceholder}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-2 text-ink">
                    {d.scopeLabel} <span className="text-coral">*</span>
                  </label>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {d.scopes.map((item) => {
                      const active = scope === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          disabled={isSubmitting}
                          onClick={() => setScope(item.id)}
                          className={`text-left p-3.5 rounded-xl border transition-all ${
                            active
                              ? "bg-brandBlue/15 border-brandBlue text-ink"
                              : "bg-canvas border-borderSlate text-inkMuted hover:border-slate-600"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1 gap-2">
                            <span className="text-xs font-bold text-ink">
                              {item.title}
                            </span>
                            <span
                              className={`w-3.5 h-3.5 rounded-full border shrink-0 flex items-center justify-center ${
                                active
                                  ? "border-brandBlueLight bg-brandBlueLight"
                                  : "border-slate-600"
                              }`}
                            >
                              {active && (
                                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                              )}
                            </span>
                          </div>
                          <p className="text-[11px] text-inkMuted leading-snug">
                            {item.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5 text-ink">
                    {d.reasonLabel}
                  </label>
                  <select
                    disabled={isSubmitting}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-canvas border border-borderSlate text-ink focus:outline-none focus:ring-2 focus:ring-brandBlueLight disabled:opacity-60"
                  >
                    {d.reasons.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5 text-ink">
                    {d.msgLabel}
                  </label>
                  <textarea
                    maxLength={1000}
                    disabled={isSubmitting}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-canvas border border-borderSlate text-ink placeholder-inkSubtle focus:outline-none focus:ring-2 focus:ring-brandBlueLight disabled:opacity-60"
                    placeholder={d.msgPlaceholder}
                    rows="3"
                  ></textarea>
                </div>

                <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-canvas border border-borderSlate cursor-pointer select-none">
                  <input
                    type="checkbox"
                    required
                    disabled={isSubmitting}
                    checked={confirmed}
                    onChange={(e) => setConfirmed(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded border-slate-600 text-brandBlue focus:ring-brandBlueLight accent-brandBlue"
                  />
                  <span className="text-xs text-inkMuted leading-relaxed">
                    {d.confirmCheckbox} <span className="text-coral">*</span>
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting || !confirmed}
                  className="w-full inline-flex items-center justify-center gap-2 bg-brandBlue hover:bg-brandBlueHover disabled:opacity-50 text-white py-3 rounded-xl text-sm font-bold transition-colors shadow-glowBlue"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>{d.submittingBtn}</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>{d.submitBtn}</span>
                    </>
                  )}
                </button>
              </form>
            </>
          ) : (
            <div className="bg-canvas border border-borderSlate rounded-2xl p-6 text-center">
              <CheckCircle2
                size={34}
                className="text-emerald mx-auto mb-3"
              />
              <h2 className="font-display text-lg font-extrabold text-ink mb-1">
                {d.receivedTitle}
              </h2>
              <p className="text-inkMuted text-xs sm:text-sm max-w-md mx-auto mb-5">
                {d.receivedDesc}
              </p>

              <div className="bg-surface border border-borderSlate rounded-xl p-4 text-left text-xs space-y-2 max-w-sm mx-auto mb-5">
                <div className="flex justify-between">
                  <span className="text-inkSubtle">{d.refLabel}:</span>
                  <span className="font-mono font-bold text-brandBlueLight">
                    #{refId}
                  </span>
                </div>
                <div className="flex justify-between border-t border-borderSlate pt-2">
                  <span className="text-inkSubtle">{d.summaryAccount}:</span>
                  <span className="font-medium text-ink">{email}</span>
                </div>
                <div className="flex justify-between border-t border-borderSlate pt-2">
                  <span className="text-inkSubtle">{d.summaryScope}:</span>
                  <span className="font-medium text-ink">
                    {selectedScopeObj.title}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setConfirmed(false);
                  setMessage("");
                }}
                className="text-xs font-bold text-brandBlueLight hover:underline"
              >
                {d.newRequestBtn}
              </button>
            </div>
          )}

          <div className="mt-6 pt-5 border-t border-borderSlate text-center">
            <p className="text-inkSubtle text-xs mb-2">{d.policyNote}</p>
            <p className="text-xs font-semibold text-ink">
              {d.devBy} · support@olyvoo.net
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeleteKelimeAccount;
