import { MetadataRoute } from "next";
import { WORKS } from "@/data/workData";
import fs from "fs";
import path from "path";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://titasghosh.com";

  // Static routes
  const staticRoutes = [
    "",
    "/about",
    "/contact",
    "/lab",
    "/skills",
    "/view",
    "/work",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dynamic work routes
  const workRoutes = WORKS.map((work: any) => ({
    url: `${baseUrl}/work/${work.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Dynamic view routes (reading the src/contents folder)
  let viewRoutes: MetadataRoute.Sitemap = [];
  try {
    const contentsDir = path.join(process.cwd(), "src/contents");
    if (fs.existsSync(contentsDir)) {
      const filenames = fs.readdirSync(contentsDir);
      viewRoutes = filenames
        .filter((file) => file.endsWith(".mdx"))
        .map((file) => {
          const slug = file.replace(/\.mdx$/, "");
          return {
            url: `${baseUrl}/view/${slug}`,
            lastModified: new Date(),
            changeFrequency: "monthly" as const,
            priority: 0.7,
          };
        });
    }
  } catch (error) {
    console.error("Error reading contents directory for sitemap", error);
  }

  return [...staticRoutes, ...workRoutes, ...viewRoutes];
}
