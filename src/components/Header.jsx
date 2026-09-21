import React from "react";

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="UBM Pulse início">
        <span className="brand-mark">U</span>
        <span>
          <strong>UBM</strong>
          <small>PULSE</small>
        </span>
      </a>

      <nav className="nav" aria-label="Navegação principal">
        <a href="#agenda">Agenda</a>
        <a href="#sobre">Sobre</a>
      </nav>

      <a className="header-action" href="#agenda">Ver eventos <span>↗</span></a>
    </header>
  );
}

export default Header;
