/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-page-custom-font */
"use client";
import React, { useRef, useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { Autoplay, Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';

export default function PortfolioSection({ dict }: { dict: any }) {
  const swiperRef = useRef<SwiperType | null>(null);

  // Expanded list so carousel can loop properly
  const projects = [
    {
      title: "PAS Solutions",
      category: `${dict.pasSolutions.category}` + " / 2026",
      image: "/images/portfolio/pas-solutions.webp",
      description: `${dict.pasSolutions.description}`,
      link: "https://www.pasoluciones.com.ar"
    },
    {
      title: "Cuentas Claras",
      category: `${dict.cuentasClaras.category}` + " / 2025",
      image: "/images/portfolio/cuentas-claras.webp",
      description: `${dict.cuentasClaras.description}`,
      link: "https://davidsgs.github.io/Cuentas-Claras-PWA/"
    },
    {
      title: `${dict.yourDesign.title}`,
      category: `${dict.yourDesign.category}`,
      image: "/images/portfolio/webpage.webp",
      description: `${dict.yourDesign.description}`
    },
    {
      title: `${dict.yourDesign.title}`,
      category: `${dict.yourDesign.category}`,
      image: "/images/portfolio/webpage.webp",
      description: `${dict.yourDesign.description}`
    }
  ];

  const logos = ["LOGO 1", "LOGO 2", "LOGO 3", "LOGO 4", "LOGO 5", "LOGO 6"];

  const handlePrev = useCallback(() => {
    if (!swiperRef.current) return;
    swiperRef.current.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    if (!swiperRef.current) return;
    swiperRef.current.slideNext();
  }, []);

  // Hydration safety for Swiper
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="min-h-screen flex flex-col justify-center py-20 relative z-10 bg-[#0B0F14] overflow-hidden" id="portfolio">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full">
        <motion.div
          className="text-center mb-12 md:mb-16 flex flex-col items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#00D1B2] uppercase tracking-[0.15em] font-bold text-xs mb-4 block">
            {dict?.label || "Portafolio"}
          </span>
          <h2 className="text-[2.5rem] md:text-[3.5rem] leading-[1.1] font-black tracking-tight text-[#E6EDF3] max-w-2xl">
            {dict?.title || "Proyectos Destacados"}
          </h2>
        </motion.div>

        {/* Carousel Section */}
        <div className="relative mb-16 w-full max-w-6xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="hidden md:flex absolute left-[-1.5rem] lg:left-[-3rem] top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center rounded-full text-[#E6EDF3] transition-colors hover:text-[#E6EDF3]/20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="hidden md:flex absolute right-[-1.5rem] lg:right-[-3rem] top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center rounded-full text-[#E6EDF3] transition-colors hover:text-[#E6EDF3]/20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {mounted && (
            <Swiper
              modules={[Autoplay, Navigation]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 1.5 },
                1024: { slidesPerView: 3 },
              }}
              loop={true}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              className="w-full pb-8 px-2"
            >
              {projects.map((item, idx) => (
                <SwiperSlide key={idx} className="flex h-auto">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex flex-col w-full bg-[#0E1218] rounded-2xl overflow-hidden border border-[#E6EDF3]/5 group hover:border-[#E6EDF3]/20 transition-colors h-full"
                  >
                    {/* Top Image */}
                    <a href={item.link} target="_blank" rel="noopener noreferrer">
                      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#1A202A] cursor-pointer">

                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/60 to-transparent"></div>
                      </div>
                    </a>
                    {/* Bottom Details */}
                    <div className="p-6 md:p-8 flex flex-col flex-1 bg-[#0E1218]">
                      <span className="text-[#00D1B2] text-xs font-bold tracking-wider uppercase mb-2 block">
                        {item.category}
                      </span>
                      <h3 className="text-xl md:text-2xl font-black text-[#E6EDF3] mb-3">
                        {item.title}
                      </h3>
                      <p className="text-[#8B9DAE] text-sm md:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>

        {/* Marquee Section */}
        <div className="w-full overflow-hidden flex items-center relative py-12">

          <motion.div
            className="flex whitespace-nowrap items-center w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 20,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {/* We duplicate the list to ensure seamless looping */}
            {Array.from({ length: 12 }).map((_, i) => {
              const staticLogos = ["LOGO 1", "LOGO 2", "LOGO 3", "LOGO 4", "LOGO 5", "LOGO 6"];
              return (
                <div
                  key={i}
                  className="mx-8 md:mx-16 text-3xl md:text-5xl font-black text-[#E6EDF3]/10 uppercase tracking-widest whitespace-nowrap"
                >
                  {staticLogos[i % staticLogos.length]}
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
