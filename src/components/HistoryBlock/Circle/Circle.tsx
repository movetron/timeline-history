import styles from './Circle.module.scss';
import { ITimePeriod } from '../../../types/index';
import { forwardRef } from 'react';

interface Props {
  periods: ITimePeriod[];
  activeIndex: number;
  onSelect: (i: number) => void;
}

export const Circle = forwardRef<HTMLDivElement, Props>(
  ({ periods, activeIndex, onSelect }, ref) => {
    const angleStep = 360 / periods.length;
    const radius = 265;

    return (
      <div className={styles.circleWrapper}>
        <div ref={ref} className={styles.circle}>
          {periods.map((p, i) => {
            const angle = (angleStep * i * Math.PI) / 180;
            const x = radius * Math.cos(angle);
            const y = radius * Math.sin(angle);

            return (
              <div
                key={p.id}
                className={`${styles.dot} ${i === activeIndex ? styles.active : ''}`}
                style={{
                  top: '50%',
                  left: '50%',
                  transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                }}
                onClick={() => onSelect(i)}
              >
                <span className={styles.index}>{i + 1}</span>
                {i === activeIndex && <span className={styles.label}>{p.title}</span>}
              </div>
            );
          })}
        </div>
      </div>
    );
  },
);
