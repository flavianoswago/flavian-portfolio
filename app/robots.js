import { siteOrigin } from "@/app/seo";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(siteOrigin ? { sitemap: siteOrigin + "/sitemap.xml" } : {}),
  };
}
