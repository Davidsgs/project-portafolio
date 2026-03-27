/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-page-custom-font */
"use client";
import React from 'react';
import { motion } from 'framer-motion';

import { MonitorCog, Code2, Bot, DraftingCompass, ChartLine, Handshake, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react';
import SpotlightCards from '@/components/kokonutui/spotlight-cards';

export default function ServicesSection({ dict }: { dict: any }) {
  const services = [
    {
      icon: DraftingCompass,
      title: dict.s1Title,
      description: dict.s1Desc,
      color: "#4DA3FF",
    },
    {
      icon: Handshake,
      title: dict.s2Title,
      description: dict.s2Desc,
      color: "#00D1B2",
    },
    {
      icon: Code2,
      title: dict.s3Title,
      description: dict.s3Desc,
      color: "#584DB4",
    },
    {
      icon: Bot,
      title: dict.s4Title,
      description: dict.s4Desc,
      color: "#584DB4",
    },
    {
      icon: MonitorCog,
      title: dict.s5Title,
      description: dict.s5Desc,
      color: "#4DA3FF",
    },
    {
      icon: ChartLine,
      title: dict.s6Title,
      description: dict.s6Desc,
      color: "#00D1B2",
    },
    {
      icon: RefreshCw,
      title: dict.s7Title,
      description: dict.s7Desc,
      color: "#00D1B2",
    },
    {
      icon: ShieldCheck,
      title: dict.s8Title,
      description: dict.s8Desc,
      color: "#584DB4",
    },
    {
      icon: Sparkles,
      title: dict.s9Title,
      description: dict.s9Desc,
      color: "#4DA3FF",
    }
  ];

  return (
    <section className="min-h-screen flex flex-col justify-center py-20 relative z-10 bg-[#0B0F14]" id="services">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full">
        <SpotlightCards
          items={services}
          eyebrow={dict.label}
          heading={dict.title}
          viewMoreText={dict.viewMore}
          viewLessText={dict.viewLess}
          className="bg-transparent dark:bg-transparent"
        />
      </div>
    </section>
  );
}
