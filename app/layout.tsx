import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { PageLoader } from "@/components/layout/page-loader";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const title = "UVT Advertising | Digital Marketing in Stoke-on-Trent";
const description =
  "Affordable digital marketing for Stoke-on-Trent and Staffordshire businesses. Websites, apps, design, SEO, Google Ads, Meta Ads, and Microsoft Ads.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s | ${siteConfig.name}`,
  },
  description,
  icons: {
    icon: "/Image/favicon.png",
  },
  verification: {
    google: "VWUMazBHPXN2NBGODJ4-q7B89lv9fOenU",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title,
    description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Digital marketing in Stoke-on-Trent`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [siteConfig.ogImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
