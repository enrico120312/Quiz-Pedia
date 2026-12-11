import React from "react";
import logo from "../assets/logo-png.png";

const linkStyle = {
  color: "#aaaabe",
  textDecoration: "none",
  fontSize: "14px",
  fontWeight: "bold",
  transition: "color 0.2s ease"
};

export default function Navbar() {
  return (
    <header id="inicio" style={{
      width: "100%",
      backgroundColor: "#11111f",
      padding: "15px 5%",
      boxSizing: "border-box",
      fontFamily: "Arial, sans-serif",
      borderBottom: "1px solid #303047",
      position: "sticky",
      top: 0,
      zIndex: 1000
    }}>

      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "20px",
        maxWidth: "1200px",
        margin: "0 auto"
      }}>

        {/* LOGO E SLOGAN */}
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <a href="#inicio" style={{ textDecoration: "none" }}>
           <img src={logo} alt="Logo QuizPedia" style={{ width: "220px",  borderRadius: "50%" }} />
          </a>
        </div>

        {/* LINKS DE NAVEGAÇÃO E AJUDA */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "25px"
        }}>
          <a href="#inicio" style={linkStyle}>Início</a>
          <a href="#quizzes" style={linkStyle}>Quizzes</a>
          <a href="#sobre-nos" style={linkStyle}>Sobre nós</a>
        </div>

      </nav>
    </header>
  );
}