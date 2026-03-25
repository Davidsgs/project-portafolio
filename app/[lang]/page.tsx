import React from 'react';
import { getDictionary } from '../i18n';
import HeroSection from '@/components/landing/HeroSection';
import AboutSection from '@/components/landing/AboutSection';
import ServicesSection from '@/components/landing/ServicesSection';
import PortfolioSection from '@/components/landing/PortfolioSection';
import ContactSection from '@/components/landing/ContactSection';

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams.lang === 'es' ? 'es' : 'en') as 'en' | 'es';
  const dict = await getDictionary(lang);

  return (
    <main className="flex flex-col flex-grow relative w-full pt-16">
      <HeroSection dict={dict.hero} />
      <AboutSection dict={dict.about} />
      <ServicesSection dict={dict.services} />
      <PortfolioSection dict={dict.portfolio} />
      <ContactSection dict={dict.contact} />
    </main>
  );
}
