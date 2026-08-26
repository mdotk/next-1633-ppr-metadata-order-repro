/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  htmlLimitedBots: /$^/,
};

export default nextConfig;

