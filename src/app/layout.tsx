import type { Metadata } from "next";
import { Anek_Gurmukhi, Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/data/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const anekGurmukhi = Anek_Gurmukhi({
  variable: "--font-anek",
  weight: ["400", "500", "600", "700"],
  subsets: ["gurmukhi", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sikh-youth.vercel.app"),
  title: {
    default: `${site.name} · ${site.shortName}`,
    template: `%s | ${site.name}`,
  },
  description: site.mission,
  openGraph: {
    type: "website",
    title: site.name,
    description: site.tagline,
    siteName: site.name,
    images: [{ url: "/logo-light.png" }],
  },
};

export default function RootLayout(props: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${anekGurmukhi.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream-50 font-sans">
        <Navbar />
        <main className="flex-1">{props.children}</main>
        <Footer />
      </body>
    </html>
  );
}
