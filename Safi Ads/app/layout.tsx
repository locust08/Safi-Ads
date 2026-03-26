/* eslint-disable @next/next/next-script-for-ga */
import type { Metadata } from "next";
import { Poppins, Public_Sans } from "next/font/google";
import { Suspense } from "react";

import { PageAnalyticsTracker } from "@/components/analytics/page-analytics-tracker";
import { UtmTracker } from "@/components/analytics/utm-tracker";
import { FloatingWhatsAppButton } from "@/components/microsite/floating-whatsapp-button";

import "./globals.css";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Safi | 3-in-1 Acne Solution",
  description:
    "A premium Safi microsite spotlighting the 3-in-1 Acne Solution Gel.",
};

const DEFAULT_GTM_ID = "GTM-NB78HTKJ";
const DEFAULT_GA4_ID = "G-CPZ2MBDXTX";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID ?? DEFAULT_GTM_ID;
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID ?? DEFAULT_GA4_ID;

  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`,
          }}
        />
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());

gtag('config', '${ga4Id}', { send_page_view: false });`,
          }}
        />
      </head>
      <body className={`${publicSans.variable} ${poppins.variable}`}>
        <noscript>
          <iframe
            height="0"
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            style={{ display: "none", visibility: "hidden" }}
            width="0"
          />
        </noscript>
        <Suspense fallback={null}>
          <UtmTracker />
          <PageAnalyticsTracker />
        </Suspense>
        {children}
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}
