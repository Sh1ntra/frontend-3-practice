const NAV_LINKS = ['Услуги', 'Онлайн-запись', 'Команда', 'Отзывы', 'Контакты'];

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <a className="header__logo" href="#">LOGO</a>
        <nav className="nav">
          {NAV_LINKS.map((link) => (
            <a key={link} className="nav__link" href="#">{link}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
