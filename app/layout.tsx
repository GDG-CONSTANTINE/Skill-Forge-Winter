import type { Metadata } from "next";
import { Space_Grotesk, Sora, Geist_Mono } from "next/font/google";
import "./globals.css";

const titleFont = Space_Grotesk({
  variable: "--font-title",
  subsets: ["latin"],
  display: "swap",
});

const bodyFont = Sora({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const monoFont = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://build-with-ai-gdg.vercel.app"),
  title: "Build with AI | GDG Constantine",
  description:
    "Browse Build with AI workshops, check seat availability, and register with GDG Constantine.",
  keywords: [
    "Build with AI",
    "Google Developer Groups",
    "GDG Constantine",
    "Gemini API",
    "Vertex AI",
    "Google AI Studio",
    "agentic systems",
    "workshops",
    "AI community",
    "Algeria tech events",
  ],
  authors: [
    {
      name: "GDG Constantine",
      url: "https://gdg.community.dev/constantine",
    },
  ],
  openGraph: {
    type: "website",
    title: "Build with AI | GDG Constantine",
    description:
      "Hands-on AI workshops with guided registration for the GDG Constantine community.",
    siteName: "Build with AI Constantine",
    locale: "en_US",
    url: "/",
    images: [
      {
        url: "/icon-logo.svg",
        width: 512,
        height: 512,
        alt: "Build with AI GDG Constantine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Build with AI | GDG Constantine",
    description:
      "Join AI workshops by GDG Constantine and continue the journey in Discord.",
    images: ["/icon-logo.svg"],
  },
  icons: {
    icon: "/icon-logo.svg",
    apple: "/icon-logo.svg",
    shortcut: "/icon-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${titleFont.variable} ${bodyFont.variable} ${monoFont.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
