import styles from './Circle.module.scss';
import { ITimePeriod } from '../../../types/index';

interface Props {
  periods: ITimePeriod[];
  activeIndex: number;
  onSelect: (i: number) => void;
}

export const Circle = ({ periods, activeIndex, onSelect }: Props) => {
  const angleStep = 360 / periods.length;
  const radius = 265;

  return (
    <>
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
              transform: `translate(${x}px, ${y}px)`,
            }}
            onClick={() => onSelect(i)}
          >
            {i === activeIndex && <span className={styles.label}>{p.title}</span>}
          </div>
        );
      })}
    </>
  );
};
