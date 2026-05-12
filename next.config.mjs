/** @type {import('next').NextConfig} */
const nextConfig = {
  // Set OUTPUT_EXPORT=1 for static-export builds (used for preview deploys).
  // Leave unset for normal `next dev` / `next start` / Vercel deployments.
  output: process.env.OUTPUT_EXPORT ? "export" : undefined,
  images: process.env.OUTPUT_EXPORT
    ? { unoptimized: true }
    : {
        remotePatterns: [
          { protocol: "https", hostname: "images.unsplash.com" },
        ],
      },
};

export default nextConfig;
