import styles from './Circle.module.scss';
import { ITimePeriod } from '../../../types/index';
import { forwardRef, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface Props {
  periods: ITimePeriod[];
  activeIndex: number;
  onSelect: (i: number) => void;
}

export const Circle: React.FC<Props> = ({ periods, activeIndex, onSelect }) => {
  const circleRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [showLabel, setShowLabel] = useState(true);

  const radius = 265;
  const angleStep = 360 / periods.length;

  useEffect(() => {
    if (!circleRef.current) return;

    setShowLabel(false);

    // const targetRotation = 45 - activeIndex * angleStep; //% 360
    const targetRotation = -(activeIndex * 60);
    const tl = gsap.timeline({
      onComplete: () => setShowLabel(true),
    });

    tl.to(
      circleRef.current,
      {
        rotation: targetRotation,
        duration: 1,
        ease: 'power2.inOut',
      },
      0,
    );
    const validItems = itemsRef.current.filter((el) => el !== null);
    tl.to(
      validItems,
      {
        rotation: -targetRotation,
        duration: 1,
        ease: 'power2.inOut',
      },
      0,
    );
  }, [activeIndex]);

  return (
    <div className={styles.circleWrapper}>
      <div ref={circleRef} className={styles.circle}>
        {periods.map((p, i) => {
          const startAngle = -60;
          const currentAngle = startAngle + i * 60;

          const angle = (currentAngle * Math.PI) / 180;
          const x = radius * Math.cos(angle);
          const y = radius * Math.sin(angle);

          return (
            <div
              key={p.id}
              ref={(el) => {
                itemsRef.current[i] = el;
              }}
              className={`${styles.dotWrapper} ${i === activeIndex ? styles.active : ''}`}
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                // transform: `translate(-50%, -50%) rotate(calc(-1 * var(--total-rotation)))`,
              }}
              onClick={() => onSelect(i)}
            >
              <div
                ref={(el) => {
                  itemsRef.current[i] = el;
                }}
                className={styles.dotRotateWrapper}
              >
                <div className={styles.dot}>
                  <span className={styles.index}>{i + 1}</span>
                </div>

                <span
                  className={`
                  ${styles.label} 
                  ${i === activeIndex && showLabel ? styles.visible : ''}
                `}
                >
                  {p.title}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
