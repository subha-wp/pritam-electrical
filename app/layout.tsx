import "./globals.css";
import type { Metadata } from "next";
import { Anek_Bangla, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MotionProvider } from "@/components/motion/motion-provider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

// Headings. Covers Latin and Bengali, so the two scripts match.
const anek = Anek_Bangla({
  subsets: ["latin", "bengali"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pritamelectricals.in"),
  title: {
    default: "Pritam Electricals - Professional Electrical Contractors",
    template: "%s | Pritam Electrical",
  },
  description:
    "Expert electrical services for government and private projects. Licensed contractor providing professional electrical, civil, and mechanical solutions.",
  keywords: [
    "pritam electricals",
    "electrical contractor",
    "government contractor",
    "electrical services",
    "civil construction",
    "mechanical services",
    "West Bengal contractor",
    "WBSEDCL approved",
    "PWD registered",
    "industrial electrical",
    "commercial electrical",
    "emergency electrical",
    "electrical maintenance",
    "Kulpi electrical",
    "South 24 Parganas",
  ],
  authors: [{ name: "Pritam Electrical" }],
  creator: "Pritam Electrical",
  publisher: "Pritam Electrical",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://pritamelectricals.in",
    title: "Pritam Electrical - Professional Electrical Contractors",
    description:
      "Expert electrical services for government and private projects. Licensed contractor providing professional electrical, civil, and mechanical solutions.",
    siteName: "Pritam Electrical",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pritam Electrical - Professional Electrical Contractors",
    description:
      "Expert electrical services for government and private projects. Licensed contractor providing professional electrical, civil, and mechanical solutions.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${anek.variable}`}>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
