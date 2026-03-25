/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import { getDictionary } from '../i18n';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Noster Labs - The Digital Alchemist',
  description: 'Premium Web Engineering',
};

// Next.js 14+ best practices for static paths
export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'es' }];
}

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams.lang === 'es' ? 'es' : 'en') as 'en' | 'es';
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} className="dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet" />
        <meta name="apple-mobile-web-app-title" content="Noster" />
      </head>
      <body className={`${inter.variable} bg-surface text-on-surface font-body selection:bg-primary-container selection:text-on-primary`}>
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="nebula-glow bg-brand-purple w-[800px] h-[800px] -top-[200px] -left-[200px]"></div>
          <div className="nebula-glow bg-brand-blue w-[600px] h-[600px] top-[20%] -right-[100px]"></div>
          <div className="nebula-glow bg-brand-cyan w-[700px] h-[700px] top-[50%] -left-[150px]"></div>
          <div className="nebula-glow bg-brand-purple w-[800px] h-[800px] bottom-[10%] right-[0px]"></div>
        </div>

        <Navigation dict={dict.nav} />
        {children}
        <Footer dict={dict.footer} />
      </body>
    </html>
  );
}
