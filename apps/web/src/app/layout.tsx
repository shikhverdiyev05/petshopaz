import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Providers } from "./providers";
import "./globals.css";

const inter = localFont({
  src: "../../public/fonts/inter-variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "petshop.az — Dostunuz üçün ən yaxşısı",
    template: "%s · petshop.az",
  },
  description:
    "Ev heyvanları üçün yem, oyuncaq və baxım məhsulları. petshop.az onlayn mağazası.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="az" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-white">
        <Providers>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
