import { MONTHS_GENITIVE } from '../../data/date.js';

export default function TimeSlots({ selectedDay, slots, selectedTime, onTimeClick }) {
  const hasFree = slots.some((slot) => !slot.busy);

  return (
    <section className="slots" aria-labelledby="slots-title">
      <h2 className="slots__title" id="slots-title">
        {selectedDay
          ? `Время на ${selectedDay.day} ${MONTHS_GENITIVE[selectedDay.month]}`
          : 'Доступное время'}
      </h2>

      <div className="slots__grid">
        {!selectedDay && <p className="slots__empty">Сначала выберите день</p>}
        {selectedDay && !hasFree && <p className="slots__empty">На этот день свободного времени нет</p>}

        {selectedDay && hasFree && slots.map((slot) => {
          let className = 'slot';
          if (slot.busy) className += ' slot--busy';
          if (slot.time === selectedTime) className += ' slot--selected';

          return (
            <button
              key={slot.time}
              className={className}
              type="button"
              disabled={slot.busy}
              onClick={() => onTimeClick(slot.time)}
            >
              <span className="slot__time">{slot.time}</span>
              {slot.busy && <span className="slot__note">Занято</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
