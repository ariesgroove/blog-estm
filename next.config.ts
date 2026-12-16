import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the project's concise pedagogical AGENTS.md under explicit control.
  agentRules: false,
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
