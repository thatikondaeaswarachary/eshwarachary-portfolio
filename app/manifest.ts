import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Eshwarachary Thatikonda",
    short_name: "Eshwarachary",
    description:
      "Founder of EHBVS Solutions. AI/ML, Full Stack, Python, SQL, and Android Engineering.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/assets/me.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
