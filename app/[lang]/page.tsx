import React from 'react';
import { getDictionary } from '../i18n';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { TeamSection } from '@/components/sections/TeamSection';
import { ScrollBar } from '@/components/ui/ScrollBar';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import type { Locale } from '@/types';

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as Locale;
  const dict = await getDictionary(lang);

  return (
    <main className="flex flex-col flex-grow relative w-full">
      <ScrollBar />
      <HeroSection dict={dict.hero} heroStyle="video" />
      <ServicesSection dict={dict.services} />
      <ContactSection dict={dict.contact} />
      <PortfolioSection dict={dict.portfolio} />
      <AboutSection dict={dict.about} />
      <TeamSection dict={dict.team} />
      <WhatsAppButton />
    </main>
  );
}
