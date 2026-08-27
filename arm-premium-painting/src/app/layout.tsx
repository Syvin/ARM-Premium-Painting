import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/Header';
import PromoBar from '@/components/PromoBar';
import { featuredPromotion } from '@/data/promotions';
import Footer from '@/components/Footer';
import MobileActionBar from '@/components/MobileActionBar';
import JsonLd from '@/components/JsonLd';
import { graph, businessSchema, websiteSchema } from '@/lib/schema';
import { site } from '@/data/site';

// Self-hosted variable fonts. No third-party request, no FOUT from a cold CDN,
// and one file covers every weight we use.
const display = localFont({
  src: '../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-display',
  display: 'swap',
  preload: true,
  fallback: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
});

const body = localFont({
  src: '../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-body',
  display: 'swap',
  preload: true,
  fallback: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Never lock zoom — pinch-to-zoom is how a lot of people read.
  maximumScale: 5,
  themeColor: '#0B2740',
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Painting Contractor in Upper Marlboro, MD | ARM Premium Painting',
    template: '%s',
  },
  description:
    'ARM Premium Painting delivers expert interior, exterior & commercial painting in Upper Marlboro & Southern MD. Licensed MHIC #136627. Free quotes: (240) 981-4472.',
  applicationName: site.name,
  authors: [{ name: site.owner }],
  creator: site.name,
  publisher: site.name,
  category: 'Home Improvement',
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: site.name,
    url: site.url,
    title: 'Painting Contractor in Upper Marlboro, MD | ARM Premium Painting',
    description:
      'Interior, exterior, cabinet and commercial painting across Southern Maryland. Licensed, insured and backed by a 3-year workmanship warranty.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARM Premium Painting — Upper Marlboro, MD',
    description: 'Interior, exterior and commercial painting across Southern Maryland. Free quotes: (240) 981-4472.',
  },
  formatDetection: { telephone: true, address: true, email: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const promo = featuredPromotion();

  return (
    <html lang="en-US" className={`${display.variable} ${body.variable}`}>
      <head>
        <link rel="preconnect" href="https://armpremiumpainting.com" />
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="min-h-screen">
        <JsonLd data={graph([businessSchema(), websiteSchema()])} />
        {promo && <PromoBar promo={promo} />}
        <Header />
        <main id="main" className="pb-24 xl:pb-0">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
