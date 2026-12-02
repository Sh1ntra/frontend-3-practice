import { compareDates } from './date.js';

const WEEKDAY_SLOTS = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];
const WEEKEND_SLOTS = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

function isSlotTaken(day, month, year, time) {
  const hour = parseInt(time, 10);
  return (day * 31 + (month + 1) * 17 + year + hour * 7) % 4 === 0;
}

export function getSlotsForDay(day, month, year, now) {
  const weekday = new Date(year, month, day).getDay();
  const times = weekday === 0 || weekday === 6 ? WEEKEND_SLOTS : WEEKDAY_SLOTS;
  const isToday = compareDates(new Date(year, month, day), now) === 0;

  return times.map((time) => {
    const isPast = isToday && parseInt(time, 10) <= now.getHours();
    return { time, busy: isPast || isSlotTaken(day, month, year, time) };
  });
}

export function findFirstAvailableDay(today) {
  for (let i = 0; i < 60; i++) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    const slots = getSlotsForDay(date.getDate(), date.getMonth(), date.getFullYear(), today);
    if (slots.some((slot) => !slot.busy)) {
      return { day: date.getDate(), month: date.getMonth(), year: date.getFullYear() };
    }
  }
  return { day: today.getDate(), month: today.getMonth(), year: today.getFullYear() };
}
