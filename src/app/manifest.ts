import type { MetadataRoute } from "next";

import { BRAND_INFO, SEO_METADATA } from "@/data/site-content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BRAND_INFO.name,
    short_name: "Glorvia",
    description: SEO_METADATA.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAFA",
    theme_color: "#FAFAFA",
    lang: "fr",
    icons: [
      {
        src: "/icon.png",
        sizes: "any",
        type: "image/png",
      },
      {
        src: "/images/Logos/glorvia-mark.png",
        sizes: "897x1196",
        type: "image/png",
      },
    ],
  };
}
