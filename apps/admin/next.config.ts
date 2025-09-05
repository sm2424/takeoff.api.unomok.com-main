import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    domains: [
      'rosterbees-public-bucket.s3.ca-central-1.amazonaws.com',
      'buildplanai-public-bucket.s3.eu-north-1.amazonaws.com',
      'mok-one.s3.ap-south-1.amazonaws.com',
    ],
    unoptimized: true,
  },
};

export default nextConfig;
