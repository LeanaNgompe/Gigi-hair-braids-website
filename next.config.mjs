/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'gigi-hair-braids.vercel.app', // Placeholder
      },
       {
        protocol: 'https',
        hostname: '*.supabase.co', // Supabase storage
      },
    ],
  },
};

export default nextConfig;
