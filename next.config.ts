import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      /* Posts link to /quality/batch-N-results, which has never existed —
         the write-ups live at /blog/batch-N-results. The brief was not to
         change the link targets, so the routes are made to resolve instead
         of the copy being rewritten. Permanent, so the redirects are cached
         and search engines consolidate on the real URLs.

         If /quality is ever restructured to host batch write-ups directly,
         delete these and the links keep working. */
      {
        source: "/quality/batch-12-results",
        destination: "/blog/batch-12-results",
        permanent: true,
      },
      {
        source: "/quality/batch-14-results",
        destination: "/blog/batch-14-results",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
