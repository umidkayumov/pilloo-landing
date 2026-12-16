import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pilloo — Feel the science of your daily stack",
  description:
    "Pilloo turns your daily supplements, lab markers, and health signals into one clear routine across iPhone, Dynamic Island, Apple Watch, and Apple Health.",
  openGraph: {
    title: "Pilloo — Feel the science of your daily stack",
    description:
      "Scan bottles and lab PDFs in seconds, catch Rx interactions automatically, and log doses in one tap from Lock Screen, Dynamic Island, and Apple Watch.",
    type: "website",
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
