import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Events now live on the Get involved page.
  redirects() {
    return [{ source: "/events", destination: "/get-involved#events", permanent: false }];
  },
  experimental: {
    // Resume uploads on /jobs: 4 MB file plus form overhead, under Vercel's 4.5 MB cap.
    serverActions: { bodySizeLimit: "4.4mb" },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
