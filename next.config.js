/** @type {import('next').NextConfig} */
module.exports = {
  // A stray lockfile higher up the disk would otherwise be picked as the root.
  outputFileTracingRoot: __dirname,
  // Put titles, descriptions and canonical tags in <head> for every visitor.
  // By default Next streams them into <body>, where Google ignores a canonical.
  htmlLimitedBots: /.*/,
  // Send the old Vercel address to the real domain so Google sees one site.
  // /api stays reachable there: a payment webhook may still point at it, and
  // webhooks do not follow redirects.
  async redirects() {
    return [
      {
        source: "/:path((?!api/|_next/).*)",
        has: [{ type: "host", value: "blue-heaven-nine.vercel.app" }],
        destination: "https://www.blueheavenwighub.in/:path",
        permanent: true,
      },
    ];
  },
  images: {
    // Product photos are uploaded through the admin form to Cloudinary.
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
};
