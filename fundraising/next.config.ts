import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  outputFileTracingRoot: root,
  eslint: { ignoreDuringBuilds: true },
  serverExternalPackages: ["unpdf"],
};

export default nextConfig;
