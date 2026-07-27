import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';
import { StoreProvider } from '@/context/StoreContext';
import SiteChrome from '@/components/layout/SiteChrome';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const sans = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://aeterna.example'),
  title: {
    default: 'AETERNA — Crafted for Generations',
    template: '%s · AETERNA',
  },
  description:
    'AETERNA is a maison of haute horlogerie. Mechanical timepieces conceived, engineered, and finished by hand — crafted for generations.',
  keywords: ['luxury watches', 'haute horlogerie', 'mechanical watch', 'AETERNA', 'Swiss movement'],
  openGraph: {
    title: 'AETERNA — Crafted for Generations',
    description: 'A maison of haute horlogerie. Crafted for generations.',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#0D0D0D',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">
        <StoreProvider>
          <SmoothScrollProvider>
            <SiteChrome>{children}</SiteChrome>
          </SmoothScrollProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
