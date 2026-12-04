import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // This folder is the whole website; the Mac app lives in the folder above with its own packages.
  turbopack: { root: dirname(fileURLToPath(import.meta.url)) },
};

export default nextConfig;
