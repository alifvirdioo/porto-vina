import type { Metadata, Viewport } from "next";
import { Allura, Anton, DM_Serif_Display, Libre_Baskerville, Poppins } from "next/font/google";
import { Providers } from "@/components/Providers";
import { contact, profile } from "@/content/site";
import { SITE_URL } from "@/lib/config";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400", display: "swap" });
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});
const baskerville = Libre_Baskerville({
  variable: "--font-baskerville",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});
const dmSerif = DM_Serif_Display({ variable: "--font-dmserif", subsets: ["latin"], weight: "400", display: "swap" });
const allura = Allura({ variable: "--font-allura", subsets: ["latin"], weight: "400", display: "swap" });

const title = "Vina Ayu Miranda — Communication & Media Specialist";
const description =
  "Portofolio Vina Ayu Miranda, S.I.Kom — lulusan Ilmu Komunikasi UPN “Veteran” Jawa Timur. Jurnalis, content writer, copywriter, social media & humas. Pengalaman magang Portal JTV, host live streaming, dan 2 publikasi jurnal SINTA.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s · Vina Ayu Miranda" },
  description,
  applicationName: "Portofolio Vina Ayu Miranda",
  authors: [{ name: profile.name, url: contact.linkedinUrl }],
  creator: profile.name,
  keywords: [
    "Vina Ayu Miranda",
    "portofolio ilmu komunikasi",
    "jurnalis Surabaya",
    "content writer",
    "copywriter",
    "social media specialist",
    "humas",
    "public relations",
    "Portal JTV",
    "UPN Veteran Jawa Timur",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Vina Ayu Miranda",
    title,
    description,
    locale: "id_ID",
    alternateLocale: ["en_US"],
    firstName: "Vina Ayu",
    lastName: "Miranda",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Portofolio Vina Ayu Miranda, S.I.Kom" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fafaf8",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  honorificSuffix: profile.credential,
  jobTitle: "Communication & Media Specialist",
  email: `mailto:${contact.email}`,
  url: SITE_URL,
  image: `${SITE_URL}/images/about/vina-portrait.png`,
  address: { "@type": "PostalAddress", addressLocality: "Surabaya", addressRegion: "Jawa Timur", addressCountry: "ID" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universitas Pembangunan Nasional “Veteran” Jawa Timur" },
  knowsAbout: ["Journalism", "Copywriting", "Content Writing", "Social Media", "Public Relations", "Public Speaking"],
  sameAs: [contact.linkedinUrl, contact.instagramUrl],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${anton.variable} ${poppins.variable} ${baskerville.variable} ${dmSerif.variable} ${allura.variable} antialiased`}
    >
      <body className="min-h-dvh overflow-x-clip">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
