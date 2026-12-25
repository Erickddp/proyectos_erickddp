import type { NextConfig } from "next";

// Este sitio se mudó a erickddp.com/proyectos (repo eddp-contabilidad-web). Solo redirige.
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/historial/:slug", destination: "https://erickddp.com/proyectos/historial/:slug", permanent: true },
      { source: "/:path((?!_next/).*)", destination: "https://erickddp.com/proyectos", permanent: true },
    ];
  },
};

export default nextConfig;
