import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";

export const metadata: Metadata = {
  title: "Amei Beauty | Beleza que faz sentido",
  description:
    "Skincare Coreano, Haircare e Perfumes Árabes originais com programa de afiliados completo.",
  manifest: "/manifest.json",
  openGraph: {
    title: "Amei Beauty | Beleza que faz sentido",
    description: "Curadoria original de skincare coreano, haircare e perfumaria árabe.",
    images: ["/images/card-divulgacao.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-cream text-graphite antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
