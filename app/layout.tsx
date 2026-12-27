import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Juan F. Montes",
  description: "Director & Cinematographer. Japanese futuristic minimalist aesthetic.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
        {/* @ts-expect-error Custom web component */}
        <anam-agent agent-id="fb0aa3b6-c7f5-46a1-9570-331d6d36d83e"></anam-agent>
        <Script src="https://unpkg.com/@anam-ai/agent-widget" strategy="lazyOnload" />
      </body>
    </html>
  );
}
