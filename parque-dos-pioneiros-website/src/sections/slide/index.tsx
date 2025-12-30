// @ts-ignore
import React from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { Navigation } from 'swiper/modules';

import './style.css';

export default function  SliderSection() {
  return (
    <section className="slider-section">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination, Navigation]}
        slidesPerView={1}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        effect="fade"
        pagination={{ clickable: true }}
        
        navigation
      >
        <SwiperSlide>
          <img src="/images/slides/bg.jpg" alt="Slide 1" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/images/slides/agenda.jpg" alt="Slide 2" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/images/slides/noticia.jpg" alt="Slide 3" />
        </SwiperSlide>
      </Swiper>
    </section>
  );
};
