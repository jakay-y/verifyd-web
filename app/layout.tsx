import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://verifyd.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Verifyd — Verify before you trust",
  description:
    "Instantly check whether a product is registered with NAFDAC. Scan or type the registration number and know in seconds — free, no sign-up.",
  keywords: [
    "NAFDAC",
    "product verification",
    "verify NAFDAC number",
    "fake drugs Nigeria",
    "Verifyd",
  ],
  openGraph: {
    title: "Verifyd — Verify before you trust",
    description:
      "Check any NAFDAC-registered product in seconds — free, no sign-up.",
    url: SITE_URL,
    siteName: "Verifyd",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Verifyd — Verify before you trust",
    description:
      "Check any NAFDAC-registered product in seconds — free, no sign-up.",
  },
  icons: {
    icon: "/logo/mark.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1A5C2E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
