import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  /* `next dev` writes AGENTS.md and CLAUDE.md into the repo root on every
     start; this project does not use them. */
  agentRules: false,
  poweredByHeader: false,
  images: {
    // Serve /public images as they are: Vercel image optimisation is a paid allowance on the Hobby plan
    // and answers 402 once it is used up, which leaves every next/image blank.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/videos/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          /* Camera and location off; the microphone only for this site and
             the SuperMIA voice widget (an iframe from alpha.supermia.ai).
             `self` must be listed as well: a page can only delegate a
             feature to an iframe that it holds itself. */
          {
            key: "Permissions-Policy",
            value: 'camera=(), microphone=(self "https://alpha.supermia.ai"), geolocation=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
