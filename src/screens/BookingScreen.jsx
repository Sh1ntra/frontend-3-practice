import { useState } from 'react';
import Steps from '../components/booking/Steps.jsx';
import CalendarHeader from '../components/booking/CalendarHeader.jsx';
import CalendarGrid from '../components/booking/CalendarGrid.jsx';
import TimeSlots from '../components/booking/TimeSlots.jsx';
import BookingBottomBar from '../components/booking/BookingBottomBar.jsx';
import { formatFullDate, monthsFromToday } from '../data/date.js';
import { findFirstAvailableDay, getSlotsForDay } from '../data/slots.js';

const TODAY = new Date();
const MAX_MONTHS_AHEAD = 3;
const FIRST_DAY = findFirstAvailableDay(TODAY);

export default function BookingScreen() {
  const [currentMonth, setCurrentMonth] = useState(FIRST_DAY.month);
  const [currentYear, setCurrentYear] = useState(FIRST_DAY.year);
  const [selectedDay, setSelectedDay] = useState(FIRST_DAY);
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots, setSlots] = useState(
    () => getSlotsForDay(FIRST_DAY.day, FIRST_DAY.month, FIRST_DAY.year, TODAY),
  );

  const monthOffset = monthsFromToday(currentMonth, currentYear, TODAY);

  function changeMonth(step) {
    const date = new Date(currentYear, currentMonth + step, 1);
    setCurrentMonth(date.getMonth());
    setCurrentYear(date.getFullYear());
  }

  function handleDayClick(cell) {
    const day = { day: cell.day, month: cell.month, year: cell.year };
    setSelectedDay(day);
    setSelectedTime(null);
    setSlots(getSlotsForDay(day.day, day.month, day.year, TODAY));
  }

  function handleTimeClick(time) {
    setSelectedTime(time);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!selectedDay || !selectedTime) return;
    alert(`Вы выбрали: ${formatFullDate(selectedDay)}, ${selectedTime}`);
  }

  return (
    <>
      <Steps current={3} />

      <main className="main">
        <div className="page-title">
          <a className="back-link" href="#">← Назад</a>
          <h1 className="page-title__heading">Выберите дату и время</h1>
          <p className="page-title__subtitle">Прошедшие дни и занятое время выбрать нельзя</p>
        </div>

        <form className="booking" onSubmit={handleSubmit}>
          <section className="calendar" aria-labelledby="calendar-title">
            <CalendarHeader
              month={currentMonth}
              year={currentYear}
              canGoPrev={monthOffset > 0}
              canGoNext={monthOffset < MAX_MONTHS_AHEAD}
              onPrev={() => changeMonth(-1)}
              onNext={() => changeMonth(1)}
            />
            <CalendarGrid
              month={currentMonth}
              year={currentYear}
              today={TODAY}
              selectedDay={selectedDay}
              onDayClick={handleDayClick}
            />
          </section>

          <TimeSlots
            selectedDay={selectedDay}
            slots={slots}
            selectedTime={selectedTime}
            onTimeClick={handleTimeClick}
          />

          <BookingBottomBar selectedDay={selectedDay} selectedTime={selectedTime} />
        </form>
      </main>
    </>
  );
}
