import '@fontsource-variable/syne';
import '@fontsource-variable/outfit';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Effects from '@/components/Effects';
import Preloader from '@/components/Preloader';
import { site, wa } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.short} | Technology Solutions for Business in Nigeria`, template: `%s | ${site.short}` },
  description: 'Multi-sector technology company in Kano, Nigeria: business-management systems, POS and inventory software, websites, custom software, AI and IT consulting.',
  openGraph: { siteName: site.short, type: 'website', locale: 'en_NG', url: site.url },
  alternates: { canonical: '/' },
  other: {
    'theme-color': [
      { media: '(prefers-color-scheme: dark)', content: '#060A11' },
      { media: '(prefers-color-scheme: light)', content: '#F5F7FB' },
    ],
  },
};
export const viewport = { 
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#060A11' }, 
    { media: '(prefers-color-scheme: light)', color: '#F5F7FB' }
  ],
  width: 'device-width',
  initialScale: 1,
};

const ld = { '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: site.url, slogan: site.slogan,
  telephone: site.phones.map((p) => p[1]), address: { '@type': 'PostalAddress', addressLocality: 'Kano', addressCountry: 'NG' } };
const boot = `try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t||'dark'}catch(e){document.documentElement.dataset.theme='dark'}document.documentElement.classList.add('js');try{if(sessionStorage.getItem('pl'))document.documentElement.classList.add('nopl')}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#060A11" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#F5F7FB" media="(prefers-color-scheme: light)" />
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
      </body>
    </html>
  );
}
