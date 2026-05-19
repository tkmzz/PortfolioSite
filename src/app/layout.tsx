import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Luiz Monteiro Maia Júnior — Engenheiro Mobile & Dados",
  description:
    "Portfólio profissional de Luiz Maia: Android, Kotlin, liderança técnica, fintech e ciência de dados. São Paulo, Brasil.",
  keywords: [
    "Android",
    "Kotlin",
    "Mobile Engineer",
    "Tech Lead",
    "Ciência de Dados",
    "São Paulo",
  ],
  authors: [{ name: "Luiz Monteiro Maia Júnior" }],
  openGraph: {
    title: "Luiz Monteiro Maia Júnior",
    description: "Engenheiro Mobile & Dados — Android · Kotlin · Fintech",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${syne.variable} ${dmSans.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
