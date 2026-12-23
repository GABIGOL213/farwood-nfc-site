import type { Metadata, Viewport } from "next";
import { Barlow, Lora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body"
});

const lora = Lora({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-display"
});

export const metadata: Metadata = {
  title: "Farouk Benchennaf | Farwood Timmerwerken",
  description: "Sla het contact van Farwood Timmerwerken op, of bel, app of mail Farouk Benchennaf in Groningen."
};

export const viewport: Viewport = {
  themeColor: "#21130c",
  viewportFit: "cover"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${barlow.variable} ${lora.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
