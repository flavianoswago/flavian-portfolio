import { studioInfo } from "@/app/siteConfig";

const configuredSiteUrl = process.env.SITE_URL?.trim();
export const siteOrigin = configuredSiteUrl ? new URL(configuredSiteUrl).origin : "";

export function createPageMetadata({ title, description, path }) {
  const canonical = siteOrigin ? siteOrigin + path : undefined;
  const socialImage = siteOrigin ? siteOrigin + "/icons/icon-512.png" : undefined;

  return {
    title,
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      type: "website",
      siteName: studioInfo.name,
      title,
      description,
      ...(canonical ? { url: canonical } : {}),
      ...(socialImage ? {
        images: [{ url: socialImage, width: 512, height: 512, alt: studioInfo.name + " brand icon" }],
      } : {}),
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title,
      description,
      ...(socialImage ? { images: [socialImage] } : {}),
    },
  };
}
