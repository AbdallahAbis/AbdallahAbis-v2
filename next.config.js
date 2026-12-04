const { withPlaiceholder } = require("@plaiceholder/next");

module.exports = withPlaiceholder({
  // Fully static site: `next build` writes plain files to out/, served by
  // Cloudflare Workers static assets (see wrangler.jsonc).
  output: "export",
  // No image optimization server on a static host; photos are pre-sized.
  images: { unoptimized: true },

  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },

  crossOrigin: "anonymous",
});
