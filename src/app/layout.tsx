import type { Metadata } from "next";
import localFont from "next/font/local";
import { GoogleAnalytics } from "@next/third-parties/google";

import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

const inter = localFont({
  src: "../fonts/Inter-latin-variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    { path: "../fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pulselogica — Where your pulse becomes logic.",
  description:
    "Systems consulting for SMEs. We organize it. We simplify it. You run the company.",
  icons: {
    icon: "/assets/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const isProduction = process.env.VERCEL_ENV === "production";

  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased">
        {children}
        {gaId && <GoogleAnalytics gaId={gaId} />}
        {isProduction && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="https://tracker.metricool.com/c3po.jpg?hash=1557ec19f686b25f18330c6ff58027a"
            alt=""
            aria-hidden="true"
          />
        )}
      </body>
    </html>
  );
}
