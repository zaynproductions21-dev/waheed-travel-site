import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Travel Insurance UK - Clear Policies & Fast Claims | Wire Travel",
  // TODO(client): confirm FCA FRN before restoring an FCA regulatory claim
  description:
    "Get travel insurance that actually makes sense. Crystal-clear policies, 48-hour claims promise, specialist Hajj/Umrah cover. Quote in 60 seconds.",
  keywords: [
    "travel insurance UK",
    "family travel insurance",
    "hajj travel insurance",
    "best travel insurance UK",
    "umrah travel insurance",
    "annual travel insurance",
    "single trip travel insurance",
  ],
  openGraph: {
    title: "Travel Insurance UK - Clear Policies & Fast Claims | Wire Travel",
    description:
      "Get travel insurance that actually makes sense. Crystal-clear policies, 48-hour claims promise, specialist Hajj/Umrah cover. Quote in 60 seconds.",
    type: "website",
    locale: "en_GB",
    siteName: "Wire Travel",
  },
  twitter: {
    card: "summary_large_image",
    title: "Travel Insurance UK - Clear Policies & Fast Claims | Wire Travel",
    description:
      "Get travel insurance that actually makes sense. Crystal-clear policies, 48-hour claims promise, specialist Hajj/Umrah cover.",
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
    <html lang="en" className={`${inter.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
