import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { data } from '../../data/mockData';
import { Circle } from './Circle/Circle';
import { Slider } from './Slider/Slider';
import styles from './HistoryBlock.module.scss';

export const HistoryBlock = () => {
  const [active, setActive] = useState(0);
  const startRef = useRef<HTMLSpanElement>(null);
  const endRef = useRef<HTMLSpanElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  const period = data[active];

  useEffect(() => {
    gsap.to(circleRef.current, {
      rotate: -active * (360 / data.length),
      duration: 1,
      ease: 'power3.out',
    });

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

      <div className={styles.circleWrapper}>
        <div ref={circleRef} className={styles.circle}>
          <Circle periods={data} activeIndex={active} onSelect={setActive} />
        </div>
      </div>

      <div className={styles.slider}>
        <Slider events={period.events} />
      </div>
    </section>
  );
};
