import React from "react";

const Header = () => {
    return(
        <header className="header">
            <div className="header__container">
                <div className="header__logo">
                    {/* Логотип */}
                </div>
                <nav className="header__navigation">
                    <ul className="header__nav-list">
                        <li className="header__nav-item">
                            <a href="/" className="header__nav-link">Главная</a>
                        </li>
                        <li className="header__nav-item">
                            <a href="/about" className="header__nav-link">О нас</a>
                        </li>
                        <li className="header__nav-item">
                            <a href="/contact" className="header__nav-link">Контакты</a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Header;