import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pilloo.app"),
  title: "Pilloo — Supplement routines, NIH safety checks & 1-tap iOS logging",
  description:
    "Scan supplement bottles and lab PDFs in seconds, check 13 Rx interaction classes and 20 NIH upper limits, space doses around coffee and meals, and log in one tap from Dynamic Island or Apple Watch.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Pilloo — Supplement routines, NIH safety checks & 1-tap iOS logging",
    description:
      "Native iOS & Apple Watch supplement tracker with free NIH DSLD barcode lookup, Rx & upper-limit screening, live Coffee Buffer, and optional on-device Gemma 4 offline AI.",
    url: "https://pilloo.app",
    siteName: "Pilloo",
    type: "website",
    images: [
      {
        url: "/images/hero-wellness-hd.webp",
        alt: "Pilloo — Daily supplement routine and safety for iPhone and Apple Watch",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pilloo — Supplement routines, NIH safety checks & 1-tap iOS logging",
    description:
      "Native iOS & Apple Watch supplement tracker with free NIH DSLD barcode lookup, Rx & upper-limit screening, live Coffee Buffer, and optional on-device Gemma 4 offline AI.",
    images: ["/images/hero-wellness-hd.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <body className="min-h-screen bg-[#050506] text-white font-sans selection:bg-[#ED1F43]/30 selection:text-white overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
