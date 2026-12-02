import { Fragment } from 'react';

const STEPS = ['Мастер', 'Услуги', 'Дата и время', 'Контакты', 'Подтверждение'];

export default function Steps({ current }) {
  return (
    <div className="steps">
      <ol className="steps__list">
        {STEPS.map((label, index) => {
          const number = index + 1;
          const isDone = number < current;
          const isActive = number === current;

          let itemClass = 'steps__item';
          if (isDone) itemClass += ' steps__item--done';
          if (isActive) itemClass += ' steps__item--active';

          const content = (
            <>
              <span className="steps__circle">{isDone ? '✓' : number}</span>
              <span className="steps__label">{label}</span>
            </>
          );

          return (
            <Fragment key={label}>
              <li className={itemClass}>
                {isDone ? <a className="steps__link" href="#">{content}</a> : content}
              </li>
              {number < STEPS.length && (
                <li
                  className={number < current ? 'steps__line steps__line--done' : 'steps__line'}
                  aria-hidden="true"
                />
              )}
            </Fragment>
          );
        })}
      </ol>
    </div>
  );
}
