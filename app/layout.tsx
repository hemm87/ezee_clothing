import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "EzeeClothing - Premium Men's Fashion & Ethnic Wear",
    template: "%s | EzeeClothing"
  },
  description: "Discover the latest collection of premium menswear, ethnic wear, and accessories crafted for the modern gentleman. Shop kurtas, bandhgalas, suits, streetwear, and more with free shipping across India.",
  keywords: ["men's fashion", "ethnic wear", "kurta", "bandhgala", "formal wear", "streetwear", "men's clothing", "Indian fashion", "premium menswear", "designer clothing"],
  authors: [{ name: "EzeeClothing" }],
  creator: "EzeeClothing",
  publisher: "EzeeClothing",
  metadataBase: new URL('https://ezeeclothing.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://ezeeclothing.com',
    title: "EzeeClothing - Premium Men's Fashion & Ethnic Wear",
    description: "Discover the latest collection of premium menswear, ethnic wear, and accessories. Shop with confidence - Free shipping, Easy returns, Secure checkout.",
    siteName: 'EzeeClothing',
    images: [{
      url: 'https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=1200&q=80',
      width: 1200,
      height: 630,
      alt: 'EzeeClothing Premium Fashion',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "EzeeClothing - Premium Men's Fashion",
    description: "Discover premium menswear and ethnic wear. Shop now!",
    images: ['https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=1200&q=80'],
    creator: '@ezeeclothing',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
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
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#0a0a0a" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ClothingStore',
              name: 'EzeeClothing',
              description: 'Premium menswear and ethnic wear for the modern gentleman',
              url: 'https://ezeeclothing.com',
              logo: 'https://ezeeclothing.com/icons/icon-512.png',
              image: 'https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=1200&q=80',
              priceRange: '₹₹',
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'IN',
              },
              sameAs: [
                'https://facebook.com/ezeeclothing',
                'https://instagram.com/ezeeclothing',
                'https://twitter.com/ezeeclothing',
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
