import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the project's concise pedagogical AGENTS.md under explicit control.
  agentRules: false,
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    qualities: [75, 90],
  },
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
