import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Irisale 2.0 - Open Islamic Library",
    short_name: "Irisale",
    description: "Free access to Islamic knowledge, books, and audiobooks",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#06684a",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
