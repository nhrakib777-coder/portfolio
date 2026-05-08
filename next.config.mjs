/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
     unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },
};

// FOR ES MODULES (.mjs) → USE export default
export default nextConfig;