import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aiminnation — Rank untuk petualanganmu",
  description:
    "Pilih rank favoritmu, masukkan username Minecraft mu, dan bersiap untuk petualangan baru di Aiminnation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
