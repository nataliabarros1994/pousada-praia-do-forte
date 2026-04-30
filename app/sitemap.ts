import type { MetadataRoute } from "next";
import { siteConfig } from "@/components/site-config";
import { posts } from "@/lib/posts";
import { quartos } from "@/lib/quartos";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const estaticas = [
    "/",
    "/quartos",
    "/pacotes",
    "/galeria",
    "/avaliacoes",
    "/blog",
    "/sobre",
    "/contato",
    "/reservas",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));

  const dinamicas = [
    ...quartos.map((q) => ({
      url: `${base}/quartos/${q.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(p.data),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  return [...estaticas, ...dinamicas];
}
