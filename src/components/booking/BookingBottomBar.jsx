import { formatFullDate } from '../../data/date.js';

export default function BookingBottomBar({ selectedDay, selectedTime }) {
  let text = 'Выберите дату и время';
  if (selectedDay && selectedTime) text = `${formatFullDate(selectedDay)} • ${selectedTime}`;
  else if (selectedDay) text = `${formatFullDate(selectedDay)} • выберите время`;

  return (
    <div className="summary">
      <div className="summary__info">
        <p className="summary__caption">Ваша запись</p>
        <p className="summary__value">{text}</p>
      </div>
      <button className="button" type="submit" disabled={!selectedDay || !selectedTime}>
        Далее
      </button>
    </div>
  );
}
