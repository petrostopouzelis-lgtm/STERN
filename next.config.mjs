import { PHASE_PRODUCTION_BUILD } from "next/constants.js";

/**
 * Two ways to build, from the same pages:
 *
 *  - Node (`next dev`, `next build` + `next start`): all three sites from one
 *    server, proxy.node.js picks the company by domain, /admin is app/admin.
 *  - Static (NEXT_PUBLIC_BRAND=frankfurt|offenbach|rodgau while building): one
 *    company's site as plain files for PHP hosting without Node. .htaccess does
 *    the proxy's job and hosting/ has the PHP admin and content API.
 *    See docs/php-hosting.md; scripts/build-static.mjs puts the folder together.
 *
 * Route files ending in .node.js (proxy, /admin, the uploads route, the post
 * pages) are only in the Node build, those ending in .static.js only in the static
 * one (pageExtensions).
 */

const nodeConfig = {
  pageExtensions: ["node.js", "js"],
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // /admin image uploads (up to 8 MB each, plus the form text)
    serverActions: { bodySizeLimit: "10mb" },
  },
};

const staticConfig = {
  output: "export",
  images: { unoptimized: true },
  pageExtensions: ["static.js", "js"],
  // read through lib/static-export.js
  env: { NEXT_PUBLIC_STATIC_EXPORT: "1" },
  turbopack: {
    resolveAlias: {
      // no data/ folder and no cached functions: content comes from /api/content.php
      "@/lib/store": "./lib/store.static.js",
      // public addresses differ from the folders under app/, which only a server
      // can tell the client router, so links load the next page in full
      "next/link": "./components/StaticLink/StaticLink.js",
    },
  },
};

/** @type {(phase: string) => import('next').NextConfig} */
export default function config(phase) {
  // an unknown company stops the build in app/[site]/[lang]/layout.js
  return phase === PHASE_PRODUCTION_BUILD && process.env.NEXT_PUBLIC_BRAND ? staticConfig : nodeConfig;
}
