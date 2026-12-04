import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { INTRO_BOOT_SCRIPT, LANG_BOOT_SCRIPT } from "@/lib/bootScripts";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "MetaOdyssey",
  description:
    "Erasmus+ KA152-YOU gençlik değişimi: Türkiye, İtalya ve Kuzey Makedonya'dan 21 genç antik kentleri yapay zekâ ve VR ile yeniden canlandırıyor. 13–20 Aralık 2026, Manisa.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07112f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" data-lang="tr" className={`${cormorant.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT_SCRIPT + INTRO_BOOT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
