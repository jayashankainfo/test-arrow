import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const viewport: Viewport = {
  themeColor: "#3E2723",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.arrowfoods.online"),
  
  title: {
    default: "Arrow Foods | Premium Homemade Sri Lankan Foods in Kalutara",
    template: "%s | Arrow Foods"
  },
  description: "Taste the finest homemade foods in Kalutara. Order authentic, premium Sri Lankan delicacies: signature Chicken Sambol, Matara-style Fish Ambulthiyal, and rich Kiri Toffee.",
  
  // Ultimate targeted high-intent local search terms
  keywords: [
    "best foods in kalutara",
    "homemade foods kalutara",
    "traditional sri lankan food delivery",
    "arrow foods kalutara",
    "buy chicken sambol online sri lanka",
    "authentic fish ambulthiyal kalutara",
    "premium kiri toffee delivery",
    "local catering services kalutara",
    "hygienic homemade food delivery",
    "order traditional food kalutara",
    "sri lankan gourmet delicacies"
  ],
  
  authors: [{ name: "Arrow Foods", url: "https://www.arrowfoods.online" }],
  creator: "Arrow Foods",
  publisher: "Arrow Foods",

  // Absolute canonical links to eliminate duplicate content issues entirely
  alternates: {
    canonical: "/",
  },

  // Search Console Verification (Replace with your actual tokens when ready)
  verification: {
    google: "google-site-verification-token", 
    // yandex: "yandex-token",
    // yahoo: "yahoo-token",
  },

  // Native Next.js App Router Favicon & App Icon Bundle
  icons: {
    icon: [
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" }
    ],
    shortcut: "/icon.png",
    apple: [
      { url: "/icon.png", sizes: "180x180", type: "image/png" }
    ],
  },

  // Facebook & Open Graph Rich Previews
  openGraph: {
    title: "Arrow Foods | Premium Homemade Sri Lankan Foods in Kalutara",
    description: "Craving authentic Sri Lankan flavors? Get 100% natural, freshly made Chicken Sambol, Fish Ambulthiyal, & Kiri Toffee delivered straight to your doorstep.",
    url: "https://www.arrowfoods.online",
    siteName: "Arrow Foods Sri Lanka",
    locale: "en_LK",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png", // Next.js resolves this cleanly using metadataBase
        width: 1200,
        height: 630,
        alt: "Arrow Foods - Premium Homemade Traditional Sri Lankan Delicacies in Kalutara"
      }
    ]
  },

  // Twitter/X Visual Summaries
  twitter: {
    card: "summary_large_image",
    title: "Arrow Foods | Best Homemade Sri Lankan Foods",
    description: "Fresh, premium, and 100% natural traditional Sri Lankan food delivered straight to your home in Kalutara.",
    images: ["/opengraph-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Localized Geographic Meta Tags
  other: {
    "geo.region": "LK-11",
    "geo.placename": "Kalutara",
    "geo.position": "6.5854;79.9607",
    "ICBM": "6.5854, 79.9607"
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Advanced Local Business Schema Object */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FoodEstablishment",
              "@id": "https://www.arrowfoods.online/#organization",
              "name": "Arrow Foods",
              "url": "https://www.arrowfoods.online",
              "logo": "https://www.arrowfoods.online/icon.png",
              "image": [
                "https://www.arrowfoods.online/opengraph-image.png",
                "https://www.arrowfoods.online/products/chicken-sambol.jpg"
              ],
              "description": "Widely recognized for serving the best homemade foods in Kalutara. Specialized in traditional micro batch production of premium Chicken Sambol, Fish Ambulthiyal, and authentic Kiri Toffee.",
              "telephone": "+94703872325",
              "priceRange": "$$", 
              "servesCuisine": "Traditional Sri Lankan",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Kalutara",
                "addressRegion": "Western Province",
                "postalCode": "12000",
                "addressCountry": "LK"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 6.5854,
                "longitude": 79.9607
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday"
                ],
                "opens": "08:00",
                "closes": "20:00"
              },
              "areaServed": [
                { "@type": "AdministrativeArea", "name": "Kalutara" },
                { "@type": "AdministrativeArea", "name": "Western Province" },
                { "@type": "AdministrativeArea", "name": "Sri Lanka" }
              ]
            })
          }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-[#FAF8F5] text-[#3E2723] antialiased`}>
        {children}
      </body>
    </html>
  );
}