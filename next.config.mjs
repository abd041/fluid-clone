/** @type {import('next').NextConfig} */
const nextConfig = {
  /**
   * Stable defaults only — no `experimental.*` or `turbopack` overrides.
   * Custom `turbopack.root` + `optimizePackageImports` can stress Turbopack’s
   * task graph (tokio / “Every task must have a task type” panics on some setups).
   */
  images: {
    /* Homepage assets: `public/images/homepage` (npm run sync:homepage-images). */
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
