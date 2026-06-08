import type { Metadata } from "next";
import { Inter } from "next/font/google";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/** Metadata SEO básica para o proxecto académico */
export const metadata: Metadata = {
  title: "Tesoneira Asesoría | Orientación e empregabilidade en Vimianzo",
  description:
    "Proxecto académico de orientación laboral, empregabilidade e asesoramento profesional en Vimianzo.",
  keywords: [
    "orientación laboral",
    "empregabilidade",
    "Vimianzo",
    "Costa da Morte",
    "asesoramento profesional",
    "TFM",
  ],
  authors: [{ name: "Tesoneira Asesoría" }],
  openGraph: {
    title: "Tesoneira Asesoría | Orientación e empregabilidade en Vimianzo",
    description:
      "Proxecto académico de orientación laboral, empregabilidade e asesoramento profesional en Vimianzo.",
    locale: "gl_ES",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="gl" className={inter.variable}>
      <body className="font-sans">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
