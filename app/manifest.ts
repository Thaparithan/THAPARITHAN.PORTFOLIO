import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Thangavel Thaparithan — Software Engineer",
    short_name: "Thaparithan",
    description:
      "Software engineering portfolio of Thangavel Thaparithan (Zynor) — full-stack web, native Android, and applied AI tools.",
    start_url: "/",
    display: "standalone",
    background_color: "#09090B",
    theme_color: "#09090B",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
