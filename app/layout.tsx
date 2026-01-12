import type { Metadata } from "next";
import { Space_Grotesk, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DELXAS | AI Forex Trading & Education Platform",
  description: "Precision trading meets automated intelligence. Master forex with our 6-week accelerator, private mentorship, and hands-on training programs.",
  keywords: ["forex trading", "AI trading", "trading education", "smart money", "prop firm prep"],
  authors: [{ name: "DELXAS" }],
  openGraph: {
    title: "DELXAS | AI Forex Trading",
    description: "Precision trading meets automated intelligence.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "DELXAS | AI Forex Trading",
    description: "Precision trading meets automated intelligence.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
