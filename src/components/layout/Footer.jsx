import mapPinIcon from '../../assets/map-pin.svg';
import phoneIcon from '../../assets/phone.svg';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__columns">
          <div className="footer__column">
            <a className="footer__logo" href="#">LOGO</a>
            <p className="footer__text">Дружелюбное описание услуг</p>
          </div>

          <div className="footer__column">
            <h3 className="footer__title">Контакты</h3>
            <ul className="footer__list">
              <li className="footer__item">
                <img className="footer__icon" src={mapPinIcon} alt="" />
                ул. Садовая, 15, Москва
              </li>
              <li className="footer__item">
                <img className="footer__icon" src={phoneIcon} alt="" />
                <a className="footer__link" href="tel:+74951234567">+7 (495) 123-45-67</a>
              </li>
            </ul>
          </div>

          <div className="footer__column">
            <h3 className="footer__title">Режим работы</h3>
            <p className="footer__text">Пн–Пт: 9:00 – 21:00</p>
            <p className="footer__text">Сб–Вс: 10:00 – 19:00</p>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">© 2026. Все права защищены.</p>
          <a className="footer__link footer__link--small" href="#">Политика конфиденциальности</a>
        </div>
      </div>
    </footer>
  );
}
