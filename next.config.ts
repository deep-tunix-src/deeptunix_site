import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit plain HTML/CSS/JS to ./out, which Cloudflare serves directly.
  output: "export",
  // The Next.js image optimizer needs a server, so images are served as-is.
  images: { unoptimized: true },
};

export default nextConfig;
