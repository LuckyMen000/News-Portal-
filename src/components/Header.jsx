import React, { useState } from "react";
import "../assets/style.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__top">

        <button
          className="burger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className="logo">NEWS</div>

        <nav className={`nav ${menuOpen ? "nav--open" : ""}`}>
          <a href="/">Все новости</a>
          <a href="/categories">Категории</a>
        </nav>

      </div>
    </header>
  );
}

export default Header;