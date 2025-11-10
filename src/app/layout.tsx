/**
 * Root Layout Component
 *
 * Provides the base HTML structure for the [code]capi technical assignment.
 */

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/utils/cn';
import { CountriesProvider } from '@/contexts/CountriesContext';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Countries Explorer | [code]capi Technical Assignment',
  description:
    'Explore countries worldwide using GraphQL - built with Next.js, TypeScript, and GraphQL',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          inter.variable,
          'font-sans antialiased bg-slate-50 min-h-screen flex flex-col'
        )}
      >
        <CountriesProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CountriesProvider>
      </body>
    </html>
  );
}
