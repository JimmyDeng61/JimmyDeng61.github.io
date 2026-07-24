/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  ...(isGitHubPages
    ? {
        output: "export",
        distDir: "out",
      }
    : {}),
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
};

export default nextConfig;
