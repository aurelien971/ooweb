import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The account page became the console. Payments come back to /account?paid=1, and a redirect here keeps the
  // "?paid=1", which the console needs to thank the person and send them back to the app.
  redirects: async () => [
    // The site's first address. Copies of the app and emails from before daytone.ai still open it; whatever follows it in the link comes along.
    { source: "/:path*", has: [{ type: "host", value: "ooweb-eight.vercel.app" }], destination: "https://www.daytone.ai/:path*", permanent: false },
    { source: "/account", destination: "/console", permanent: false },
    // The installer is kept as a release on GitHub; every Download button points here.
    { source: "/downloads/:name(daytone|onlyonce).dmg", destination: "https://github.com/aurelien971/ooweb/releases/latest/download/onlyonce.dmg", permanent: false },
  ],
  // This folder is the whole website; the Mac app lives in the folder above with its own packages.
  turbopack: { root: dirname(fileURLToPath(import.meta.url)) },
};

export default nextConfig;
