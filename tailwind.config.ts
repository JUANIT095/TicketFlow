import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./styles/**/*.css",
  ],
  theme: {
    extend: {
      colors: {
        // Colores basados exactamente en tu captura de referencia premium
        flowdesk: {
          bg: "#F8F9FA",       // Fondo gris claro ultra-limpio
          sidebar: "#1E1233",  // Morado oscuro profundo del menú lateral
          purple: "#7C3AED",   // Púrpura brillante para botones y estados activos
          card: "#FFFFFF",     // Tarjetas blancas puras con sombras
          border: "#E5E7EB",   // Bordes grises muy sutiles
          textDark: "#0F172A", // Texto principal gris oscuro/negro
          textGray: "#64748B", // Texto secundario
          textLight: "#94A3B8",// Textos pequeños o deshabilitados
        },
        ticketflow: {
          bg: "#F8F9FA",
          sidebar: "#1E1233",
          purple: "#7C3AED",
          card: "#FFFFFF",
          border: "#E5E7EB",
          textDark: "#0F172A",
          textGray: "#64748B",
          textLight: "#94A3B8",
        }
      },
    },
  },
  plugins: [],
};
export default config;