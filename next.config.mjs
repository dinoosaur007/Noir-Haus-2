/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["192.168.68.111"],
  images: {
    formats: ["image/avif", "image/webp"]
  }
};

export default nextConfig;
