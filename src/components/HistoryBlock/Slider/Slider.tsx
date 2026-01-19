import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import styles from './Slider.module.scss';
import { IHistoryEvent } from '../../../types';
import gsap from 'gsap';
import { Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from '../Icons';

export interface SliderRef {
  reset: () => void;
}

export const Slider = forwardRef<SliderRef, { events: IHistoryEvent[] }>(({ events }, ref) => {
  const swiperRef = useRef<any>(null);

  useImperativeHandle(ref, () => ({
    reset() {
      swiperRef.current?.slideTo(0, 0);
    },
  }));
  const [activeIndex, setActiveIndex] = useState(0);
  const total = events.length;

  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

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
    <div className={styles.slider}>
      <div className={styles.sliderWrapper}>
        <div className={styles.sliderNav}>
          <button
            ref={prevRef}
            className={`${styles.sliderBtn} ${styles.prev}  ${activeIndex === 0 ? styles.hidden : ''}`}
          >
            <ChevronLeft />
          </button>

          <button
            ref={nextRef}
            className={`${styles.sliderBtn} ${styles.next}  ${activeIndex === total - 3 ? styles.hidden : ''}`}
          >
            <ChevronRight />
          </button>
        </div>

        <Swiper
          modules={[Navigation]}
          slidesPerView={3}
          spaceBetween={40}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.activeIndex);
          }}
          onBeforeInit={(swiper) => {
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
    </div>
  );
});
