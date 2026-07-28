import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /*
     * All artwork in this project is first-party SVG under /public/images.
     * The optimizer refuses SVG unless explicitly allowed; the CSP below
     * keeps those files sandboxed and script-free.
     */
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    /* No remotePatterns on purpose — the site loads no external images. */
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        /* Fonts are content-hashed by name and never change in place. */
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
