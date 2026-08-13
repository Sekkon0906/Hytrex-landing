import type { Metadata, Viewport } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hytrex.com"),
  title: {
    default: "Hytrex — Ingeniería digital con propósito",
    template: "%s · Hytrex",
  },
  description:
    "Transformamos ideas en soluciones tecnológicas de alto impacto. Diseñamos, desarrollamos y escalamos productos digitales que impulsan negocios y mejoran vidas.",
  keywords: [
    "desarrollo de software",
    "ingeniería digital",
    "UI/UX",
    "automatización",
    "SaaS",
    "Colombia",
    "Ibagué",
    "Hytrex",
  ],
  authors: [{ name: "Hytrex" }],
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "Hytrex",
    title: "Hytrex — Ingeniería digital con propósito",
    description:
      "Estrategia, diseño, ingeniería y automatización para crear productos que resuelven problemas reales.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hytrex — Ingeniería digital con propósito",
    description:
      "Estrategia, diseño, ingeniería y automatización para crear productos que resuelven problemas reales.",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${raleway.variable} h-full antialiased`}>
      <body className="min-h-full bg-hx-black text-hx-white flex flex-col">
        {children}
      </body>
    </html>
  );
}
