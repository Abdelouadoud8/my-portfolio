import { IconFileText } from "@/components/shared/icons/icon-file-text";
import { EVENTS, eventAttributes } from "@/lib/analytics";
import { ui, type Locale } from "@/lib/i18n";
import type { FreeResource } from "@/data/types";

// Free guide on /links (data/links/links.ts `freeResources`): icon + title. Darja = the Arabic title, RTL. English /
// French = the translated title (`titles`), LTR, with a "Free guide · in Arabic" line since the guides stay in Arabic;
// a guide without a translation keeps its Arabic title.
export default function FreeResourceCard({ resource, locale = "ar" }: { resource: FreeResource; locale?: Locale }) {
  const translated = locale === "ar" ? undefined : resource.titles?.[locale];
  const arabic = !translated;
  return (
    <a
      href={resource.href}
      target="_blank"
      rel="noopener noreferrer"
      dir={arabic ? "rtl" : "ltr"}
      className="flex items-center gap-3 rounded-2xl border border-primary/40 bg-white p-4 shadow-[0_8px_30px_color-mix(in_srgb,var(--color-primary)_12%,transparent)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary"
      {...eventAttributes(EVENTS.freeResourceClick, { resource: resource.id, location: "links" })}
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary">
        <IconFileText width={24} height={24} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5 text-start">
        <span className={`font-bold leading-snug text-neutral-100 ${arabic ? "font-arabic" : ""}`}>
          {translated ?? resource.title}
        </span>
        {translated && <span className="text-xs text-neutral-60">{ui[locale].links.guideInArabic}</span>}
      </span>
    </a>
  );
}
