/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Segurança: o sistema não usa next/image. Desligar o otimizador fecha o endereço
  // /_next/image, alvo de falhas conhecidas (imagens e SVG processados no servidor).
  images: { unoptimized: true },
  // Anexos da linha do tempo aceitam até 15MB; o padrão do Next é 1MB.
  experimental: {
    serverActions: { bodySizeLimit: "20mb" },
  },
  // PDF da proposta (@react-pdf/renderer): a Vercel não rastreia as fontes do
  // pdfkit (require dinâmico), então precisam ser listadas.
  outputFileTracingIncludes: {
    "/crm/propostas/[id]/pdf": [
      "./node_modules/pdfkit/js/data/**/*",
      "./node_modules/pdfkit/js/standard-fonts/**/*",
    ],
  },
};

module.exports = nextConfig;
