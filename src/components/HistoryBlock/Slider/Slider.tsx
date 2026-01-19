import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { useEffect, useRef, useState } from 'react';
import styles from './Slider.module.scss';
import { IHistoryEvent } from '../../../types';
import gsap from 'gsap';
import { Navigation } from 'swiper/modules';

import { ChevronLeft, ChevronRight } from '../Icons';

export const Slider = ({ events }: { events: IHistoryEvent[] }) => {
  const swiperRef = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = events.length;

  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!swiperRef.current) return;

    gsap.fromTo(
      `.${styles.slide}`,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
      },
    );
  }, [events]);

  return (
    <div className={styles.sliderWrapper}>
      {/* Навигация как в Figma */}
      <div className={styles.navBlock}>
        <div className={styles.counter}>
          {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </div>

        <div className={styles.buttons}>
          <button ref={prevRef} className={styles.btn} disabled={activeIndex === 0}>
            <ChevronLeft />
          </button>

          <button ref={nextRef} className={styles.btn} disabled={activeIndex === total - 1}>
            <ChevronRight />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        slidesPerView={3}
        spaceBetween={40}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        onBeforeInit={(swiper) => {
          // важно: прокидываем кнопки ДО инициализации
          // @ts-ignore
          swiper.params.navigation.prevEl = prevRef.current;
          // @ts-ignore
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
      >
        {events.map((e, i) => (
          <SwiperSlide key={i} className={styles.slide}>
            <div className={styles.slideYear}>{e.year}</div>
            <div className={styles.slideText}>{e.description}</div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
