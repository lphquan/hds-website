import type { Metadata, Viewport } from 'next';
import { Figtree, Newsreader } from 'next/font/google';
import './globals.css';

// Fonts are downloaded at build time and served from this site; visitors' browsers never call Google.
const display = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const body = Figtree({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Harry Design Studio | Residential design, Sydney',
  description:
    'Residential design and council approvals for new houses, duplexes and alterations and additions across Sydney.',
  robots: { index: false, follow: false }, // draft: never indexed until the ship gate
};

export const viewport: Viewport = {
  themeColor: '#1E2A30',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
