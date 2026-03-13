import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configuración para permitir embeber en iframe (si es necesario)
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "ALLOWALL", // Permite embeber en cualquier sitio
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors *;", // Permite iframe desde cualquier dominio
          },
        ],
      },
    ];
  },
};

export default nextConfig;
