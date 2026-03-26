"use client";

import type { ReactNode } from "react";

import { trackWhatsAppClick } from "@/lib/analytics";

export function TrackedWhatsAppLink({
  ariaLabel,
  children,
  className,
  href,
  location,
}: {
  ariaLabel: string;
  children: ReactNode;
  className?: string;
  href: string;
  location: string;
}) {
  return (
    <a
      aria-label={ariaLabel}
      className={className}
      href={href}
      onClick={() => {
        trackWhatsAppClick({
          location,
          pagePath: window.location.pathname,
          pageUrl: window.location.href,
        });
      }}
      rel="noopener noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}
