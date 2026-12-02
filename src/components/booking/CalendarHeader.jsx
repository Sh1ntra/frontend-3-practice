import { MONTHS_NOMINATIVE } from '../../data/date.js';

export default function CalendarHeader({ month, year, canGoPrev, canGoNext, onPrev, onNext }) {
  return (
    <div className="calendar__header">
      <h2 className="calendar__month" id="calendar-title">
        {MONTHS_NOMINATIVE[month]} {year}
      </h2>
      <div className="calendar__controls">
        <button className="calendar__arrow" type="button" aria-label="Предыдущий месяц"
          disabled={!canGoPrev} onClick={onPrev}>‹</button>
        <button className="calendar__arrow" type="button" aria-label="Следующий месяц"
          disabled={!canGoNext} onClick={onNext}>›</button>
      </div>
    </div>
  );
}
