import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import styles from './Slider.module.scss';
import { IHistoryEvent } from '../../../types';
import gsap from 'gsap';
import { Navigation, Pagination } from 'swiper/modules';
import ArrowSlideIcon from '../../../assets/icons/arrow-slide.svg';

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
            <ArrowSlideIcon className={styles.icon} />
          </button>

          <button
            ref={nextRef}
            className={`${styles.sliderBtn} ${styles.next}  ${activeIndex === total - 3 ? styles.hidden : ''}`}
          >
            <ArrowSlideIcon className={styles.icon} />
          </button>
        </div>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={80}
          slidesPerView={3}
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
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            220: {
              slidesPerView: 1,
              spaceBetween: 120,
            },
            320: {
              slidesPerView: 1.5,
              spaceBetween: 35,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 80,
            },
          }}
        >
          {events.map((e, i) => (
            <SwiperSlide key={i} className={styles.slide}>
              <div className={styles.slideYear}>{e.year}</div>
              <div className={styles.slideText}>{e.description}</div>
            </SwiperSlide>
          ))}
        </Swiper>
        {/* <div className={styles.pagination} /> */}
      </div>
    </div>
  );
});
