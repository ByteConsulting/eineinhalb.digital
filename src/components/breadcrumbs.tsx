"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const segmentLabels: Record<string, string> = {
  "online-marketing": "Online Marketing",
  audit: "Online Marketing Audit",
  "seo-audit": "SEO/GEO & Content Audit",
  strategie: "Nutzerorientiertes Online Marketing",
  "seo-geo-content": "SEO/GEO & Content",
  relaunch: "Website-Relaunch",
  code: "Code & Automatisierung",
  workshops: "Workshops",
  newsletter: "Newsletter",
  geo: "GEO-Kurs",
  "ueber-uns": "Über uns",
  kontakt: "Kontakt",
  impressum: "Impressum",
  datenschutz: "Datenschutz",
  leistungen: "Leistungen",
};

export function Breadcrumbs() {
  const pathname = usePathname();

  if (!pathname || pathname === "/") {
    return null;
  }

  const segments = pathname.split("/").filter(Boolean);
  const crumbs = segments.map((seg, index) => {
    const href = "/" + segments.slice(0, index + 1).join("/");
    const label =
      segmentLabels[seg] ??
      seg
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
    return { href, label };
  });

  return (
    <nav
      aria-label="Breadcrumb"
      className="border-b border-line/60 bg-cream/60 py-2.5 text-xs text-ink-soft"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-1.5 px-5 sm:px-8">
        <Link
          href="/"
          className="font-medium text-forest transition hover:text-copper-deep"
        >
          Startseite
        </Link>
        {crumbs.map((crumb, idx) => {
          const isLast = idx === crumbs.length - 1;
          return (
            <span key={crumb.href} className="inline-flex items-center gap-1.5">
              <span className="text-ink-soft/50" aria-hidden="true">
                /
              </span>
              {isLast ? (
                <span className="font-semibold text-forest" aria-current="page">
                  {crumb.label}
                </span>
              ) : (
                <Link
                  href={crumb.href}
                  className="transition hover:text-copper-deep"
                >
                  {crumb.label}
                </Link>
              )}
            </span>
          );
        })}
      </div>
    </nav>
  );
}
