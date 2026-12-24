"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ui, type Locale } from "@/lib/i18n";
import { WAITLIST_OPEN_EVENT } from "@/components/trainings/waitlist-dialog";

type WaitlistStickyBarProps = {
  // Bold first line, e.g. "قريبا · دورة مسجّلة" (the training's waitlistBadge), else "قائمة الانتظار"
  title?: string;
  price?: string;
  oldPrice?: string;
  locale?: Locale;
};

// Bottom bar (phones + desktop) while a training has a waiting list and no session to book: title + price and a
// button that opens the waiting list popup. Same behaviour as the session bar (sticky-register-bar.tsx): shows once
// the visitor has scrolled past the top, hides while the waiting list section (which has its own button) is visible.
export default function WaitlistStickyBar({ title, price, oldPrice, locale = "ar" }: WaitlistStickyBarProps) {
  const t = ui[locale];
  const [scrolled, setScrolled] = useState(false);
  const [sectionVisible, setSectionVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const section = document.getElementById("waitlist");
    const observer = new IntersectionObserver(([entry]) => setSectionVisible(entry.isIntersecting));
    if (section) observer.observe(section);
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const visible = scrolled && !sectionVisible;

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-20 border-t border-neutral-20 bg-white/95 backdrop-blur transition-transform duration-300 ease-out motion-reduce:transition-none",
        visible ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
    >
      {/* Same grid as the page (side nav column + content) so the bar lines up with the content on desktop */}
      <div className="mx-auto w-full max-w-2xl px-4 lg:grid lg:max-w-5xl lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16">
        <div className="hidden lg:block" />
        <div className="flex max-w-2xl items-center justify-between gap-4 py-3">
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-bold text-neutral-100">{title ?? t.training.waitlist.title}</span>
            {price && (
              <div className="flex items-baseline gap-2">
                <span dir="ltr" className="font-bold text-primary">
                  {price}
                </span>
                {oldPrice && (
                  <s dir="ltr" className="text-sm text-neutral-70">
                    <span className="sr-only">{t.insteadOf}</span>
                    {oldPrice}
                  </s>
                )}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(WAITLIST_OPEN_EVENT))}
            tabIndex={visible ? 0 : -1}
            className="min-h-11 shrink-0 rounded-lg bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-8"
          >
            {t.training.waitlist.barCta}
          </button>
        </div>
      </div>
    </div>
  );
}
