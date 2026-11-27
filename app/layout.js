import "./globals.css";
import PWAClient from "@/components/PWAClient";
import { contactInfo, studioInfo } from "@/app/siteConfig";
import { createPageMetadata, siteOrigin } from "@/app/seo";

const homeDescription = "F.O. Digital Studio builds websites, web applications, dashboards and software solutions, with digital skills training and IT support for people and organisations.";

export const metadata = {
  ...createPageMetadata({ title: "F.O. Digital Studio | Website Development & Digital Solutions", description: homeDescription, path: "/" }),
  applicationName: studioInfo.name,
  appleWebApp: {
    capable: true,
    title: "F.O. Studio",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: studioInfo.name, description: studioInfo.description, email: contactInfo.email, telephone: contactInfo.whatsapp, areaServed: { "@type": "Country", name: contactInfo.country }, ...(siteOrigin ? { url: siteOrigin, logo: siteOrigin + "/icons/icon-512.png" } : {}) },
    { "@type": "WebSite", name: studioInfo.name, description: homeDescription, ...(siteOrigin ? { url: siteOrigin } : {}) },
  ],
};

export const viewport = {
  themeColor: "#101827",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><PWAClient />{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} /></body>
    </html>
  );
}
