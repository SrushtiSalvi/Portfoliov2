'use client';

import '@/app/globals.css';
import Header from '@/components/portfolio/Header';
import ThemeLoader from '@/components/ThemeProviderFromDB';
import { ThemeProvider } from 'next-themes';
import Footer from '@/components/portfolio/Footer';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ThemeLoader theme={{ primaryColor: 'var(--primary)', darkMode: false }} />
      <body className="bg-[var(--background)] text-[var(--foreground)]">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <div className="flex flex-col min-h-screen">
            <div className='sticky top-0 z-[9999]'>
              <Header />
            </div>
            <main className="flex-1 overflow-scroll">{children}</main>
            <div className='sticky bottom-0 z-[9999]'>
              <Footer />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
