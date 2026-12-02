/** @type {import('next').NextConfig} */
const nextConfig = {
  // O pacote "geist" usa next/font/local e precisa passar pelo compilador do Next.
  transpilePackages: ["geist"],
  // Páginas removidas que ainda podem estar em buscadores.
  async redirects() {
    return [
      {
        source: "/projects/adote-um-pet",
        destination: "/projects",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
