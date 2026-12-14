import type { Metadata } from "next";
import { IBM_Plex_Sans, Plus_Jakarta_Sans, Poppins } from "next/font/google";
import "./globals.css";
import MenuBar from "@/components/nav-bar";
import Providers from "./providers";
import Script from "next/script";
import JsonLd from "@/components/JsonLd";
import { orgJsonLd, websiteJsonLd } from "@/lib/schema/jsonld";
import HeaderNavBar from "@/views/components/header/HeaderNavBar";
import Footer from "@/views/components/footer/Footer";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const ibmPlexSans = IBM_Plex_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Shurutech",
  description:
    "Shuru is an AI-native technology company delivering end-to-end product development, AI solutions, and engineering services. Through Forward Deployed Engineers (FDEs) and dedicated technology teams, we help businesses turn ambitious ideas into scalable, real-world solutions.",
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
}: Readonly<{ children: React.ReactNode }>) {
  const gtmId = process.env.GTM_ID;

  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      </head>
      <body
        className={`${poppins.variable} ${ibmPlexSans.variable} ${plusJakarta.variable}`}
      >
        <JsonLd id="org-jsonld" data={orgJsonLd()} />
        <JsonLd id="website-jsonld" data={websiteJsonLd()} />
        <Providers>
          {/* <MenuBar /> */}
          <HeaderNavBar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
