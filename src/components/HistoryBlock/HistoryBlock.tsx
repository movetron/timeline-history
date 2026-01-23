import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { data } from '../../data/mockData';
import { Circle } from './Circle/Circle';
import { Slider, SliderRef } from './Slider/Slider';
import styles from './HistoryBlock.module.scss';
import ArrowIcon from '../../assets/icons/arrows-slider-left.svg';

export const HistoryBlock = () => {
  const [active, setActive] = useState(0);
  const startRef = useRef<HTMLSpanElement>(null);
  const endRef = useRef<HTMLSpanElement>(null);

  const period = data[active];

  const sliderRef = useRef<SliderRef>(null);
  const total = data.length;

  const prevPeriod = () => {
    setActive((prev) => {
      const next = prev === 0 ? total - 1 : prev - 1;
      sliderRef.current?.reset();
      return next;
    });
  };

  const nextPeriod = () => {
    setActive((prev) => {
      const next = prev === total - 1 ? 0 : prev + 1;
      sliderRef.current?.reset();
      return next;
    });
  };

  useEffect(() => {
    gsap.fromTo(
      startRef.current,
      { innerText: period.startYear - 5 },
      { innerText: period.startYear, duration: 0.8, snap: { innerText: 1 } },
    );

    gsap.fromTo(
      endRef.current,
      { innerText: period.endYear - 5 },
      { innerText: period.endYear, duration: 0.8, snap: { innerText: 1 } },
    );
  }, [active]);

  return (
    <section className={styles.history}>
      <div className={styles.bgLines}>
        <div className={styles.verticalLine} />
        <div className={styles.horizontalLine} />
      </div>
      <div className={styles.contentWrapper}>
        <div className={styles.title}>
          <h1>
            Исторические
            <br />
            даты
          </h1>
        </div>
        <div className={styles.years}>
          <span ref={startRef} className={styles.start} />
          <span ref={endRef} className={styles.end} />
        </div>
        <div className={styles.circleContainer}>
          <Circle periods={data} activeIndex={active} onSelect={setActive} />
        </div>

        <div className={styles.mobileTitle}>
          <h2>{period.title}</h2>
        </div>

        <div className={styles.sliderContainer}>
          <div className={styles.periodNav}>
            <div className={styles.counter}>
              {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </div>

            <div className={styles.buttons}>
              <button onClick={prevPeriod} className={styles.btn} disabled={active === 0}>
                <ArrowIcon className={styles.icon} />
              </button>

              <button onClick={nextPeriod} className={styles.btn} disabled={active === total - 1}>
                <ArrowIcon className={`${styles.icon} ${styles.iconRight}`} />
              </button>
            </div>
          </div>
          <div className={styles.sliderViewport}>
            <Slider ref={sliderRef} events={period.events} />
          </div>
        </div>
      </div>
    </section>
  );
};
