/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'armpremiumpainting.com', pathname: '/wp-content/uploads/**' },
    ],
  },

  async redirects() {
    // Preserve link equity from the WordPress date-based blog URLs.
    const legacyPosts = [
      ['/2026/06/16/5-signs-its-time-to-repaint-your-home-in-southern-maryland', '/news-updates/5-signs-its-time-to-repaint-your-home-in-southern-maryland'],
      ['/2026/07/30/painting-drywall-faq', '/news-updates/painting-and-drywall-faq'],
      ['/2026/07/07/interior-painting-in-upper-marlboro-md-a-fresh-flawless-finish', '/news-updates/interior-painting-upper-marlboro-md'],
      ['/2026/06/25/interior-painting-millersville-md', '/news-updates/interior-painting-millersville-md'],
      ['/2026/06/18/exterior-painting-transformation-upper-marlboro-md', '/news-updates/exterior-painting-upper-marlboro-md'],
      ['/2026/07/23/exterior-staining-upper-marlboro-md', '/news-updates/exterior-staining-upper-marlboro-md'],
      ['/2026/07/16/siding-sealing-staining-odenton-md', '/news-updates/siding-sealing-and-staining-odenton-md'],
      ['/2026/07/15/deck-refinishing-in-crofton-md-bringing-an-outdoor-space-back-to-life', '/news-updates/deck-refinishing-crofton-md'],
      ['/2026/07/21/vaulted-ceiling-drywall-repair-door-painting-upper-marlboro-review', '/news-updates/vaulted-ceiling-drywall-repair-upper-marlboro'],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));

    return [
      ...legacyPosts,
      { source: '/areas', destination: '/service-areas', permanent: true },
      { source: '/our-work', destination: '/gallery', permanent: true },
      { source: '/contact', destination: '/contact-us', permanent: true },
      { source: '/services', destination: '/our-services', permanent: true },
      { source: '/blog', destination: '/news-updates', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};
export default nextConfig;
