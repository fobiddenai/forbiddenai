import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets Next infer the project folder even when other lockfiles sit above it.
  turbopack: { root: __dirname },
  async headers() {
    return [
      {
        source: '/:folder(shots|brand|icons)/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
      },
      {
        source: '/((?!tools/erd-forge/app).*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      {
        // COEP/COOP only for the Vite SPA sub-path (wa-sqlite OPFS requirement).
        // The SSR landing page at /tools/erd-forge has NO COEP — Analytics works there.
        source: '/tools/erd-forge/app/:path*',
        headers: [
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Cross-Origin-Embedder-Policy', value: 'require-corp' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
  // Each tool can have its own subdomain. The canonical address stays on www, so search engines see one page.
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', has: [{ type: 'host', value: 'vanik.forbiddenai.in' }], destination: '/tools/vanik' },
        { source: '/', has: [{ type: 'host', value: 'erd-forge.forbiddenai.in' }], destination: '/tools/erd-forge' },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      // The app keeps diagrams in the browser per address, so it must always open on www.
      {
        source: '/tools/erd-forge/app/:path*',
        has: [{ type: 'host', value: '(vanik|erd-forge)\\.forbiddenai\\.in' }],
        destination: 'https://www.forbiddenai.in/tools/erd-forge/app/:path*',
        permanent: false,
      },
      // Redirect bare /tools/erd-forge/app to the index.html
      {
        source: '/tools/erd-forge/app',
        destination: '/tools/erd-forge/app/index.html',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
