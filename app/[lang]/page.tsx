import React from 'react';
import { getDictionary } from '../i18n';
import { HeroSection } from '@/components/sections/HeroSection';
import { ScrollBar } from '@/components/ui/ScrollBar';
import type { Locale } from '@/types';
import dynamic from 'next/dynamic';

const AboutSection = dynamic(() => import('@/components/sections/AboutSection').then((mod) => mod.AboutSection));
const ServicesSection = dynamic(() => import('@/components/sections/ServicesSection').then((mod) => mod.ServicesSection));
const PortfolioSection = dynamic(() => import('@/components/sections/PortfolioSection').then((mod) => mod.PortfolioSection));
const ContactSection = dynamic(() => import('@/components/sections/ContactSection').then((mod) => mod.ContactSection));
const TeamSection = dynamic(() => import('@/components/sections/TeamSection').then((mod) => mod.TeamSection));
const WhatsAppButton = dynamic(() => import('@/components/ui/WhatsAppButton').then((mod) => mod.WhatsAppButton));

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
