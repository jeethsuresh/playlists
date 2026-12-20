import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@playlists/shared", "@playlists/db"],
  output: "standalone",
  env: { RELEASE_DATE: new Date().toISOString().slice(0, 10) },
};

export default nextConfig;
