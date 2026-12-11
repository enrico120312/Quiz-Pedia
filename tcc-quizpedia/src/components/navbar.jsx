import React from "react";
import logo from "../assets/logo-png.png";
import "./navbar.css";

const linkStyle = {
  color: "#aaaabe",
  textDecoration: "none",
  fontSize: "14px",
  fontWeight: "bold",
  transition: "color 0.2s ease"
};

export default function Navbar() {
  return (
    <header id="inicio" className="navbar">
      <nav className="navbar__content" aria-label="Navegação principal">
        <div className="navbar__brand">
          <a href="#inicio" className="navbar__logo-link" aria-label="Ir para o início">
           <img src={logo} alt="Logo QuizPedia" className="navbar__logo" />
          </a>
        </div>

        <div className="navbar__links">
          <a href="#inicio" style={linkStyle}>Início</a>
          <a href="#quizzes" style={linkStyle}>Quizzes</a>
          <a href="#sobre-nos" style={linkStyle}>Sobre nós</a>
        </div>

      </nav>
    </header>
  );
}