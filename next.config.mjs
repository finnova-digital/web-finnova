/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/uploads/:path*',
        destination: 'https://api.raicesproject.eu/uploads/:path*',
      },
    ];
  },
  async redirects() {
    return [
      // Old WordPress URL pattern: /slug/ → /noticias/slug
      // We handle this via a catch-all redirect in nginx instead
    ];
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'finnova.eu',     pathname: '/**' },
      { protocol: 'https', hostname: 'www.finnova.eu', pathname: '/**' },
      { protocol: 'http',  hostname: 'finnova.eu',     pathname: '/**' },
      { protocol: 'http',  hostname: 'www.finnova.eu', pathname: '/**' },
      { protocol: 'https', hostname: 'ff-1.finnova.eu', pathname: '/**' },
      { protocol: 'http',  hostname: 'ff-1.finnova.eu', pathname: '/**' },
      { protocol: 'https', hostname: 'test.finnova.eu', pathname: '/**' },
    ],
  },
};

export default nextConfig;
