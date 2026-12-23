import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BelajarPas — Kenali preferensi belajarmu",
  description: "Kuis singkat untuk mengenali preferensi cara belajarmu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
