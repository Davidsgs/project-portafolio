import React from 'react';
import { getDictionary } from '../i18n';
import HeroSection from '@/components/landing/HeroSection';
import AboutSection from '@/components/landing/AboutSection';
import ServicesSection from '@/components/landing/ServicesSection';
import PortfolioSection from '@/components/landing/PortfolioSection';
import ContactSection from '@/components/landing/ContactSection';

export default async function Page({ params }: { params: Promise<{ lang: 'en' | 'es' }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <main className="flex flex-col flex-grow relative w-full pt-16">
      <HeroSection dict={dict.hero} />
      <ServicesSection dict={dict.services} />
      <PortfolioSection dict={dict.portfolio} />
      <ContactSection dict={dict.contact} />
      <AboutSection dict={dict.about} />
    </main>
  );
}
