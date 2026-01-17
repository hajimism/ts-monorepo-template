import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  transpilePackages: ['@ckda-cms/core', 'api'],
}

export default nextConfig
