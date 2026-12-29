import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'upload.wikimedia.org' }, // Wikipedia/Commons
      { protocol: 'https', hostname: 'images.unsplash.com' }, // Wikipedia/Commons
    ],
  },
  // /hr は /probe に統合した（旧 /probe の内容は src/app/_legacy-probe に退避）
  async redirects() {
    return [{ source: '/hr', destination: '/probe', permanent: false }]
  },
  // Your Next.js config here
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
