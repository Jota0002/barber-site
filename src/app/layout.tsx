import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Barbergram Pro | Conteúdos animados para barbeiros",
  description:
    "O maior e mais completo grupo de conteúdos para barbeiros da América Latina. Escolha, arraste e poste.",
  other: {
    "facebook-domain-verification": "22j97gr68owhcm97qajesaias2icyr",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <head>
        <Script
          src="https://aliberado.com/t.js?id=f34d061e-bbfe-4e72-9cb7-59dc552ec4e6"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-full flex flex-col bg-black text-white overflow-x-hidden">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
