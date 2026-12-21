import type { NextConfig } from "next";
const cloudflare = process.env.CLOUDFLARE_STATIC_EXPORT === "true";
const config: NextConfig = {
  ...(cloudflare
    ? { output: "export", images: { unoptimized: true } }
    : { async redirects() {
      return [{ source: "/ventures/job-site-gems", destination: "/work/job-site-gems", permanent: true }];
    } }),
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
};
export default config;
