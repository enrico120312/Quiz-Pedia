import hero from "../../assets/logo-somente-png.png";
import React from "react";
import "./SobreNos.css";

function SobreNos() {
    return (
        <main id="sobre-nos" className="sobre-container">

            {/* Apresentação */}
            <section className="sobre-hero">
                <span className="sobre-tag">QUEM SOMOS</span>

                <h1>
                    Conhecimento é poder.
                    <br />
                    <br />
                    <span> Aprender pode ser divertido!</span>
                </h1>

                <p>
                    Bem-vindo ao QuizPedia! Uma plataforma criada
                    para transformar o aprendizado em uma experiência
                    divertida, interativa e cheia de descobertas.
                </p>
            </section>

            {/* Quem somos */}
            <section className="sobre-section">
                <div className="sobre-texto">
                    <span className="sobre-tag">NOSSA HISTÓRIA</span>

                    <h2>Quem somos?</h2>

                    <p>
                        O QuizPedia é um projeto que busca unir
                        conhecimento e diversão através de quizzes
                        interativos.
                    </p>

                    <p>
                        Acreditamos que aprender não precisa ser
                        complicado ou monótono. Por isso, criamos
                        uma plataforma onde cada pergunta é uma
                        oportunidade de descobrir algo novo.
                    </p>
                </div>

               <img src="../src/assests/logo-somente-png.png" alt="" />
               <img src={hero} alt="Imagem sobre o QuizPedia" />
            </section>

            {/* Missão */}
            <section className="sobre-missao">
                <span className="sobre-tag">NOSSO OBJETIVO</span>

                <h2>Nossa missão</h2>

                <p>
                    Incentivar a curiosidade, estimular o raciocínio
                    e tornar o conhecimento acessível através de
                    experiências interativas.
                </p>
            </section>

            {/* Valores */}
            <section className="sobre-valores">
                <div className="sobre-heading">
                    <span className="sobre-tag">O QUE NOS MOVE</span>
                    <h2>Nossos valores</h2>
                </div>

                <div className="valores-grid">

                    <article className="valor-card">
                        <div className="valor-icon">📚</div>
                        <h3>Conhecimento</h3>
                        <p>
                            Acreditamos no poder da educação
                            e da descoberta.
                        </p>
                    </article>

                    <article className="valor-card">
                        <div className="valor-icon">🎮</div>
                        <h3>Interatividade</h3>
                        <p>
                            Aprender fica melhor quando
                            participamos da experiência.
                        </p>
                    </article>

                    <article className="valor-card">
                        <div className="valor-icon">💡</div>
                        <h3>Criatividade</h3>
                        <p>
                            Incentivamos novas ideias,
                            perguntas e descobertas.
                        </p>
                    </article>

                </div>
            </section>

            {/* Final */}
            <section className="sobre-final">
                <h2>Vamos aprender juntos?</h2>
                <p>
                    Cada pergunta é uma nova oportunidade
                    de expandir seus conhecimentos!
                </p>
            </section>

        </main>
    );
}

export default SobreNos;
