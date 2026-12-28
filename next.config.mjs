const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: "/natasha-pandey-portfolio.jpg",
        destination: "/opengraph-image",
      },
      { source: "/icon.svg", destination: "/images/icon.svg" },
      { source: "/work-samples/:id.webp", destination: "/images/:id.webp" },
    ];
  },
  images: {
    deviceSizes: [320, 384, 480, 640, 750, 828, 1080, 1200, 1440, 1920, 2560],
    imageSizes: [64, 96, 128, 160, 192, 256],
  },
};
export default nextConfig;
