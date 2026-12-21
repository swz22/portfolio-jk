import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://johnmkim.vercel.app'),
  title: {
    default: 'John Kim | Senior Full-Stack Engineer',
    template: '%s | John Kim',
  },
  description:
    'Software engineer proficient in modern web technologies and AI-powered application development. Proven ability to deliver enterprise solutions, lead cross-functional initiatives, optimize application performance, and enhance user experience. Currently engineering software solutions at DFW Airport.',
  keywords: [
    'Senior Full-Stack Engineer',
    'React',
    'Next.js',
    'Node.js',
    'TypeScript',
    'JavaScript',
    'Python',
    'DFW Airport',
    'Web Developer',
    'Dallas',
    'Portfolio',
  ],
  authors: [{ name: 'John Kim' }],
  creator: 'John Kim',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://johnmkim.vercel.app',
    siteName: 'John Kim Portfolio',
    title: 'John Kim | Senior Full-Stack Engineer',
    description:
      'Software engineer proficient in modern web technologies and AI-powered application development. Proven ability to deliver enterprise solutions, lead cross-functional initiatives, optimize application performance, and enhance user experience. Currently engineering software solutions at DFW Airport.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'John Kim - Senior Full-Stack Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'John Kim | Senior Full-Stack Engineer',
    description:
      'Software engineer proficient in modern web technologies and AI-powered application development. Proven ability to deliver enterprise solutions, lead cross-functional initiatives, optimize application performance, and enhance user experience. Currently engineering software solutions at DFW Airport.',
    creator: '@jkdev220',
    images: ['/og-image.jpg'],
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
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

import { LayoutWrapper } from '@/components/layout/layout-wrapper';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
