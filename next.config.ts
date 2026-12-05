import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      ...["2", "3", "4", "10", "11", "12", "13"].map((version) => ({
        source: `/barberox${version}/:path*`,
        destination: "/barberox",
        permanent: false,
      })),
      {
        source: "/barberox/contador/:path*",
        destination: "/barberox",
        permanent: false,
      },
      {
        source: "/barberox/instagram/:path*",
        destination: "/barberox",
        permanent: false,
      },
      {
        source: "/contenido/:path*",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
