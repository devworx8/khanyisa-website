import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Merriweather } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const merriweather = Merriweather({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-merriweather",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Khanyisa Disability Center — Giving Hands in Need",
    template: "%s | Khanyisa Disability Center",
  },
  description:
    "Khanyisa Disability Center is a registered NPO (No. 203-302) based in Pretoria, South Africa, providing home-based care, skills training, and community support for persons living with disabilities.",
  keywords: [
    "disability center",
    "NPO",
    "Pretoria",
    "South Africa",
    "home-based care",
    "disability support",
    "Nellmapius",
    "Mamelodi",
    "volunteer",
    "donate",
  ],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: "Khanyisa Disability Center",
    title: "Khanyisa Disability Center — Giving Hands in Need",
    description:
      "Empowering persons with disabilities in Nellmapius and Mamelodi, Pretoria. Home-based care, skills training, and community support.",
    images: [{ url: "/images/community-gathering.jpg", width: 1200, height: 630 }],
  },
  metadataBase: new URL("https://khanyisa.org.za"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jakarta.variable} ${merriweather.variable} font-sans antialiased`}
      >
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="pt-16 md:pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
