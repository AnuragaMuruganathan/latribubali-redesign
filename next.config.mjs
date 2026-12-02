const nextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  async headers() {
    const immutable = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
    return [
      { source: '/images/:path*', headers: immutable },
      { source: '/fonts/:path*', headers: immutable },
    ];
  },
};

export default nextConfig;
