import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KPR - Keepers",
  description:
    "KPR is a brand that focuses on collective narrative and empowering storytellers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
