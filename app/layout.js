import { Anybody, Geist, Instrument_Serif, Aref_Ruqaa } from 'next/font/google';
import './globals.css';

// Self-hosted at build time by next/font: no layout shift, no request to Google from the visitor's browser.
const anybody = Anybody({ subsets: ['latin'], axes: ['wdth'], variable: '--font-anybody', display: 'swap' });
const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument', display: 'swap' });
const ruqaa = Aref_Ruqaa({ subsets: ['arabic'], weight: '700', variable: '--font-ruqaa', display: 'swap' });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://baelaban.com'),
  title: 'Bae Laban — Authentic Egyptian Dessert',
  description: 'Premium Egyptian laban, layered with pistachio, Lotus, Kinder and Nutella. 10 outlets across Mumbai and Ahmedabad.',
  openGraph: {
    title: 'Bae Laban — Made for craving.',
    description: 'Premium Egyptian laban in Mumbai and Ahmedabad.',
    images: ['/img/pistachio-lotus.png'],
  },
};

export const viewport = { themeColor: '#2a53c3' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anybody.variable} ${geist.variable} ${instrument.variable} ${ruqaa.variable}`}>
      <body>{children}</body>
    </html>
  );
}
