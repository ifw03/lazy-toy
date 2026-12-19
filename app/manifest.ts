import type { MetadataRoute } from "next";

// add to home screen
export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Lazy Toy",
        short_name: "Lazy Toy",
        description: "Host parties and get tickets from your phone",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#4a148c",
        icons: [
            { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
        ],
    };
}
