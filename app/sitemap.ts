import { getBlogPosts } from "app/blog/utils";
import { apps } from "app/data/apps";

export const baseUrl = "https://teamdrs.co";

export default async function sitemap() {
  let blogs = getBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  let appRoutes = apps.map((app) => ({
    url: `${baseUrl}/apps/${app.slug}`,
    lastModified: new Date().toISOString().split("T")[0],
  }));

  let routes = ["", "/about", "/apps"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split("T")[0],
  }));

  return [...routes, ...blogs, ...appRoutes];
}
