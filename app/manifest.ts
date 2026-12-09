import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "Web Motion",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#050816",
    theme_color: "#050816",
    icons: [
      { src: "/brand/webmotion-app-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/webmotion-app-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/ios-icon-1024.png", sizes: "1024x1024", type: "image/png", purpose: "maskable" },
    ],
  };
}
