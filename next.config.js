/** @type {import('next').NextConfig} */
const nextConfig = {
    // Keep production builds separate from a running development server.
    distDir: process.env.NODE_ENV === 'development' ? 'build/next-dev' : '.next',
    eslint: {
        ignoreDuringBuilds: true,
    },
};

module.exports = nextConfig;
