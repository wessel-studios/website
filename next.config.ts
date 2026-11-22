import type { NextConfig } from "next";
const config: NextConfig = {
  async redirects() {
    return [{ source: "/ventures/job-site-gems", destination: "/work/job-site-gems", permanent: true }];
  },
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
};
export default config;
