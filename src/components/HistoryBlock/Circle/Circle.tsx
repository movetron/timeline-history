import styles from './Circle.module.scss';
import { ITimePeriod } from '../../../types/index';
import { forwardRef, useEffect, useRef } from 'react';
import gsap from 'gsap';

interface Props {
  periods: ITimePeriod[];
  activeIndex: number;
  onSelect: (i: number) => void;
}

export const Circle: React.FC<Props> = ({ periods, activeIndex, onSelect }) => {
  const circleRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  const radius = 265;
  const angleStep = 360 / periods.length;

  useEffect(() => {
    if (!circleRef.current) return;
    const targetRotation = (45 - activeIndex * angleStep) % 360;

    // 1. Вращаем само колесо
    gsap.to(circleRef.current, {
      rotation: targetRotation,
      duration: 1,
      ease: 'power2.inOut', // Более плавная анимация
    });

    // 2. Вращаем точки в обратную сторону (Counter-rotation), чтобы цифры не переворачивались
    gsap.to(itemsRef.current, {
      rotation: -targetRotation,
      duration: 1,
      ease: 'power2.inOut',
    });
  }, [activeIndex, angleStep]);

  return (
    <div className={styles.circleWrapper}>
      <div ref={circleRef} className={styles.circle}>
        {periods.map((p, i) => {
          const angle = (angleStep * i * Math.PI) / 180;
          const x = radius * Math.cos(angle - Math.PI / 2);
          const y = radius * Math.sin(angle - Math.PI / 2);

          return (
            <div
              key={p.id}
              ref={(el) => {
                itemsRef.current[i] = el;
              }}
              className={`${styles.dot} ${i === activeIndex ? styles.active : ''}`}
              style={{
                top: '50%',
                left: '50%',
                transform: `translate(${x}px, ${y}px)`,
                marginTop: -3,
                marginLeft: -3,
              }}
              onClick={() => onSelect(i)}
            >
              <span className={styles.index}>{i + 1}</span>
              <span className={styles.label}>{p.title}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
