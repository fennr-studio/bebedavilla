/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // All photos are served locally from /public/img.
    // Cache optimized variants for 31 days so repeat views skip re-encoding.
    minimumCacheTTL: 2678400,
    formats: ['image/webp'],
  },
};

export default nextConfig;
