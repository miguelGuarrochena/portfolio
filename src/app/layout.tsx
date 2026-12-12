import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, Outfit } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';

import './globals.css';

const sans = Hanken_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });
const display = Outfit({ subsets: ['latin'], display: 'swap', weight: '900', variable: '--font-display' });
const title = 'Miguel Guarrochena — Frontend & Product Developer';
const description =
  'Frontend and product developer. I build digital products that solve real problems, from idea to production.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website', locale: 'en_US', alternateLocale: 'es_AR' },
  twitter: { card: 'summary_large_image', title, description },
  icons: {
    icon: [
      { url: '/favicon.ico?v=10', sizes: 'any' },
      { url: '/icon.svg?v=10', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png?v=10',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#101314' },
  ],
};

// Corre antes del primer pintado para que el modo oscuro no parpadee.
const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" translate="no" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <meta name="google" content="notranslate" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
