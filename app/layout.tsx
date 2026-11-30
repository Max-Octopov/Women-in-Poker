import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Cinzel, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const goBuild = process.env.BUILD_TARGET === "go";

export const metadata: Metadata = {
  // The go build resolves og:image against go.octopipoker.ai; the Vercel portfolio copy
  // against its own Vercel domain.
  metadataBase: new URL(
    !goBuild && process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}/`
      : site.url,
  ),
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  alternates: { canonical: site.url },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  icons: {
    icon: [
      { url: "images/favicon.svg", type: "image/svg+xml" },
      { url: "images/favicon.ico", type: "image/x-icon" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Octopi Poker",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    images: [{ url: "images/og-image.jpg", width: 1200, height: 630, alt: "Women in Poker — a global poker community for women" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@OctopiPoker",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ["images/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#110a15",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${cinzel.variable} ${manrope.variable} h-full antialiased`}>
      {goBuild ? (
        <head>
          {/* Octopi landing tracking (AGENTS.md in octopi-landings): GA4 + Meta Pixel */}
          <script async src="https://www.googletagmanager.com/gtag/js?id=G-KPPYEMV3MJ" />
          <script
            dangerouslySetInnerHTML={{
              __html:
                "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('set',{'landing_page':'women-in-poker'});gtag('config','G-KPPYEMV3MJ');",
            }}
          />
          <script
            dangerouslySetInnerHTML={{
              __html:
                "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','894974173330960');fbq('track','PageView');",
            }}
          />
        </head>
      ) : null}
      <body className="min-h-full">
        {goBuild ? (
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img height="1" width="1" style={{ display: "none" }} alt="" src="https://www.facebook.com/tr?id=894974173330960&ev=PageView&noscript=1" />
          </noscript>
        ) : null}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-plum focus:px-4 focus:py-2 focus:text-champagne"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
