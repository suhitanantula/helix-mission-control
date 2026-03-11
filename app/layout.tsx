import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Helix Mission Control",
  description: "Personal operating system dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
