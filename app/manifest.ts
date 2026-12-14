import type { MetadataRoute } from "next";



export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Avante CRM",
    short_name: "Avante CRM",
    description: "CRM de prospecção, fluxo e metas",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
