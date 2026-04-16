import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Inbox Cleaner",
  description: "Auto-categorize and summarize Gmail messages with AI.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
