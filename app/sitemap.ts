import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { getAllDocuments } from "@/data/documents";
import { getAllManuals } from "@/data/manuals";
import { getAllNews } from "@/data/news";
import { getAllPortfolio } from "@/data/portfolio";
import { getAllPrMedia } from "@/data/pr-media";
import { getAllServiceForms } from "@/data/service-forms";
import { SITE_CONFIG } from "@/data/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const baseUrl = SITE_CONFIG.baseUrl.replace(/\/+$/, "");
  const newsItems = getAllNews();
  const portfolioItems = getAllPortfolio();
  const publicDocuments = getAllDocuments();
  const serviceForms = getAllServiceForms();
  const manuals = getAllManuals();
  const prMediaItems = getAllPrMedia();
  const latestNewsDate = newsItems[0]?.publishedAt ?? "2026-12-09";

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: latestNewsDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: latestNewsDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/team`,
      lastModified: latestNewsDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/news`,
      lastModified: latestNewsDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: latestNewsDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/documents`,
      lastModified: publicDocuments[0]?.publishedAt ?? latestNewsDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/service-forms`,
      lastModified: latestNewsDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/manuals`,
      lastModified: manuals[0]?.publishedAt ?? latestNewsDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/pr-media`,
      lastModified: prMediaItems[0]?.publishedAt ?? latestNewsDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: latestNewsDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/search`,
      lastModified: latestNewsDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/sitemap`,
      lastModified: latestNewsDate,
      changeFrequency: "weekly",
      priority: 0.5,
    },
  ];

  const newsRoutes: MetadataRoute.Sitemap = newsItems.map((item) => ({
    url: `${baseUrl}/news/${item.slug}`,
    lastModified: item.publishedAt,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const portfolioRoutes: MetadataRoute.Sitemap = portfolioItems.map((item) => ({
    url: `${baseUrl}/portfolio/${item.slug}`,
    lastModified: item.publishedAt,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const documentRoutes: MetadataRoute.Sitemap = publicDocuments.map((item) => ({
    url: `${baseUrl}/documents/${item.id}`,
    lastModified: item.publishedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const serviceFormRoutes: MetadataRoute.Sitemap = serviceForms.map((item) => ({
    url: `${baseUrl}/service-forms/${item.id}`,
    lastModified: latestNewsDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const manualRoutes: MetadataRoute.Sitemap = manuals.map((item) => ({
    url: `${baseUrl}/manuals/${item.id}`,
    lastModified: item.publishedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const prMediaRoutes: MetadataRoute.Sitemap = prMediaItems.map((item) => ({
    url: `${baseUrl}/pr-media/${item.id}`,
    lastModified: item.publishedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...newsRoutes,
    ...portfolioRoutes,
    ...documentRoutes,
    ...serviceFormRoutes,
    ...manualRoutes,
    ...prMediaRoutes,
  ];
}
