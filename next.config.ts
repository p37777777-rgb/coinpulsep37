import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    experimental: {
        instrumentationHook: true,
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "assets.coingecko.com",
            },
            {
                protocol: "https",
                hostname: "coin.images.coingecko.com",
            },
        ],
    },
};

export default nextConfig;
