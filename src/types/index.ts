// src/components/HistoryBlock/types/index.ts

// Одно событие внутри временного отрезка
export interface IHistoryEvent {
  year: number;
  description: string;
}

// Временной отрезок (одна точка на круге)
export interface ITimePeriod {
  id: number;
  title: string; // Название темы (например, "Кино", "Литература")
  startYear: number; // Год начала периода (большая цифра слева)
  endYear: number; // Год конца периода (большая цифра справа)
  events: IHistoryEvent[]; // Массив событий для слайдера
}

// Пропсы для основного компонента
export interface IHistoryBlockProps {
  periods: ITimePeriod[];
}
