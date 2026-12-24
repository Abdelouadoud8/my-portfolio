"use client";

import { useEffect, useRef, useState } from "react";
import { ui, type Locale } from "@/lib/i18n";
import { EVENTS, trackEvent } from "@/lib/analytics";
import WaitlistForm from "@/components/trainings/waitlist-form";

// "قائمة الانتظار" button that opens the waiting list form in a popup (native <dialog>: Esc, the close button or a
// click outside closes it). The form (and Cloudflare Turnstile) only loads on the first open, then stays mounted so
// the success message is still there if the popup is reopened.
// Fired on window by the sticky bar (waitlist-sticky-bar.tsx) to open this popup from anywhere on the page
export const WAITLIST_OPEN_EVENT = "waitlist:open";

export default function WaitlistDialog({
  trainingId,
  locale = "ar",
  successText,
}: {
  trainingId: string;
  locale?: Locale;
  // The training's own success message (waitlistSuccess), else the generic one
  successText?: string;
}) {
  const tt = ui[locale].training;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);

  const open = (location: "section" | "sticky-bar") => {
    setOpened(true);
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
    trackEvent(EVENTS.trainingWaitlistOpen, { training: trainingId, location });
  };

  useEffect(() => {
    const onOpen = () => open("sticky-bar");
    window.addEventListener(WAITLIST_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(WAITLIST_OPEN_EVENT, onOpen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trainingId]);

  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => open("section")}
        className="flex min-h-12 w-full items-center justify-center rounded-xl bg-primary px-5 font-bold text-white transition-colors duration-200 ease-out hover:bg-primary-600"
      >
        {tt.waitlist.submit}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="waitlist-dialog-title"
        onClick={(event) => {
          // A click on the backdrop lands on the <dialog> itself, not on its content
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl bg-white p-0 text-neutral-100 shadow-[0_20px_60px_color-mix(in_srgb,var(--color-primary)_20%,transparent)] backdrop:bg-neutral-100/50"
      >
        <div className="flex flex-col gap-4 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 id="waitlist-dialog-title" className="text-xl font-bold">
              {tt.waitlist.title}
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label={tt.close}
              className="flex size-9 shrink-0 items-center justify-center rounded-full text-neutral-70 transition-colors hover:bg-neutral-5 hover:text-neutral-100"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          {opened && <WaitlistForm trainingId={trainingId} locale={locale} successText={successText} />}
        </div>
      </dialog>
    </>
  );
}
