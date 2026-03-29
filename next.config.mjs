/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "randomuser.me",
        // pathname: "/api/portraits/**",
      },
    ],
    // legacy fallback domains option:
    // domains: ["randomuser.me"],
  },
};

export default nextConfig;
