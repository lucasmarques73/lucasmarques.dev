/** @type {import('next').NextConfig} */
const nextConfig = {
  // O pacote "geist" usa next/font/local e precisa passar pelo compilador do Next.
  transpilePackages: ["geist"],
};

export default nextConfig;
