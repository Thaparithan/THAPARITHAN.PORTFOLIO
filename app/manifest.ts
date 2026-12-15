import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Thangavel Thaparithan (Zynor) — Developer Portfolio",
    short_name: "Zynor",
    description:
      "Full-Stack Software Engineer, Android & AI Tool Developer — ZYNOR CREATION & ZYNOR TECH Vision.",
    start_url: "/",
    display: "standalone",
    background_color: "#050814",
    theme_color: "#050814",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
