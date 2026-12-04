import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { getBlogs } from "@/lib/get-blogs";
import { siteConfig } from "@/lib/site";

const staticRoutes = [
  "",
  "/about",
  "/services",
  "/portfolio",
  "/blog",
  "/charity-digital-support-staffordshire",
  "/faq",
  "/contact",
  "/stoke-on-trent",
  "/staffordshire",
  "/north-staffordshire",
  "/privacy",
  "/terms",
  "/cookies",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const routes = [
    ...staticRoutes,
    ...services.map((service) => `/services/${service.slug}`),
  ];

  const pages: MetadataRoute.Sitemap = routes.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    changeFrequency: path === "" || path === "/blog" ? "weekly" : "monthly",
    priority:
      path === ""
        ? 1
        : path === "/blog" || path === "/services"
          ? 0.8
          : path.startsWith("/services/")
            ? 0.7
            : 0.6,
  }));

  const blogs = await getBlogs();
  const blogPages: MetadataRoute.Sitemap = blogs.map((blog) => ({
    url: `${siteConfig.url}/blog/${blog.slug}`,
    lastModified: new Date(blog.updated_at || blog.created_at),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...pages, ...blogPages];
}
