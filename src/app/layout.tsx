import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://stagefinder.local"),
  title: {
    default: "StageFinder | Vagas de estagio",
    template: "%s | StageFinder",
  },
  description:
    "Centralize vagas de estagio, filtre oportunidades e candidate-se mais rapido.",
  keywords: [
    "estagio",
    "vagas de estagio",
    "trainee",
    "universitarios",
    "estagio remoto",
  ],
  openGraph: {
    title: "StageFinder",
    description: "Vagas de estagio em um unico portal.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
