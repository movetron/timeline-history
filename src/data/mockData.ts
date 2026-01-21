import { ITimePeriod } from '../types/index';
export const data: ITimePeriod[] = [
  {
    id: 1,
    title: 'Технологии',
    startYear: 1980,
    endYear: 1986,
    events: [
      {
        year: 1980,
        description:
          '13 сентября — частное солнечное затмение, видимое в Южной Африке и части Антарктиды',
      },
      {
        year: 1982,
        description:
          'Телескоп «Хаббл» обнаружил самую удалённую из всех обнаруженных галактик, получившую обозначение GN-z11',
      },
      {
        year: 1984,
        description:
          'Компания Tesla официально представила первый в мире электрический грузовик Tesla Semi',
      },
      {
        year: 1985,
        description:
          'Компания Tesla официально представила первый в мире электрический грузовик Tesla Semi',
      },
    ],
  },
  {
    id: 2,
    title: 'Кино',
    startYear: 1987,
    endYear: 1991,
    events: [
      { year: 1987, description: 'Хищник ' },
      { year: 1988, description: 'Крепкий орешек' },
      { year: 1990, description: 'Один дома' },
      { year: 1991, description: 'Терминатор 2' },
    ],
  },
  {
    id: 3,
    title: 'Литература',
    startYear: 1992,
    endYear: 1997,
    events: [
      { year: 1992, description: 'Омон Ра' },
      { year: 1996, description: 'Бойцовский клуб' },
      { year: 1997, description: 'Гарри Поттер и философский камень' },
    ],
  },
  {
    id: 4,
    title: 'Наука',
    startYear: 1998,
    endYear: 2005,
    events: [
      { year: 1998, description: 'Запуск МКС' },
      { year: 2004, description: 'Графен' },
      { year: 2005, description: 'Зонд Гюйгенс' },
    ],
  },
  {
    id: 5,
    title: 'Космос',
    startYear: 2006,
    endYear: 2014,
    events: [
      { year: 2006, description: 'New Horizons' },
      { year: 2012, description: 'Curiosity на Марсе' },
      { year: 2014, description: 'Миссия Розетта' },
    ],
  },
  {
    id: 6,
    title: 'Спорт',
    startYear: 2015,
    endYear: 2022,
    events: [
      { year: 2015, description: 'Золото Усэйна Болта' },
      { year: 2018, description: 'ЧМ по футболу' },
      { year: 2022, description: 'Олимпиада в Пекине' },
    ],
  },
];
