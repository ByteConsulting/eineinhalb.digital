"use client";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactModalProvider } from "@/components/contact-modal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const bare = pathname === "/login";

  if (bare) {
    return <>{children}</>;
  }

  return (
    <ContactModalProvider>
      <div className="flex min-h-screen flex-col pb-16 lg:pb-0">
        <SiteHeader />
        <Breadcrumbs />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </div>
    </ContactModalProvider>
  );
}
