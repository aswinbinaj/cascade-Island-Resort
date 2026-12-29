import type { MetadataRoute } from "next";
import { ACCOMMODATIONS } from "@/data/accommodations";
import { MENU_CATEGORIES } from "@/data/menus";
import { EXPERIENCES } from "@/data/experiences";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://cascadeisland.example";
  const staticRoutes = [
    "",
    "/about",
    "/stay",
    "/dining",
    "/menus",
    "/experiences",
    "/facilities",
    "/gallery",
    "/events",
    "/offers",
    "/booking",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
    "/cancellation-policy",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  ACCOMMODATIONS.forEach((a) =>
    entries.push({ url: `${baseUrl}/stay/${a.slug}`, changeFrequency: "monthly", priority: 0.85 })
  );
  MENU_CATEGORIES.forEach((m) =>
    entries.push({ url: `${baseUrl}/menus/${m.slug}`, changeFrequency: "monthly", priority: 0.7 })
  );
  EXPERIENCES.forEach((e) =>
    entries.push({ url: `${baseUrl}/experiences/${e.slug}`, changeFrequency: "monthly", priority: 0.75 })
  );

  return entries;
}
