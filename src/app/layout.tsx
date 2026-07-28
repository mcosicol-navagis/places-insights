import type { Metadata } from "next";
import { Poppins, Roboto_Mono } from "next/font/google";
import AosInit from "@/components/AosInit";
import "./globals.css";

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
    <html lang="en">
      <body className={`${poppins.variable} ${robotoMono.variable}`}>
        <AosInit />
        <main>{children}</main>
      </body>
    </html>
  );
}
