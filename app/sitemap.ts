import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/analise-de-contratos", "/tutorbiblia"].map((caminho) => ({
    url: `${site.url}${caminho}`,
  }));
}
