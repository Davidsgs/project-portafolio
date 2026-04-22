import type { Metadata } from 'next';
import { Poppins, Space_Grotesk } from 'next/font/google';
import '../globals.css';
import { getDictionary } from '../i18n';
import { Navigation } from '@/components/layout/Navigation';
import type { Locale } from '@/types';
import dynamic from 'next/dynamic';

const Footer = dynamic(() => import('@/components/layout/Footer').then(mod => mod.Footer));

const poppins = Poppins({ weight: ['300', '400', '500', '600', '700'], subsets: ['latin'], variable: '--font-poppins' });
const spaceGrotesk = Space_Grotesk({ weight: ['300', '400', '500', '600', '700'], subsets: ['latin'], variable: '--font-space-grotesk' });

export const metadata: Metadata = {
  title: 'Noster Labs | Digital Products Studio',
  description: 'High-end digital products, where code meets design.',
};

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
  const lang = resolvedParams.lang as Locale;
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} className="dark overflow-x-clip">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet" />
        <link rel="preload" href="/logo.svg" as="image" type="image/svg+xml" fetchPriority="high" />
      </head>
      <body className={`${poppins.variable} ${spaceGrotesk.variable} bg-[#0B0F14] text-[#E6EDF3] font-body selection:bg-[#4DA3FF]/30 overflow-x-clip select-none`}>
        <div className="fixed inset-0 pointer-events-none z-[50] mix-blend-screen">
          <div className="nebula-glow bg-brand-purple w-[800px] h-[800px] -top-[200px] -left-[200px]"></div>
          <div className="nebula-glow bg-brand-blue w-[600px] h-[600px] top-[20%] -right-[100px]"></div>
          <div className="nebula-glow bg-brand-cyan w-[700px] h-[700px] top-[50%] -left-[150px]"></div>
          <div className="nebula-glow bg-brand-purple w-[800px] h-[800px] bottom-[10%] right-[0px]"></div>
        </div>

        <Navigation dict={dict.nav} lang={lang} />
        {children}
        <Footer dict={dict.footer} />
      </body>
    </html>
  );
}
