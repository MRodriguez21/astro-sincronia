import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/config/site';
import { HOME_TITLE, SITE_URL } from '@/lib/metadata';
import { cormorant, jakarta } from './fonts';
import '@/styles/tokens.css';
import '@/styles/global.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_TITLE, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
  openGraph: {
    type: 'website',
    locale: 'es_419',
    siteName: site.name,
    title: HOME_TITLE,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: '#F6F5F2',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The "js" class is added before hydration, hence suppressHydrationWarning.
    <html
      lang={site.locale}
      className={`${cormorant.variable} ${jakarta.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        {/* Lets the CSS collapse the mobile menu only when JavaScript runs. */}
        <Script id="js-flag" strategy="beforeInteractive">
          {`document.documentElement.classList.add('js');`}
        </Script>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
