import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Suspense } from 'react';
import './globals.css';
import { DotMatrixCanvas } from '@/components/DotMatrixCanvas';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'Nurlianto Aldi | eNACode',
    template: '%s | eNACode',
  },
  description:
    'Backend & Systems Engineer — Portfolio, Project Case Studies, Devlog Blog, and Technical Articles.',
  icons: {
    icon: '/images/thumbnail.png',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="id"
      data-theme="light"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative overflow-x-hidden">
        <DotMatrixCanvas />
        <div className="relative z-10 flex-1 flex flex-col">
          <Suspense
            fallback={
              <header
                className="sticky top-0 z-20 border-b h-[74px]"
                style={{ backgroundColor: 'var(--bg-nav)', borderColor: 'var(--border-subtle)' }}
              />
            }
          >
            <Navbar />
          </Suspense>
          <main className="flex-1 flex flex-col max-w-[1140px] w-full mx-auto px-5 py-8 md:py-10">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
