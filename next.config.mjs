
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { config } = require('dotenv');

config();

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  output: process.env.DOCKER_BUILD === '1' ? 'standalone' : undefined,
  poweredByHeader: false,
  transpilePackages: [],
  experimental: {
    serverComponentsExternalPackages: ['@react-pdf/renderer', 'pdf-parse', 'pdfjs-dist']
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals = [...config.externals, '@react-pdf/renderer', 'pdf-parse', 'pdfjs-dist'];
    }
    config.resolve.alias = {
      ...config.resolve.alias,
      canvas: false,
      encoding: false,
    };
    return config;
  },
  typescript: {
    // Type errors have hidden real defects here before, and `tsc --noEmit`
    // is currently clean, so the build fails on them again.
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // jobsdart.veltria.in is the canonical host. If the old domains still point
  // at this deployment, send them there with a permanent (308) redirect so
  // search engines transfer ranking signals instead of indexing duplicates.
  async redirects() {
    return ['jobsdart.in', 'www.jobsdart.in'].map((host) => ({
      source: '/:path*',
      has: [{ type: 'host', value: host }],
      destination: 'https://jobsdart.veltria.in/:path*',
      permanent: true,
    }));
  },
  async headers() {
    // Signed-in, transactional and admin surfaces. robots.txt already asks
    // crawlers to skip them; this header keeps them out of the index even when
    // a URL is discovered through an external link.
    const privatePaths = [
      '/admin/:path*', '/profile/:path*', '/applications/:path*', '/dashboard/:path*',
      '/messages/:path*', '/notifications/:path*', '/onboarding/:path*', '/auth/:path*',
      '/feedback/:path*', '/rewards/:path*', '/jobseeker/:path*', '/jobs/post/:path*',
      '/jobs/edit/:path*', '/jobs/saved/:path*', '/company/payment/:path*',
      '/company/jobs/:path*', '/communities/admin/:path*', '/network-error', '/offline',
      '/api/:path*',
    ];
    return [
      ...privatePaths.map((source) => ({
        source,
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      })),
      {
        // Apply security headers to all routes
        source: "/:path*",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests" }
        ]
      },
      {
        // Matching all API routes for CORS
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" },
          { key: "Access-Control-Allow-Origin", value: process.env.NEXT_PUBLIC_APP_URL || "https://jobsdart.veltria.in" },
          { key: "Access-Control-Allow-Methods", value: "GET,OPTIONS,PATCH,DELETE,POST,PUT" },
          { key: "Access-Control-Allow-Headers", value: "Authorization, X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version" },
        ]
      }
    ]
  },
};

export default nextConfig;
