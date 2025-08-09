import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">AnaTili.kz</Link>
        <nav>
          <ul className="nav-menu">
            <li><Link to="/vocabulary">Сөздік</Link></li>
            <li><Link to="/grammar">Грамматика</Link></li>
            <li><Link to="/exercises">Жаттығулар</Link></li>
            <li><Link to="/video-lessons">Видеосабақтар</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;