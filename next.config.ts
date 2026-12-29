import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.VERCEL ? {} : { output: "standalone" }),

  // "আমি Next.js" — এই তথ্য বাইরে দেখাবে না
  poweredByHeader: false,

  // ফাইল ছোট করে পাঠাও → দ্রুত লোড
  compress: true,

  // ছবি আধুনিক ফরম্যাটে (AVIF/WebP) দাও → হালকা + দ্রুত
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // প্রোডাকশন bundle থেকে console.log/warn/debug সরাও (error রাখো)
  // → bundle ছোট + client-এ debug leak নেই
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },

  // নিরাপত্তার তালা — সব পেজে
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net; worker-src 'self' blob:; font-src 'self' data: https://cdn.jsdelivr.net; img-src 'self' data: https: blob:; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; connect-src 'self' https://ce.judge0.com https://cdn.jsdelivr.net; object-src 'none'; base-uri 'self'; form-action 'self';",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
