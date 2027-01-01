import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AZAD Presell Builder",
  description: "Plataforma inteligente de criação de presells editoriais.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
