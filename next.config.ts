import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow external images
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
    ],
    // Next.js will auto-convert to these formats when the browser supports them
    formats: ["image/avif", "image/webp"],
    // Optimized device width breakpoints for responsive images
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560],
    // 75 for photographs; 90 for brand decks and artwork with fine type
    qualities: [75, 90],
    // Smaller image widths for the `sizes` prop
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Reduce quality slightly for faster loads (default is 75)
    minimumCacheTTL: 60 * 60 * 24 * 30, // cache optimized images for 30 days
  },
  // Enable gzip/brotli compression
  compress: true,
  // Improve production performance
  reactStrictMode: true,
  // PoweredBy header removal (minor security/perf)
  poweredByHeader: false,
  // Services and the old catalogue were merged into /work; keep old links alive.
  async redirects() {
    return [
      { source: "/services", destination: "/work", permanent: true },
      { source: "/services/:slug", destination: "/work/:slug", permanent: true },
      { source: "/portfolio", destination: "/work", permanent: true },
    ];
  },
};

export default nextConfig;
