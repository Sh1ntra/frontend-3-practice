# Задание 3. Основы React

Страница «Выбор даты и времени» барбершопа, переписанная с нативного JS на React.

## Запуск

```bash
npm install
npm run dev
```

Откройте адрес, который напишет Vite (обычно http://localhost:5173).

## Структура

```
src/
├── main.jsx                      — точка входа
├── App.jsx                       — шапка + экран записи + подвал
├── index.css                     — базовый сброс стилей
├── styles/styles.css             — стили страницы (из прошлой практики)
├── assets/                       — иконки подвала
├── data/
│   ├── date.js                   — чистые функции для дат и названия месяцев/дней
│   └── slots.js                  — слоты времени на день
├── screens/
│   └── BookingScreen.jsx         — состояние (useState) и обработчики
└── components/
    ├── layout/Header.jsx         — шапка с навигацией
    ├── layout/Footer.jsx         — подвал
    └── booking/
        ├── Steps.jsx             — индикатор шагов
        ├── CalendarHeader.jsx    — месяц и стрелки ‹ ›
        ├── CalendarGrid.jsx      — сетка дней
        ├── TimeSlots.jsx         — кнопки-слоты
        └── BookingBottomBar.jsx  — нижняя панель с датой и временем
```
