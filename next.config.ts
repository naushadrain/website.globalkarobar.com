import NextPWA from "next-pwa";

const withPWA = NextPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
});

const nextConfig = {
  reactStrictMode: true,

  // 👇 This fixes the TypeScript error
  output: "standalone" as const,

  images: {
    domains: [
      "globalkarobar.com.np",
      "images.unsplash.com",
      "plus.unsplash.com",
      "minio.esqroll.com"
    ],
  },

  // Required for Next.js 16
  turbopack: {},

  // Allows next-pwa to use webpack without breaking Turbopack
  experimental: {
    webpackBuildWorker: true,
  },
};

export default withPWA(nextConfig);
