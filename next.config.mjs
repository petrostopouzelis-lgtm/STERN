/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // /admin image uploads (up to 8 MB each, plus the form text)
    serverActions: { bodySizeLimit: "10mb" },
  },
};

export default nextConfig;
