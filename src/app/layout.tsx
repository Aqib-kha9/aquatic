import type { Metadata } from "next";
import { Outfit, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aquaticnature.in"),
  title: {
    default: "AQUATIC Nature Pvt. Ltd. | Sustaining Nature, Empowering Tomorrow",
    template: "%s | AQUATIC Nature Pvt. Ltd.",
  },
  description:
    "AQUATIC Nature Private Limited - A premier institution delivering high-quality training, insightful research, and expert consultancy in fisheries, aquaculture, agriculture, and rural development. One Mission, Multiple Verticals.",
  keywords: [
    "aquaculture",
    "fisheries",
    "aquarium",
    "agriculture",
    "consultancy",
    "bio inputs",
    "rural development",
    "AQUATIC Nature",
    "AQUACONS",
    "Madhya Pradesh",
  ],
  authors: [{ name: "AQUATIC Nature Private Limited" }],
  creator: "AQUATIC Nature Private Limited",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://aquaticnature.in",
    siteName: "AQUATIC Nature Pvt. Ltd.",
    title: "AQUATIC Nature Pvt. Ltd. | Sustaining Nature, Empowering Tomorrow",
    description:
      "A premier institution delivering high-quality training, insightful research, and expert consultancy in fisheries, aquaculture, and rural development.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AQUATIC Nature Pvt. Ltd.",
    description: "Sustaining Nature, Empowering Tomorrow",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
