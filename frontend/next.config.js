/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    domains: ['localhost', process.env.NEXT_PUBLIC_API_URL?.replace('http://', '').replace('https://', '') || ''],
  },
  i18n: {
    locales: ['en', 'zh', 'es', 'ar'],
    defaultLocale: 'en',
  },
  // Completely disable Fast Refresh/HMR
  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      // Disable file watching completely
      config.watchOptions = {
        ignored: ['**/*'], // Ignore all file changes
      }
      // Disable HMR
      config.plugins = config.plugins.filter(
        plugin => plugin.constructor.name !== 'HotModuleReplacementPlugin'
      )
    }
    return config
  },
}

module.exports = nextConfig
