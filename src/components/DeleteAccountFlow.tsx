"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Mail,
  ShieldCheck,
  Store,
  Trash2,
} from "lucide-react";
import { API_BASE } from "@/lib/api";
import VerifiedBadge from "./VerifiedBadge";

type FlowStep = "phone" | "otp" | "review" | "done";

interface ShopPreview {
  shopName: string;
  shopId: string;
  city: string;
  district: string;
  state: string;
  isVerified: boolean;
}

interface ProfilePreview {
  ownerName: string;
  maskedMobile: string;
  memberSince: string | null;
  shops: ShopPreview[];
}

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action?: string;
      theme?: "light" | "dark" | "auto";
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    }
  ) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SITE_KEY = (
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ""
).trim();
const TURNSTILE_ACTION = "web_delete_request_otp";
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
const MAX_REASON_LENGTH = 500;
const NEUTRAL_OTP_MESSAGE =
  "If an INDEGG account is registered with this number, an OTP has been sent.";

const REASON_PRESETS = [
  "No longer in the poultry business",
  "Switching to another phone number",
  "Privacy or data concerns",
  "Not using the app anymore",
  "Other reason",
];

function formatMemberDate(raw: string | null): string {
  if (!raw) return "—";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatDeletedTimestamp(raw: string): string {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return raw;
  return d.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function DeleteAccountFlow() {
  const [step, setStep] = useState<FlowStep>("phone");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [neutralNotice, setNeutralNotice] = useState("");
  const [statusNotice, setStatusNotice] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Kept strictly in React memory (never persisted to localStorage or sessionStorage)
  const [deleteToken, setDeleteToken] = useState("");
  const [profile, setProfile] = useState<ProfilePreview | null>(null);
  const [reasonPreset, setReasonPreset] = useState("");
  const [customReason, setCustomReason] = useState("");
  const [acknowledged, setAcknowledged] = useState(false);
  const [deletedAt, setDeletedAt] = useState("");

  // Cloudflare Turnstile state
  const [turnstileReady, setTurnstileReady] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  // Countdown timer for OTP resend
  useEffect(() => {
    if (step !== "otp" || cooldown <= 0) return;
    const id = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [step, cooldown]);

  const shouldRenderTurnstile =
    Boolean(TURNSTILE_SITE_KEY) &&
    (step === "phone" || (step === "otp" && cooldown <= 0));

  const removeTurnstileDomWidget = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.turnstile &&
      turnstileWidgetIdRef.current
    ) {
      try {
        window.turnstile.remove(turnstileWidgetIdRef.current);
      } catch {
        // Ignore widget cleanup errors if DOM node already detached
      }
    }
    turnstileWidgetIdRef.current = null;
  }, []);

  const destroyTurnstileWidget = useCallback(() => {
    removeTurnstileDomWidget();
    setTurnstileToken("");
  }, [removeTurnstileDomWidget]);

  const resetTurnstileWidget = useCallback(() => {
    setTurnstileToken("");
    if (
      typeof window !== "undefined" &&
      window.turnstile &&
      turnstileWidgetIdRef.current
    ) {
      try {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      } catch {
        // Fallback: widget will re-render on next step transition
      }
    }
  }, []);

  useEffect(() => {
    if (!shouldRenderTurnstile || !turnstileReady) {
      removeTurnstileDomWidget();
      return;
    }
    const container = turnstileContainerRef.current;
    if (!container || typeof window === "undefined" || !window.turnstile) {
      return;
    }
    if (turnstileWidgetIdRef.current) {
      return;
    }

    try {
      const widgetId = window.turnstile.render(container, {
        sitekey: TURNSTILE_SITE_KEY,
        action: TURNSTILE_ACTION,
        theme: "light",
        callback: (token: string) => {
          setTurnstileToken(token);
          setErrorMsg("");
        },
        "expired-callback": () => {
          setTurnstileToken("");
        },
        "error-callback": () => {
          setTurnstileToken("");
        },
      });
      turnstileWidgetIdRef.current = widgetId;
    } catch {
      // Turnstile error-callback handles widget failures without synchronous state updates
    }

    return () => {
      removeTurnstileDomWidget();
    };
  }, [shouldRenderTurnstile, turnstileReady, removeTurnstileDomWidget]);

  const clearSensitiveSessionState = useCallback(() => {
    setDeleteToken("");
    setProfile(null);
    setOtp("");
    setAcknowledged(false);
    setReasonPreset("");
    setCustomReason("");
  }, []);

  const handleBackToPhone = () => {
    clearSensitiveSessionState();
    setNeutralNotice("");
    setErrorMsg("");
    setStatusNotice("");
    setCooldown(0);
    destroyTurnstileWidget();
    setStep("phone");
  };

  const handleCancelReview = () => {
    clearSensitiveSessionState();
    setNeutralNotice("");
    setErrorMsg("");
    setCooldown(0);
    setStatusNotice(
      "Account deletion cancelled. Your mobile app session remains active and no data was deleted."
    );
    destroyTurnstileWidget();
    setStep("phone");
  };

  const requestOtp = async (isResend = false) => {
    setErrorMsg("");
    setStatusNotice("");

    const cleanMobile = mobile.trim();
    if (!INDIAN_MOBILE_REGEX.test(cleanMobile)) {
      setErrorMsg("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setErrorMsg("Please complete the human verification check first.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/web-delete/request-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mobile: cleanMobile,
          turnstileToken: turnstileToken || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));

      // Turnstile tokens are single-use — always reset after submission
      resetTurnstileWidget();

      if (!res.ok) {
        if (typeof data.remainingSeconds === "number" && data.remainingSeconds > 0) {
          setCooldown(data.remainingSeconds);
          if (!isResend) {
            setStep("otp");
            setNeutralNotice(NEUTRAL_OTP_MESSAGE);
          }
        }
        setErrorMsg(
          data.message || "Unable to send verification OTP right now. Please try again."
        );
        return;
      }

      setOtp("");
      setNeutralNotice(data.message || NEUTRAL_OTP_MESSAGE);
      setCooldown(Number(data.cooldownSeconds) > 0 ? Number(data.cooldownSeconds) : 60);
      setStep("otp");
    } catch {
      resetTurnstileWidget();
      setErrorMsg("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRequestOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await requestOtp(false);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setStatusNotice("");

    const cleanMobile = mobile.trim();
    const cleanOtp = otp.trim();
    if (!/^\d{6}$/.test(cleanOtp)) {
      setErrorMsg("Enter the 6-digit OTP code sent to your mobile number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/web-delete/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile: cleanMobile, otp: cleanOtp }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.deleteToken || !data.profile) {
        let msg = data.message || "Invalid or expired OTP.";
        if (
          data.code === "INVALID_OTP" &&
          typeof data.attemptsRemaining === "number" &&
          data.attemptsRemaining >= 0
        ) {
          msg = `${msg} (${data.attemptsRemaining} attempt${
            data.attemptsRemaining === 1 ? "" : "s"
          } left)`;
        }
        setErrorMsg(msg);
        return;
      }

      destroyTurnstileWidget();
      setOtp("");
      setDeleteToken(String(data.deleteToken));
      setProfile(data.profile as ProfilePreview);
      setAcknowledged(false);
      setReasonPreset("");
      setCustomReason("");
      setStep("review");
    } catch {
      setErrorMsg("Network error while verifying OTP. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const combinedReason = (() => {
    const note = customReason.trim();
    if (reasonPreset && reasonPreset !== "Other reason" && note) {
      return `${reasonPreset} — ${note}`.slice(0, MAX_REASON_LENGTH);
    }
    if (reasonPreset === "Other reason") {
      return note.slice(0, MAX_REASON_LENGTH);
    }
    return (reasonPreset || note).slice(0, MAX_REASON_LENGTH);
  })();

  const handleConfirmDeletion = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!acknowledged) {
      setErrorMsg(
        "Please confirm that you understand deletion is permanent and irreversible."
      );
      return;
    }
    if (!deleteToken) {
      handleBackToPhone();
      setErrorMsg("Verification session expired. Please verify your mobile number again.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/web-delete/confirm`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${deleteToken}`,
        },
        body: JSON.stringify({
          acknowledged: true,
          reason: combinedReason,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (res.status === 401) {
          clearSensitiveSessionState();
          setStep("phone");
        }
        setErrorMsg(
          data.message || "Unable to complete account deletion right now."
        );
        return;
      }

      clearSensitiveSessionState();
      setMobile("");
      setNeutralNotice("");
      setDeletedAt(data.deletedAt || new Date().toISOString());
      setStep("done");
    } catch {
      setErrorMsg("Network error while deleting account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {TURNSTILE_SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={() => setTurnstileReady(true)}
        />
      )}

      <div className="bg-white min-h-screen py-8 sm:py-12 font-google-sans-flex">
        <div className="w-full max-w-[920px] mx-auto px-4 sm:px-8 space-y-8">
          {/* App & Developer Identification Header */}
          <div className="space-y-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#02060C] tracking-tight">
              Delete Your INDEGG Account
            </h1>
            <p className="text-[15px] sm:text-[16px] text-[#4B5262] leading-relaxed">
              Official self-service account and data deletion portal for{" "}
              <strong className="text-[#02060C] font-semibold">
                INDEGG – India&apos;s Poultry App
              </strong>
              , operated by{" "}
              <strong className="text-[#02060C] font-semibold">
                Sulaai Innovations
              </strong>
              . Verify your registered Indian mobile number via OTP to permanently delete
              your account directly from the web—no app installation required.
            </p>
          </div>

          {/* Stepper Indicator */}
          <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-[#697386]">
            {[
              { id: "phone", label: "1. Mobile" },
              { id: "otp", label: "2. Verify OTP" },
              { id: "review", label: "3. Confirm" },
              { id: "done", label: "4. Done" },
            ].map((item, idx) => {
              const order = ["phone", "otp", "review", "done"];
              const currentIdx = order.indexOf(step);
              const isActive = item.id === step;
              const isCompleted = idx < currentIdx;
              return (
                <React.Fragment key={item.id}>
                  <span
                    className={`whitespace-nowrap px-2.5 py-1 rounded-lg ${
                      isActive
                        ? "bg-[#F4F6EE] text-[#63772D]"
                        : isCompleted
                        ? "text-[#7C933A]"
                        : "text-[#8E95A2]"
                    }`}
                  >
                    {item.label}
                  </span>
                  {idx < 3 && <span className="text-[#D1D5DB]">&rarr;</span>}
                </React.Fragment>
              );
            })}
          </div>

          {/* Interactive Flow Card */}
          <section className="border border-[#E5E8EB] rounded-2xl bg-white p-5 sm:p-8 space-y-6">
            {statusNotice && (
              <div className="flex items-start gap-2.5 rounded-xl bg-[#F4F6EE] border border-[#DCE3C6] px-4 py-3 text-sm text-[#495821]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#7C933A]" />
                <span>{statusNotice}</span>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* STEP 1: PHONE + TURNSTILE */}
            {step === "phone" && (
              <form onSubmit={handleRequestOtpSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label
                    htmlFor="delete-mobile"
                    className="block text-sm font-bold text-[#02060C]"
                  >
                    Registered 10-digit mobile number
                  </label>
                  <div className="flex items-center border border-[#D1D5DB] focus-within:border-[#7C933A] focus-within:ring-2 focus-within:ring-[#7C933A]/15 rounded-xl overflow-hidden bg-white transition">
                    <span className="px-3.5 py-3 text-sm font-semibold text-[#4B5262] bg-[#F8F9FA] border-r border-[#E5E8EB] select-none">
                      +91
                    </span>
                    <input
                      id="delete-mobile"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      placeholder="Enter 10-digit mobile number"
                      value={mobile}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D+/g, "").slice(0, 10);
                        setMobile(digits);
                        if (errorMsg) setErrorMsg("");
                      }}
                      className="w-full px-3.5 py-3 text-[15px] font-medium text-[#121417] placeholder:text-[#8E95A2] outline-none bg-white"
                      disabled={submitting}
                      required
                    />
                  </div>
                  <p className="text-xs text-[#697386]">
                    For your privacy, we never disclose whether a mobile number is registered
                    before OTP verification.
                  </p>
                </div>

                {TURNSTILE_SITE_KEY ? (
                  <div className="space-y-1.5">
                    <div ref={turnstileContainerRef} className="min-h-[65px]" />
                  </div>
                ) : (
                  <div className="rounded-xl bg-[#F8F9FA] border border-[#E5E8EB] px-4 py-2.5 text-xs text-[#697386]">
                    Human verification widget is disabled in local development because{" "}
                    <code className="font-mono text-[#121417]">
                      NEXT_PUBLIC_TURNSTILE_SITE_KEY
                    </code>{" "}
                    is not configured. Production requests require Turnstile verification.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || !INDIAN_MOBILE_REGEX.test(mobile.trim())}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#7C933A] hover:bg-[#63772D] disabled:bg-[#CBD5B2] disabled:cursor-not-allowed text-white text-[15px] font-bold transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending OTP...
                    </>
                  ) : (
                    "Send Verification OTP"
                  )}
                </button>
              </form>
            )}

            {/* STEP 2: OTP VERIFICATION */}
            {step === "otp" && (
              <form onSubmit={handleVerifyOtp} className="space-y-5">
                <div className="flex items-start gap-2.5 rounded-xl bg-[#F4F6EE] border border-[#DCE3C6] px-4 py-3 text-sm text-[#495821]">
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#7C933A]" />
                  <span>{neutralNotice || NEUTRAL_OTP_MESSAGE}</span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="delete-otp"
                      className="text-sm font-bold text-[#02060C]"
                    >
                      Enter 6-digit OTP for +91 {mobile}
                    </label>
                    <button
                      type="button"
                      onClick={handleBackToPhone}
                      className="text-xs font-semibold text-[#7C933A] hover:text-[#63772D] cursor-pointer"
                    >
                      Change number
                    </button>
                  </div>
                  <input
                    id="delete-otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    placeholder="••••••"
                    value={otp}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D+/g, "").slice(0, 6);
                      setOtp(digits);
                      if (errorMsg) setErrorMsg("");
                    }}
                    className="w-full sm:w-[240px] px-4 py-3 border border-[#D1D5DB] focus:border-[#7C933A] focus:ring-2 focus:ring-[#7C933A]/15 rounded-xl text-lg font-bold tracking-[0.3em] text-center text-[#121417] placeholder:text-[#8E95A2] outline-none bg-white"
                    disabled={submitting}
                    required
                  />
                </div>

                {TURNSTILE_SITE_KEY && cooldown <= 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#697386]">
                      Complete verification below if you need to resend the OTP:
                    </p>
                    <div ref={turnstileContainerRef} className="min-h-[65px]" />
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting || !/^\d{6}$/.test(otp.trim())}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#7C933A] hover:bg-[#63772D] disabled:bg-[#CBD5B2] disabled:cursor-not-allowed text-white text-[15px] font-bold transition-colors cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      "Verify OTP"
                    )}
                  </button>

                  {cooldown > 0 ? (
                    <span className="text-sm font-medium text-[#697386]">
                      Resend OTP in {cooldown}s
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={submitting || (Boolean(TURNSTILE_SITE_KEY) && !turnstileToken)}
                      onClick={() => requestOtp(true)}
                      className="text-sm font-bold text-[#7C933A] hover:text-[#63772D] disabled:text-[#A3AE94] disabled:cursor-not-allowed cursor-pointer"
                    >
                      Resend OTP
                    </button>
                  )}
                </div>
              </form>
            )}

            {/* STEP 3: ACCOUNT PREVIEW + REASON + CONFIRM */}
            {step === "review" && profile && (
              <form onSubmit={handleConfirmDeletion} className="space-y-6">
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-[#02060C]">
                    Review account to be permanently deleted
                  </h2>
                  <p className="text-sm text-[#697386]">
                    Nothing has been deleted yet. If you cancel now, your mobile app session
                    stays active.
                  </p>
                </div>

                {/* Sanitized Account Summary Card */}
                <div className="rounded-xl border border-[#E5E8EB] bg-[#F8F9FA] p-4 sm:p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#697386] uppercase tracking-wide">
                        Account Holder
                      </p>
                      <p className="text-[15px] font-bold text-[#02060C] mt-0.5">
                        {profile.ownerName || "INDEGG User"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#697386] uppercase tracking-wide">
                        Registered Mobile
                      </p>
                      <p className="text-[15px] font-bold text-[#02060C] mt-0.5">
                        {profile.maskedMobile}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#697386] uppercase tracking-wide">
                        Member Since
                      </p>
                      <p className="text-[15px] font-bold text-[#02060C] mt-0.5">
                        {formatMemberDate(profile.memberSince)}
                      </p>
                    </div>
                  </div>

                  {profile.shops.length > 0 && (
                    <div className="pt-3 border-t border-[#E5E8EB] space-y-2.5">
                      <p className="text-xs font-semibold text-[#697386] uppercase tracking-wide">
                        Linked Shop Profiles ({profile.shops.length})
                      </p>
                      <ul className="space-y-2">
                        {profile.shops.map((shop, idx) => (
                          <li
                            key={`${shop.shopId || shop.shopName}-${idx}`}
                            className="flex items-start gap-2.5 bg-white border border-[#E5E8EB] rounded-lg px-3.5 py-2.5"
                          >
                            <Store className="w-4 h-4 shrink-0 text-[#697386] mt-0.5" />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-sm font-bold text-[#02060C]">
                                  {shop.shopName || "Unnamed Shop"}
                                </span>
                                {shop.isVerified && <VerifiedBadge className="w-4 h-4" />}
                              </div>
                              <p className="text-xs text-[#697386] mt-0.5">
                                {shop.shopId ? `@${shop.shopId} • ` : ""}
                                {[shop.city || shop.district, shop.state]
                                  .filter(Boolean)
                                  .join(", ") || "India"}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Optional Reason */}
                <div className="space-y-3">
                  <label
                    htmlFor="delete-reason-select"
                    className="block text-sm font-bold text-[#02060C]"
                  >
                    Reason for leaving <span className="font-normal text-[#697386]">(optional)</span>
                  </label>
                  <select
                    id="delete-reason-select"
                    value={reasonPreset}
                    onChange={(e) => setReasonPreset(e.target.value)}
                    disabled={submitting}
                    className="w-full px-3.5 py-2.5 border border-[#D1D5DB] focus:border-[#7C933A] rounded-xl text-sm text-[#121417] bg-white outline-none"
                  >
                    <option value="">Select a reason (optional)</option>
                    {REASON_PRESETS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  <div className="space-y-1">
                    <textarea
                      id="delete-reason-note"
                      rows={3}
                      maxLength={MAX_REASON_LENGTH}
                      placeholder="Share any additional feedback (optional)..."
                      value={customReason}
                      onChange={(e) => setCustomReason(e.target.value)}
                      disabled={submitting}
                      className="w-full px-3.5 py-2.5 border border-[#D1D5DB] focus:border-[#7C933A] rounded-xl text-sm text-[#121417] placeholder:text-[#8E95A2] outline-none bg-white resize-y"
                    />
                    <p className="text-xs text-[#697386] text-right">
                      {combinedReason.length} / {MAX_REASON_LENGTH}
                    </p>
                  </div>
                </div>

                {/* Irreversible Warning & Acknowledgement */}
                <div className="rounded-xl bg-red-50 border border-red-200 p-4 space-y-3">
                  <div className="flex items-start gap-2.5 text-sm text-red-900">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                    <p>
                      <strong>Permanent &amp; irreversible action:</strong> Deleting your
                      account immediately wipes your profile, all linked shop storefronts,
                      Bill Book records, KYC documents, posts, and active mobile sessions.
                      Active Verified badges and sponsorships cannot be refunded or restored.
                    </p>
                  </div>
                  <label className="flex items-start gap-2.5 text-sm text-[#121417] font-medium cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={acknowledged}
                      onChange={(e) => {
                        setAcknowledged(e.target.checked);
                        if (errorMsg) setErrorMsg("");
                      }}
                      disabled={submitting}
                      className="mt-1 h-4 w-4 accent-red-600 cursor-pointer shrink-0"
                    />
                    <span>
                      I understand that this action is permanent and cannot be undone.
                    </span>
                  </label>
                </div>

                <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCancelReview}
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#D1D5DB] bg-white hover:bg-[#F8F9FA] text-[#121417] text-[15px] font-semibold transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting || !acknowledged}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 disabled:bg-red-300 disabled:cursor-not-allowed text-white text-[15px] font-bold transition-colors cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Deleting Account...
                      </>
                    ) : (
                      <>
                        <Trash2 className="w-4 h-4" />
                        Permanently Delete My Account
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* STEP 4: DONE */}
            {step === "done" && (
              <div className="space-y-5 py-2">
                <div className="w-12 h-12 rounded-2xl bg-[#F4F6EE] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-[#7C933A]" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-xl font-extrabold text-[#02060C]">
                    Account Permanently Deleted
                  </h2>
                  <p className="text-[15px] text-[#4B5262] leading-relaxed">
                    Your INDEGG account, linked shop storefronts, posts, Bill Book records,
                    uploaded KYC documents, and active mobile app sessions have been
                    permanently removed.
                  </p>
                  {deletedAt && (
                    <p className="text-xs font-semibold text-[#697386]">
                      Completed on {formatDeletedTimestamp(deletedAt)}
                    </p>
                  )}
                </div>
                <div className="pt-2">
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#7C933A] hover:bg-[#63772D] text-white text-[15px] font-bold transition-colors"
                  >
                    Back to Home
                  </Link>
                </div>
              </div>
            )}
          </section>

          {/* Google Play Data Safety Disclosure Summary */}
          <section className="space-y-5 pt-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-t-2 border-[#7C933A] pt-4 space-y-2.5">
                <h2 className="text-base font-bold text-[#02060C]">
                  Data permanently deleted immediately
                </h2>
                <ul className="space-y-1.5 text-sm text-[#4B5262] leading-relaxed list-disc pl-5">
                  <li>Primary user profile, encrypted mobile number &amp; active sessions</li>
                  <li>All linked shop profiles &amp; public <code className="font-mono text-xs text-[#121417]">indegg.com/@shopId</code> storefronts</li>
                  <li>Smart Bill Book customer contacts, bills, invoices &amp; payment history</li>
                  <li>Uploaded KYC documents, certificates, selfies &amp; shop photos</li>
                  <li>Published posts, daily rates, stock updates &amp; business insights</li>
                  <li>Verified Merchant badges &amp; active sponsorships (no refund or recovery)</li>
                </ul>
              </div>

              <div className="border-t-2 border-[#E5E8EB] pt-4 space-y-2.5">
                <h2 className="text-base font-bold text-[#02060C]">
                  Limited data retained for compliance
                </h2>
                <ul className="space-y-1.5 text-sm text-[#4B5262] leading-relaxed list-disc pl-5">
                  <li>
                    Optional anonymized deletion reason &amp; timestamp (auto-expires after 365
                    days; cannot identify you or recreate your account)
                  </li>
                  <li>
                    Minimal temporary hashed rate-limit logs &amp; statutory audit metadata
                    retained strictly as required under CERT-In / Indian law
                  </li>
                </ul>
                <p className="text-xs text-[#697386] pt-1">
                  Processing timeframe: <strong>Immediate</strong> upon OTP confirmation.
                </p>
              </div>
            </div>

            {/* Fallback Support Contact */}
            <div className="border border-[#E5E8EB] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F8F9FA]">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#7C933A] shrink-0 mt-0.5" />
                <div className="text-sm text-[#4B5262]">
                  <p className="font-bold text-[#02060C]">
                    Lost access to your registered SIM or need assistance?
                  </p>
                  <p className="mt-0.5">
                    Email{" "}
                    <a
                      href="mailto:admin.indegg@gmail.com?subject=Account%20Deletion%20Request"
                      className="font-semibold text-[#7C933A] hover:underline"
                    >
                      admin.indegg@gmail.com
                    </a>{" "}
                    with your 10-digit registered mobile number and shop name. Assisted
                    requests are completed within 7 business days.
                  </p>
                </div>
              </div>
              <Link
                href="/account-deletion"
                className="text-sm font-semibold text-[#7C933A] hover:text-[#63772D] whitespace-nowrap shrink-0"
              >
                Full Deletion Policy &rarr;
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
