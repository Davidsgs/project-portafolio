import type { Metadata } from 'next';
import { Caveat, Poppins, Space_Grotesk } from 'next/font/google';
import '../globals.css';
import { getDictionary } from '../i18n';
import { Navigation } from '@/components/layout/Navigation';
import { SceneAurora } from '@/components/ui/SceneAurora';
import { GlassTier } from '@/components/ui/GlassTier';
import type { Locale } from '@/types';
import dynamic from 'next/dynamic';

const Footer = dynamic(() => import('@/components/layout/Footer').then(mod => mod.Footer));

const poppins = Poppins({ weight: ['400', '500', '600', '700'], subsets: ['latin'], variable: '--font-poppins', display: 'swap' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', display: 'swap' });
// Handwritten look for one rotating headline phrase; not preloaded since it's below the fold
const caveat = Caveat({ weight: ['700'], subsets: ['latin'], variable: '--font-hand', display: 'swap', preload: false });

const TITLE = 'Noster Labs | Digital Products Studio';
const DESCRIPTION: Record<Locale, string> = {
  en: 'High-end digital products, where code meets design.',
  es: 'Productos digitales de alto nivel, donde el código se encuentra con el diseño.',
};

// Share card per locale: public/og/og-{lang}.jpg, rendered from docs/og/12-horizonte.html (docs/og/render.sh)
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const description = DESCRIPTION[lang];
  const image = {
    url: `/og/og-${lang}.jpg`,
    width: 1200,
    height: 630,
    alt: lang === 'es'
      ? 'Noster Labs: webs, apps y automatizaciones que hacen crecer tu negocio.'
      : 'Noster Labs: websites, apps and automations that grow your business.',
  };
  return {
    metadataBase: new URL('https://nosterlabs.com'),
    title: TITLE,
    description,
    openGraph: {
      type: 'website',
      siteName: 'Noster Labs',
      title: TITLE,
      description,
      url: `/${lang}`,
      locale: lang === 'es' ? 'es_ES' : 'en_US',
      alternateLocale: lang === 'es' ? 'en_US' : 'es_ES',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: TITLE, description, images: [image] },
  };
}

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
        <link rel="preload" href="/logo.svg?v=2" as="image" type="image/svg+xml" fetchPriority="high" />
      </head>
      <body className={`${poppins.variable} ${spaceGrotesk.variable} ${caveat.variable} bg-[#0B0F14] text-[#E6EDF3] font-body selection:bg-[#4DA3FF]/30 overflow-x-clip select-none`}>
        <div className="noise-overlay grain" aria-hidden="true" />
        <SceneAurora />
        <GlassTier />

        <Navigation dict={dict.nav} lang={lang} />
        {children}
        <Footer dict={dict.footer} />
      </body>
    </html>
  );
}
