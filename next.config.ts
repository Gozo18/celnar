import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Next jinak posílá <title>, canonical a robots až do <body> (streamování
  // metadat) a Google canonical mimo <head> ignoruje. Platí pro všechny klienty.
  htmlLimitedBots: /.*/,
  images: {
    // Fotky produktů se nemění → dlouhá cache, méně re-validací/transformací.
    minimumCacheTTL: 31536000,
    formats: ["image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "utfs.io",
        port: "",
      },
    ],
  },
}

export default nextConfig
