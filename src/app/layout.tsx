import type { Metadata } from "next";
import { Noto_Serif_Gurmukhi } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/data/site";
import { anek } from "@/fonts/anek";

// Anek Latin for English, a serif for Punjabi. Sizes are in globals.css, under "Type".
const notoGurmukhi = Noto_Serif_Gurmukhi({
  variable: "--font-noto-gurmukhi",
  subsets: ["gurmukhi"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sikh-youth.vercel.app"),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.summary,
  openGraph: {
    type: "website",
    title: site.name,
    description: site.summary,
    siteName: site.name,
    images: [{ url: "/photos/hero-visitors.jpg", width: 2500, height: 2760 }],
  },
};

export default function RootLayout(props: LayoutProps<"/">) {
  return (
    <html data-scroll-behavior="smooth" lang="en" className={`${anek.variable} ${notoGurmukhi.variable}`}>
      <body className="flex min-h-dvh flex-col overflow-x-clip font-sans">
        <a href="#main" className="btn btn-ink absolute top-2 left-2 z-50 -translate-y-24 focus:translate-y-0">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {props.children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
