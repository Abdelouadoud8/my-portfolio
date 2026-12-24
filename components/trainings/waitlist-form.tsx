"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { EVENTS, trackEvent } from "@/lib/analytics";
import { ui, type Locale } from "@/lib/i18n";

// Waiting list form, shown in the popup of waitlist-dialog.tsx (training `waitlist: true`): full name, email, phone + WhatsApp/Telegram,
// Cloudflare Turnstile, POST /api/waitlist (all checks are repeated on the server). Turnstile sets no cookies and
// only loads with this form. Without NEXT_PUBLIC_TURNSTILE_SITE_KEY there is no captcha (off since 2026-12-24; the
// server then skips it too while TURNSTILE_SECRET_KEY is unset).

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function loadTurnstile() {
  return new Promise<TurnstileApi>((resolve, reject) => {
    if (window.turnstile) return resolve(window.turnstile);
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", () => (window.turnstile ? resolve(window.turnstile) : reject()));
    script.addEventListener("error", () => reject());
  });
}

type Status = "idle" | "sending" | "success";
type ErrorKey = keyof (typeof ui)["ar"]["training"]["waitlist"]["errors"];

export default function WaitlistForm({
  trainingId,
  locale = "ar",
  successText,
}: {
  trainingId: string;
  locale?: Locale;
  successText?: string;
}) {
  const t = ui[locale].training.waitlist;
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string>(undefined);
  const startedAt = useRef(0);
  const [token, setToken] = useState("");
  const [app, setApp] = useState<"whatsapp" | "telegram">("whatsapp");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<ErrorKey>();

  useEffect(() => {
    startedAt.current = Date.now();
    if (!SITE_KEY) return;
    let cancelled = false;
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !widgetRef.current || widgetId.current) return;
        widgetId.current = turnstile.render(widgetRef.current, {
          sitekey: SITE_KEY,
          action: "waitlist",
          language: locale,
          theme: "light",
          size: "flexible",
          callback: (value: string) => {
            setToken(value);
            setError((current) => (current === "captcha" ? undefined : current));
          },
          "expired-callback": () => setToken(""),
          "error-callback": () => setToken(""),
        });
      })
      .catch(() => setError("captcha"));
    return () => {
      cancelled = true;
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = undefined;
    };
  }, [locale]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    if (SITE_KEY && !token) return setError("captcha");
    const form = new FormData(event.currentTarget);
    setStatus("sending");
    setError(undefined);
    let code: string | undefined;
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          trainingId,
          fullName: form.get("fullName"),
          email: form.get("email"),
          phone: form.get("phone"),
          contactApp: app,
          locale,
          website: form.get("website"),
          startedAt: startedAt.current,
          token,
        }),
      });
      if (!res.ok) code = ((await res.json().catch(() => ({}))) as { error?: string }).error ?? "failed";
    } catch {
      code = "failed";
    }
    trackEvent(EVENTS.trainingWaitlistSubmit, { training: trainingId, status: code ?? "success" });
    if (!code) return setStatus("success");
    setStatus("idle");
    setError((code in t.errors ? code : "failed") as ErrorKey);
    // A Turnstile token works once: get a new one for the next try
    setToken("");
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
  }

  if (status === "success") {
    return (
      <p role="status" className="rounded-xl border border-primary/30 bg-primary-50 p-4 font-semibold leading-7 text-primary">
        {successText ?? t.success}
      </p>
    );
  }

  const field =
    "h-12 w-full rounded-lg border border-neutral-30 bg-white px-3 text-base text-neutral-100 outline-none transition-[border-color,box-shadow] placeholder:text-neutral-50 focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-primary/20 aria-invalid:border-primary";

  return (
    <form onSubmit={onSubmit} className="relative flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-sm font-medium text-neutral-70">
        {t.fullName}
        <input name="fullName" required minLength={2} maxLength={100} autoComplete="name" className={field} aria-invalid={error === "name" || undefined} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-neutral-70">
        {t.email}
        <input name="email" type="email" required maxLength={254} autoComplete="email" dir="ltr" className={cn(field, "text-start")} aria-invalid={error === "email" || undefined} />
      </label>

      <fieldset className="flex flex-col gap-1.5">
        <legend className="mb-1.5 text-sm font-medium text-neutral-70">{t.app}</legend>
        <div className="grid grid-cols-2 gap-2">
          {(["whatsapp", "telegram"] as const).map((option) => (
            <label
              key={option}
              className={cn(
                "flex h-11 cursor-pointer items-center justify-center rounded-lg border text-sm font-semibold transition-colors has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-primary/20",
                app === option ? "border-primary bg-primary-50 text-primary" : "border-neutral-30 text-neutral-70 hover:border-primary/50",
              )}
            >
              <input type="radio" name="contactApp" value={option} checked={app === option} onChange={() => setApp(option)} className="sr-only" />
              {t[option]}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-neutral-70">
        {t.phone} ({t[app]})
        <input
          name="phone"
          type="tel"
          required
          maxLength={30}
          inputMode="tel"
          autoComplete="tel"
          dir="ltr"
          placeholder="+213 555 12 34 56"
          className={cn(field, "text-start")}
          aria-invalid={error === "phone" || undefined}
        />
      </label>

      {/* Honeypot: hidden from people, bots fill it */}
      <div aria-hidden className="pointer-events-none absolute top-0 size-px overflow-hidden opacity-0">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {SITE_KEY && <div ref={widgetRef} className="min-h-[65px]" />}

      {error && (
        <p role="alert" className="text-sm font-semibold text-primary">
          {t.errors[error]}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="flex min-h-12 items-center justify-center rounded-lg bg-primary px-5 font-bold text-white transition-colors hover:bg-primary-600 disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" ? t.sending : t.submit}
      </button>
      <p className="text-xs leading-6 text-neutral-60">{t.privacy}</p>
    </form>
  );
}
