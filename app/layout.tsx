import type { Metadata } from "next";
import localFont from "next/font/local";
import { Caveat, Inter } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import "intl-tel-input/styles";
import "./globals.css";
import RevealProvider from "@/components/_providers/reveal-provider";
import CookieConsentBanner from "@/components/_common/cookie-consent-banner";
import AnalyticsLoader from "@/components/_common/analytics-loader";
import AiChatWidget from "@/components/ai-chat-widget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["700"],
});

const figmaHandBold = localFont({
  src: "../fonts/FigmaHand-Bold_2.otf",
  variable: "--font-figma-hand-bold",
});

const SHARE_IMAGE = {
  url: "/assets/21x/og/21x-share.jpg",
  width: 1200,
  height: 630,
  alt: "21X: every conversation, every channel",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.21xai.com"),
  title: "21X | Every conversation. Every channel. Powered by 21X AI.",
  description:
    "The enterprise AI-agent platform that turns customer conversations across voice, SMS/RCS, and email into revenue.",
  // Link previews (Slack, LinkedIn, iMessage, X): every page shares the 21X image unless it sets its own.
  openGraph: { type: "website", siteName: "21X", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", images: [SHARE_IMAGE.url] },
  // Must be a URL instance. Next treats it as a base and resolves the
  // current pathname onto it. A string absolute URL would pin every route
  // to the homepage.
  alternates: {
    canonical: new URL("https://www.21xai.com"),
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = "GTM-TCLH6QZ";

  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if(history.scrollRestoration){history.scrollRestoration='manual';}window.scrollTo(0,0);`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`,
          }}
        />
      </head>
      <body
        className={`${GeistSans.variable} ${inter.variable} ${caveat.variable} ${figmaHandBold.variable} relative z-0 font-sans antialiased`}
      >
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <RevealProvider>
          <div className="relative">{children}</div>
          <AiChatWidget />
        </RevealProvider>
        <CookieConsentBanner />
        <AnalyticsLoader />
      </body>
    </html>
  );
}
