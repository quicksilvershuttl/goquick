import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Airport Shuttle Service | Airport Car service | Quicksilver Airport car",
  description: "Quicksilver provides airport shuttle service and car Services in Kansas City metro. We offer Best customer service and offer lowest fare since 1982",
  metadataBase: new URL("https://goquicksilver.com"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Airport Shuttle Service | Airport Car service | Quicksilver Airport car",
    description: "Quicksilver provides airport shuttle service and car Services in Kansas City metro. We offer Best customer service and offer lowest fare since 1982",
    url: "https://goquicksilver.com/",
    siteName: "Quicksilver Airport Shuttle",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://maps.gstatic.com/mapfiles/place_api/icons/generic_business-71.png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    google: "Tb8OZsUGrjzKSdWFBZ75PCNwtXzuIT9SNIb5nCI5J0g",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                  {
                      "@type": "WebPage",
                      "@id": "https://goquicksilver.com/",
                      "url": "https://goquicksilver.com/",
                      "name": "Airport Shuttle Service | Airport Car service | Quicksilver Airport car",
                      "isPartOf": {
                          "@id": "http://goquicksilver.com/#website"
                      },
                      "primaryImageOfPage": {
                          "@id": "https://goquicksilver.com/#primaryimage"
                      },
                      "image": {
                          "@id": "https://goquicksilver.com/#primaryimage"
                      },
                      "thumbnailUrl": "https://maps.gstatic.com/mapfiles/place_api/icons/generic_business-71.png",
                      "datePublished": "2019-10-28T10:28:56+00:00",
                      "dateModified": "2026-02-27T16:23:21+00:00",
                      "description": "Quicksilver provides airport shuttle service and car Services in Kansas City metro. We offer Best customer service and offer lowest fare since 1982",
                      "breadcrumb": {
                          "@id": "https://goquicksilver.com/#breadcrumb"
                      },
                      "inLanguage": "en-US",
                      "potentialAction": [
                          {
                              "@type": "ReadAction",
                              "target": [
                                  "https://goquicksilver.com/"
                              ]
                          }
                      ]
                  },
                  {
                      "@type": "ImageObject",
                      "inLanguage": "en-US",
                      "@id": "https://goquicksilver.com/#primaryimage",
                      "url": "https://maps.gstatic.com/mapfiles/place_api/icons/generic_business-71.png",
                      "contentUrl": "https://maps.gstatic.com/mapfiles/place_api/icons/generic_business-71.png"
                  },
                  {
                      "@type": "BreadcrumbList",
                      "@id": "https://goquicksilver.com/#breadcrumb",
                      "itemListElement": [
                          {
                              "@type": "ListItem",
                              "position": 1,
                              "name": "Home"
                          }
                      ]
                  },
                  {
                      "@type": "WebSite",
                      "@id": "http://goquicksilver.com/#website",
                      "url": "http://goquicksilver.com/",
                      "name": "Quicksilver Airport Shuttle",
                      "description": "Quicksilver Airport Car Service",
                      "potentialAction": [
                          {
                              "@type": "SearchAction",
                              "target": {
                                  "@type": "EntryPoint",
                                  "urlTemplate": "http://goquicksilver.com/?s={search_term_string}"
                              },
                              "query-input": {
                                  "@type": "PropertyValueSpecification",
                                  "valueRequired": true,
                                  "valueName": "search_term_string"
                              }
                          }
                      ],
                      "inLanguage": "en-US"
                  }
              ]
            })
          }}
        />
      </head>
      <body className={`${montserrat.variable} font-sans antialiased text-[#333333]`}>
        <Header />
        <main className="min-h-screen pt-[132px]">
            {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
