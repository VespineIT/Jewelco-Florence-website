/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // Existing allowed domains
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },

      // Added domains from your JSON data
      { protocol: 'https', hostname: 'uploads.nationaljeweler.com' },
      { protocol: 'https', hostname: 'www.belljeweler.com' },
      { protocol: 'https', hostname: 'cunninghamjewelers.com' },
      { protocol: 'https', hostname: 'cdn.jewelryimages.net' },
      { protocol: 'https', hostname: 'www.elitejewelers.com' },
      { protocol: 'https', hostname: 'happyjewelers.com' },
      { protocol: 'https', hostname: 'i0.wp.com' },
      { protocol: 'https', hostname: 'www.thekingsjewelers.com' },
      { protocol: 'https', hostname: 'images.squarespace-cdn.com' },
      { protocol: 'https', hostname: 'www.cooperfinejewelers.com' },
      { protocol: 'https', hostname: 'noahsfinejewelry.com' },
      { protocol: 'https', hostname: 'revolutionwatch.com' },
      { protocol: 'https', hostname: 'img.drz.lazcdn.com' },
      { protocol: 'https', hostname: 'n.nordstrommedia.com' },
      { protocol: 'https', hostname: 'www.chamathkajewellers.lk' },
      { protocol: 'https', hostname: 'www.rajajewellers.com' },
      { protocol: 'https', hostname: 'www.swarnamahal.lk' },
      { protocol: 'https', hostname: 'm.media-amazon.com' },
      { protocol: 'https', hostname: 'chalmersjewelers.com' },
      { protocol: 'https', hostname: 'www.brides.com' },
      { protocol: 'https', hostname: 'jewelrydesigns.com' },
      { protocol: 'https', hostname: 'www.mygemologist.com' },
    ],
  },
};

module.exports = nextConfig;
