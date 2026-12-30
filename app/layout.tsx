import type { Metadata } from "next";
import { Lora, Nunito_Sans } from "next/font/google";
import { SiteHeader } from "./site-header";
import "./globals.css";

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Orações do Cristão",
    template: "%s · Orações do Cristão",
  },
  description:
    "As principais orações do cristão em português, com versões em latim.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      // Desliga a rolagem suave na troca de página: a oração já abre no topo.
      data-scroll-behavior="smooth"
      className={`${nunitoSans.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-stone-50 font-sans text-stone-900 dark:bg-stone-950 dark:text-stone-100">
        <SiteHeader />
        {children}
        <footer className="border-t border-stone-200 px-6 py-8 text-center dark:border-stone-800">
          <p className="font-serif text-xl italic">“Orai sem cessar.”</p>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            1 Tessalonicenses 5,17
          </p>
        </footer>
      </body>
    </html>
  );
}
