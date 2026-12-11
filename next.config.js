/** @type {import('next').NextConfig} */
// Static export, served by nginx from /opt/proetsin on the own server.
// Security headers (nosniff, X-Frame-Options, XSS, Referrer-Policy) are set in the nginx vhost.
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
};

module.exports = nextConfig;
