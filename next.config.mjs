/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    swcPlugins: [
      ["next-superjson-plugin", {}]
    ]
  },

  output: "standalone"

};

export default nextConfig;
