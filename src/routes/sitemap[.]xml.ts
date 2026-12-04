import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { categories } from "@/lib/products";
import { getStore } from "@/lib/store.functions";
import { posts } from "@/lib/blog";

// TODO: replace with your project URL once a project name or custom domain is set.
const BASE_URL = "";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const { products } = await getStore();
        const today = new Date().toISOString().split("T")[0];

        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0", lastmod: today },
          { path: "/shop", changefreq: "daily", priority: "0.9", lastmod: today },
          { path: "/about", changefreq: "monthly", priority: "0.5", lastmod: today },
          { path: "/contact", changefreq: "monthly", priority: "0.5", lastmod: today },
          { path: "/size-guide", changefreq: "monthly", priority: "0.5", lastmod: today },
          { path: "/shipping", changefreq: "monthly", priority: "0.5", lastmod: today },
          { path: "/returns", changefreq: "monthly", priority: "0.4", lastmod: today },
          { path: "/faq", changefreq: "monthly", priority: "0.5", lastmod: today },
          { path: "/privacy", changefreq: "yearly", priority: "0.2", lastmod: today },
          { path: "/terms", changefreq: "yearly", priority: "0.2", lastmod: today },
          { path: "/track", changefreq: "monthly", priority: "0.5", lastmod: today },
          { path: "/blog", changefreq: "weekly", priority: "0.6", lastmod: today },
          ...categories.map((c) => ({ path: `/shop?category=${encodeURIComponent(c)}`, changefreq: "weekly" as const, priority: "0.8", lastmod: today })),
          ...products.map((p) => ({ path: `/products/${p.id}`, changefreq: "weekly" as const, priority: "0.7", lastmod: today })),
          ...posts.map((p) => ({ path: `/blog/${p.slug}`, changefreq: "monthly" as const, priority: "0.6", lastmod: p.date })),
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
