import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CoreUp API",
  description: "Backend do app de academia CoreUp"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
