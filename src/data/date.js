export const MONTHS_NOMINATIVE = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

export const MONTHS_GENITIVE = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

export const DAYS_OF_WEEK = [
  'Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота',
];

export const WEEKDAYS_SHORT = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const offset = (firstDay.getDay() + 6) % 7;
  const weeks = [];

  for (let w = 0; w < 6; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(year, month, 1 - offset + w * 7 + d);
      week.push({
        day: date.getDate(),
        month: date.getMonth(),
        year: date.getFullYear(),
        isCurrentMonth: date.getMonth() === month,
      });
    }
    if (w > 3 && !week.some((cell) => cell.isCurrentMonth)) break;
    weeks.push(week);
  }
  return weeks;
}

export function compareDates(date1, date2) {
  const a = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate());
  const b = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate());
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

export function isDateSelectable(day, month, year, today) {
  return compareDates(new Date(year, month, day), today) >= 0;
}

export function isSameDay(a, b) {
  return Boolean(a && b) && a.day === b.day && a.month === b.month && a.year === b.year;
}

export function formatFullDate({ day, month, year }) {
  const weekday = DAYS_OF_WEEK[new Date(year, month, day).getDay()];
  return `${weekday}, ${day} ${MONTHS_GENITIVE[month]} ${year}`;
}

export function monthsFromToday(month, year, today) {
  return (year - today.getFullYear()) * 12 + (month - today.getMonth());
}
