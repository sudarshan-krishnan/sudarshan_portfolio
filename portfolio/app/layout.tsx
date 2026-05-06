import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Instrument_Serif } from 'next/font/google';
import './globals.css';
import { CustomCursor } from '@/components/cursor/custom-cursor';
import { CommandPalette } from '@/components/cmdk/command-palette';
import { Nav } from '@/components/ui/nav';
import { Footer } from '@/components/ui/footer';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://sudarshankrishnan.com'),
  title: {
    default: 'Sudarshan Krishnan — ML Engineer',
    template: '%s — Sudarshan Krishnan',
  },
  description:
    'ML Engineer @ IBM (incoming). Triple-major at Purdue Honors. I build ML systems that ship — and occasionally sleep.',
  keywords: [
    'Sudarshan Krishnan',
    'ML Engineer',
    'Machine Learning',
    'Purdue',
    'IBM',
    'Toyota',
    'BAE Systems',
    'Hackathon',
    'LA Hacks',
  ],
  authors: [{ name: 'Sudarshan Krishnan' }],
  openGraph: {
    title: 'Sudarshan Krishnan — ML Engineer',
    description:
      'I build ML systems that ship — and occasionally sleep. ML Engineer @ IBM, triple-major at Purdue Honors.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Sudarshan Krishnan',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sudarshan Krishnan — ML Engineer',
    description: 'I build ML systems that ship — and occasionally sleep.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="grain font-sans">
        <CustomCursor />
        <CommandPalette />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
