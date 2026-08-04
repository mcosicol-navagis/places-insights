import type { Metadata } from "next";
import { Poppins, Roboto_Mono } from "next/font/google";
import Script from "next/script";
import AosInit from "@/components/AosInit";
import "./globals.css";

const RECAPTCHA_SITE_KEY = "6Le6-W4tAAAAAGWP5OcngWxbvnsi9AIed5dnuQYu";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700", "800"],
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--roboto-mono-src",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Places Insights",
  description:
    "Places Insights turns Google Maps Platform location data into actionable business intelligence, powered by Google Cloud.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${robotoMono.variable}`}>
      <body>
        <AosInit />
        <main>{children}</main>
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
