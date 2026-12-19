import { Syne, Outfit } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Effects from '@/components/Effects';
import Preloader from '@/components/Preloader';
import { site, wa } from '@/lib/site';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '700', '800'],
});

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.short} | Technology Solutions for Business in Nigeria`, template: `%s | ${site.short}` },
  description: 'Multi-sector technology company in Kano, Nigeria: business-management systems, POS and inventory software, websites, custom software, AI and IT consulting.',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: {
    siteName: site.short,
    type: 'website',
    locale: 'en_NG',
    url: site.url,
    title: `${site.short} | Technology Solutions for Business in Nigeria`,
    description: 'Multi-sector technology company in Kano, Nigeria: business-management systems, POS and inventory software, websites, custom software, AI and IT consulting.',
    images: [
      { url: '/opengraph-image', width: 1200, height: 630, alt: '1 to 4 Limited - Technology Solutions for Business in Nigeria' },
    ],
  },
  twitter: { card: 'summary_large_image', site: '@1to4Limited', creator: '@1to4Limited' },
  alternates: { canonical: '/' },
};
export const viewport = { 
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#22B8F0' },
    { media: '(prefers-color-scheme: light)', color: '#0273B0' }
  ],
  width: 'device-width',
  initialScale: 1,
};

const ld = { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: site.name, url: site.url, telephone: site.phones[0][1], priceRange: '$$', address: { '@type': 'PostalAddress', streetAddress: 'Kano', addressLocality: 'Kano', addressRegion: 'Kano', postalCode: '', addressCountry: 'NG' }, geo: { '@type': 'GeoCoordinates', latitude: 12.0022, longitude: 8.5339 }, areaServed: { '@type': 'Place', name: 'Kano, Nigeria' }, description: 'Multi-sector technology company in Kano, Nigeria: business-management systems, POS and inventory software, websites, custom software, AI and IT consulting.', sameAs: [] };
const boot = `try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t||'dark'}catch(e){document.documentElement.dataset.theme='dark'}document.documentElement.classList.add('js');try{if(sessionStorage.getItem('pl'))document.documentElement.classList.add('nopl')}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${syne.variable} ${outfit.variable}`} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <link rel="manifest" href="/manifest.json" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="1 to 4 Limited" />
        <style dangerouslySetInnerHTML={{ __html: `
          html { background: #060A11; }
          @media (prefers-color-scheme: light) { html { background: #F5F7FB; } }
        ` }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Preloader />
        <Effects />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <a className="fab" href={wa('Hello 1 to 4 Limited, I have an enquiry.')} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">💬 <span>WhatsApp us</span></a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
