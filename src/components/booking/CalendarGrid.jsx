import {
  WEEKDAYS_SHORT, buildCalendarGrid, compareDates, isDateSelectable, isSameDay,
} from '../../data/date.js';

export default function CalendarGrid({ month, year, today, selectedDay, onDayClick }) {
  const weeks = buildCalendarGrid(year, month);

  return (
    <>
      <ul className="calendar__weekdays">
        {WEEKDAYS_SHORT.map((name) => (
          <li key={name} className="calendar__weekday">{name}</li>
        ))}
      </ul>

      <div className="calendar__days">
        {weeks.map((week, weekIndex) =>
          week.map((cell, dayIndex) => {
            const selectable = cell.isCurrentMonth
              && isDateSelectable(cell.day, cell.month, cell.year, today);
            const isToday = compareDates(new Date(cell.year, cell.month, cell.day), today) === 0;

            const classes = ['day'];
            if (!cell.isCurrentMonth) classes.push('day--outside');
            if (!selectable) classes.push('day--disabled');
            if (isToday) classes.push('day--today');
            if (selectable && isSameDay(cell, selectedDay)) classes.push('day--selected');

            return (
              <button
                key={weekIndex * 7 + dayIndex}
                className={classes.join(' ')}
                type="button"
                disabled={!selectable}
                onClick={() => onDayClick(cell)}
              >
                {cell.day}
              </button>
            );
          }),
        )}
      </div>
    </>
  );
}
