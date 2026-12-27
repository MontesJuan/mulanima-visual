import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/nosotros"].map((r) => ({ url: `https://www.juanfmontes.com${r}` }));
}
