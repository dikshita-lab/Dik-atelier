/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Set NEXT_IMAGE_UNOPTIMIZED=1 to load images straight from their host
    // (useful if the server can't reach the image host while developing).
    unoptimized: process.env.NEXT_IMAGE_UNOPTIMIZED === "1",
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
