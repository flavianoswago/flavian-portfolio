import { siteOrigin } from "@/app/seo";

const publicPaths = ["/", "/projects", "/quote", "/contact"];

export default function sitemap() {
  if (!siteOrigin) return [];
  return publicPaths.map((path) => ({ url: siteOrigin + path }));
}
