import type { NextConfig } from "next";
import { erdForgeApp, site, tools } from "./lib/site";

const escapeDots = (host: string) => host.replaceAll('.', '\\.');
const hosts = (names: string[]) => `(${names.map(escapeDots).join('|')})`;
const toolHosts = tools.map((tool) => tool.host);
const onToolHost = [{ type: 'host' as const, value: hosts(toolHosts) }];

const nextConfig: NextConfig = {
  // Our own server runs this folder alone, without node_modules. Vercel makes its own.
  output: process.env.VERCEL ? undefined : 'standalone',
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
  // Each tool lives on its own subdomain; its pages sit under tool.path in app/ and lose that prefix there.
  async rewrites() {
    return {
      beforeFiles: tools.flatMap((tool) =>
        [...tool.pages, '/sitemap.xml'].map((page) => ({
          source: page || '/',
          has: [{ type: 'host' as const, value: escapeDots(tool.host) }],
          destination: `${tool.path}${page}`,
        })),
      ),
      afterFiles: [],
      fallback: [],
    };
  },
  // Every rule names our real hosts, so localhost and preview addresses still open /tools/... directly.
  async redirects() {
    return [
      // The app keeps diagrams in the browser per address, so it must always open on www.
      {
        source: '/tools/erd-forge/app/:path*',
        has: onToolHost,
        destination: `${erdForgeApp}:path*`,
        permanent: false,
      },
      {
        source: '/app/:path*',
        has: [{ type: 'host', value: 'erd-forge\\.forbiddenai\\.in' }],
        destination: `${erdForgeApp}:path*`,
        permanent: false,
      },
      // Redirect bare /tools/erd-forge/app to the index.html
      {
        source: '/tools/erd-forge/app',
        destination: '/tools/erd-forge/app/index.html',
        permanent: false,
      },
      // The old /tools/... addresses, on www or by mistake on a subdomain.
      ...tools.flatMap((tool) =>
        tool.pages.map((page) => ({
          source: `${tool.path}${page}`,
          has: [{ type: 'host' as const, value: hosts(['www.forbiddenai.in', ...toolHosts]) }],
          destination: `${tool.href}${page || '/'}`,
          permanent: true,
        })),
      ),
      // Studio pages belong to www. Temporary, so a tool can have its own /privacy or /contact later.
      {
        source: '/:page(tools|services|approach|about|contact|privacy|llms\\.txt)',
        has: onToolHost,
        destination: `${site.url}/:page`,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
