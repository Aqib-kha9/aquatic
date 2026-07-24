import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AQUATIC Nature Pvt. Ltd.",
    short_name: "AQUATIC Nature",
    description: "Sustaining Nature, Empowering Tomorrow - Fisheries, Aquaculture, and Agricultural Solutions",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0369a1",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
