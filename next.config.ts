import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    // An empty duplicate page that was live on the old site.
    return [{ source: "/projects/yamaDB", destination: "/projects/0yamldb", permanent: true }];
  },
};

export default config;
