import React from "react";
import "./footer.css";

function Footer() {
  return (
    <footer className="site-footer" style={{
      backgroundColor: "#11111f",
      color: "#fff",
      padding: "45px 8% 20px",
      marginTop: "50px",
      fontFamily: "Arial, sans-serif"
    }}>

      <div className="site-footer__content" style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "35px",
        paddingBottom: "35px"
      }}>

        <div style={{ maxWidth: "400px" }}>
          <h2 style={{ color: "#9b7bff" }}>
            🧠 QuizPedia
          </h2>
          <p style={{ color: "#aaaabe", lineHeight: "1.6" }}>
            Teste seus conhecimentos, descubra curiosidades
            e desafie sua mente!
          </p>
        </div>

        

        

      </div>

      <div style={{
        borderTop: "1px solid #303047",
        paddingTop: "20px",
        textAlign: "center",
        color: "#85859b",
        fontSize: "13px"
      }}>
        <p>
          © {new Date().getFullYear()} QuizPedia.
          Todos os direitos reservados.
        </p>
        <p>Feito para mentes curiosas 💜</p>
      </div>

    </footer>
  );
}

const linkStyle = {
  color: "#aaaabe",
  textDecoration: "none"
};

export default Footer;
