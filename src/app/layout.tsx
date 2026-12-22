import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Memo",
  description: "A tender creature that knows you: ask for something and what you need appears, built from your own memory.",
};

export const viewport: Viewport = {
  themeColor: "#090b12",
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
