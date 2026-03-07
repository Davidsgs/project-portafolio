"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import TransitionSection from "@/components/TransitionSection";
import ValuePropSection from "@/components/ValuePropSection";
import ContactSection from "@/components/ContactSection";

export default function FullPageSlider() {
    return (
        <Swiper
            direction={'vertical'}
            slidesPerView={1}
            spaceBetween={0}
            mousewheel={true}
            pagination={{
                clickable: true,
            }}
            speed={800}
            modules={[Mousewheel, Pagination]}
            className="global-swiper-container"
        >
            <SwiperSlide>
                <HeroSection />
            </SwiperSlide>
            <SwiperSlide>
                <AboutSection />
            </SwiperSlide>
            <SwiperSlide>
                <TransitionSection />
            </SwiperSlide>
            <SwiperSlide>
                <ValuePropSection />
            </SwiperSlide>
            <SwiperSlide>
                <ContactSection />
            </SwiperSlide>
        </Swiper>
    );
}
