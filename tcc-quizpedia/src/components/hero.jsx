import React, { useState, useEffect } from "react";

// Definição dos 3 questionários (trilhas de perguntas separadas)
const trilhasDeQuiz = {
  tecnologia: {
    titulo: "Geek",
    descricao: "Perguntas sobre o universo geek sobre jogos e filmes antigos.",
    questions: [
      {
        id: 1,
        pergunta: "Qual é o nome do encanador protagonista da franquia Super Mario?",
        alternativas: ["Luigi", "Mario", "Wario", "Sonic"],
        respostaCorreta: 1,
        categoria: "Jogos e Filmes",
        dificuldade: "Fácil",
      },
      {
        id: 2,
        pergunta: "Em qual filme aparece o personagem Darth Vader?",
        alternativas: ["Star Trek", "Matrix", "Star Wars", "Blade Runner"],
        respostaCorreta: 2,
        categoria: "Jogos e Filmes",
        dificuldade: "Fácil",
      },
      {
        id: 3,
        pergunta: "Qual é o nome do ouriço azul da SEGA?",
        alternativas: ["Crash", "Tails", "Knuckles", "Sonic"],
        respostaCorreta: 3,
        categoria: "Jogos e Filmes",
        dificuldade: "Fácil",
      },
      {
        id: 4,
        pergunta: "Qual é o nome do brinquedo cowboy de Toy Story?",
        alternativas: ["Woody", "Buzz", "Rex", "Andy"],
        respostaCorreta: 0,
        categoria: "Jogos e Filmes",
        dificuldade: "Fácil",
      },
      {
        id: 5,
        pergunta: "Em qual franquia encontramos Pikachu e Charmander?",
        alternativas: ["Digimon", "Pokémon", "Yu-Gi-Oh!", "Sonic"],
        respostaCorreta: 1,
        categoria: "Jogos e Filmes",
        dificuldade: "Fácil",
      },
      {
        id: 6,
        pergunta: "Qual foi o primeiro console lançado pela Sony?",
        alternativas: ["PlayStation 2", "PSP", "PlayStation", "PlayStation 3"],
        respostaCorreta: 2,
        categoria: "Jogos e Filmes",
        dificuldade: "Médio",
      },
      {
        id: 7,
        pergunta: "Qual é o nome do arqueólogo protagonista de Indiana Jones?",
        alternativas: ["Henry Jones Jr.", "Alan Grant", "Rick O'Connell", "Nathan Drake"],
        respostaCorreta: 0,
        categoria: "Jogos e Filmes",
        dificuldade: "Médio",
      },
      {
        id: 8,
        pergunta: "Em que ano foi lançado o primeiro filme de Harry Potter?",
        alternativas: ["1999", "2001", "2003", "2005"],
        respostaCorreta: 1,
        categoria: "Jogos e Filmes",
        dificuldade: "Médio",
      },
      {
        id: 9,
        pergunta: "Qual empresa desenvolveu Sonic the Hedgehog?",
        alternativas: ["Nintendo", "Capcom", "SEGA", "Konami"],
        respostaCorreta: 2,
        categoria: "Jogos e Filmes",
        dificuldade: "Médio",
      },
      {
        id: 10,
        pergunta: "Qual é o vilão principal do primeiro filme dos Vingadores (2012)?",
        alternativas: ["Thanos", "Ultron", "Loki", "Red Skull"],
        respostaCorreta: 2,
        categoria: "Jogos e Filmes",
        dificuldade: "Médio",
      },
      {
        id: 11,
        pergunta: "Qual foi o primeiro videogame doméstico comercialmente lançado no mundo?",
        alternativas: ["Atari 2600", "Magnavox Odyssey", "Nintendo Entertainment System", "ColecoVision"],
        respostaCorreta: 1,
        categoria: "Jogos e Filmes",
        dificuldade: "Difícil",
      },
      {
        id: 12,
        pergunta: "Qual foi o primeiro jogo da franquia The Legend of Zelda?",
        alternativas: ["Ocarina of Time", "A Link to the Past", "The Legend of Zelda", "Majora's Mask"],
        respostaCorreta: 2,
        categoria: "Jogos e Filmes",
        dificuldade: "Difícil",
      },
      {
        id: 13,
        pergunta: "Qual é o nome do computador de 2001: Uma Odisseia no Espaço?",
        alternativas: ["Skynet", "Mother", "HAL 9000", "JARVIS"],
        respostaCorreta: 2,
        categoria: "Jogos e Filmes",
        dificuldade: "Difícil",
      },
      {
        id: 14,
        pergunta: "Em que ano foi lançado o primeiro Resident Evil?",
        alternativas: ["1994", "1996", "1998", "2000"],
        respostaCorreta: 1,
        categoria: "Jogos e Filmes",
        dificuldade: "Difícil",
      },
      {
        id: 15,
        pergunta: "Qual foi o primeiro longa-metragem de animação da Disney?",
        alternativas: ["Pinóquio", "Fantasia", "Cinderela", "Branca de Neve e os Sete Anões"],
        respostaCorreta: 3,
        categoria: "Jogos e Filmes",
        dificuldade: "Difícil",
      },
    ],
  },
  historia: {
    titulo: "Conhecimentos Gerais",
    descricao: "Questões sobre diversos temas.",
    questions: [
      {
        id: 16,
        pergunta: "Quantos planetas existem no Sistema Solar?",
        alternativas: ["7", "8", "9", "10"],
        respostaCorreta: 1,
        categoria: "Conhecimentos Gerais",
        dificuldade: "Fácil",
      },
      {
        id: 17,
        pergunta: "Qual é o maior animal terrestre do mundo?",
        alternativas: ["Rinoceronte", "Girafa", "Elefante-africano", "Hipopótamo"],
        respostaCorreta: 2,
        categoria: "Conhecimentos Gerais",
        dificuldade: "Fácil",
      },
      {
        id: 18,
        pergunta: "Qual é a capital da França?",
        alternativas: ["Roma", "Madrid", "Paris", "Lisboa"],
        respostaCorreta: 2,
        categoria: "Conhecimentos Gerais",
        dificuldade: "Fácil",
      },
      {
        id: 19,
        pergunta: "Quantos lados tem um hexágono?",
        alternativas: ["5", "6", "7", "8"],
        respostaCorreta: 1,
        categoria: "Conhecimentos Gerais",
        dificuldade: "Fácil",
      },
      {
        id: 20,
        pergunta: "Qual é o maior oceano do planeta?",
        alternativas: ["Atlântico", "Índico", "Ártico", "Pacífico"],
        respostaCorreta: 3,
        categoria: "Conhecimentos Gerais",
        dificuldade: "Fácil",
      },
      {
        id: 21,
        pergunta: "Qual elemento químico é representado pela sigla Fe?",
        alternativas: ["Flúor", "Ferro", "Fósforo", "Frâncio"],
        respostaCorreta: 1,
        categoria: "Conhecimentos Gerais",
        dificuldade: "Médio",
      },
      {
        id: 22,
        pergunta: "Qual país possui a maior população do mundo?",
        alternativas: ["Estados Unidos", "China", "Índia", "Indonésia"],
        respostaCorreta: 2,
        categoria: "Conhecimentos Gerais",
        dificuldade: "Médio",
      },
      {
        id: 23,
        pergunta: "Qual órgão é responsável por bombear o sangue pelo corpo?",
        alternativas: ["Pulmão", "Fígado", "Coração", "Rim"],
        respostaCorreta: 2,
        categoria: "Conhecimentos Gerais",
        dificuldade: "Médio",
      },
      {
        id: 24,
        pergunta: "Qual é a velocidade aproximada da luz no vácuo?",
        alternativas: ["30 mil km/s", "150 mil km/s", "300 mil km/s", "500 mil km/s"],
        respostaCorreta: 2,
        categoria: "Conhecimentos Gerais",
        dificuldade: "Médio",
      },
      {
        id: 25,
        pergunta: "Qual é o idioma com mais falantes nativos no mundo?",
        alternativas: ["Inglês", "Espanhol", "Hindi", "Mandarim"],
        respostaCorreta: 3,
        categoria: "Conhecimentos Gerais",
        dificuldade: "Médio",
      },
      {
        id: 26,
        pergunta: "Qual metal permanece líquido em temperatura ambiente?",
        alternativas: ["Ferro", "Mercúrio", "Alumínio", "Cobre"],
        respostaCorreta: 1,
        categoria: "Conhecimentos Gerais",
        dificuldade: "Difícil",
      },
      {
        id: 27,
        pergunta: "Em qual camada da atmosfera ocorrem a maioria dos fenômenos meteorológicos?",
        alternativas: ["Estratosfera", "Mesosfera", "Troposfera", "Termosfera"],
        respostaCorreta: 2,
        categoria: "Conhecimentos Gerais",
        dificuldade: "Difícil",
      },
      {
        id: 28,
        pergunta: "Qual cientista formulou o princípio da incerteza?",
        alternativas: ["Albert Einstein", "Isaac Newton", "Niels Bohr", "Werner Heisenberg"],
        respostaCorreta: 3,
        categoria: "Conhecimentos Gerais",
        dificuldade: "Difícil",
      },
      {
        id: 29,
        pergunta: "Qual país possui o maior número de fusos horários, considerando seus territórios ultramarinos?",
        alternativas: ["Rússia", "Estados Unidos", "França", "China"],
        respostaCorreta: 2,
        categoria: "Conhecimentos Gerais",
        dificuldade: "Difícil",
      },
      {
        id: 30,
        pergunta: "Qual é o processo de divisão celular que produz duas células geneticamente idênticas?",
        alternativas: ["Meiose", "Mitose", "Fecundação", "Mutação"],
        respostaCorreta: 1,
        categoria: "Conhecimentos Gerais",
        dificuldade: "Difícil",
      },
    ],
  },
  cultura: {
    titulo: "História",
    descricao: "Acontecimentos e outras curiosidades históricas.",
    questions: [
      {
        id: 31,
        pergunta: "Quem foi o primeiro presidente do Brasil?",
        alternativas: ["Getúlio Vargas", "Dom Pedro II", "Marechal Deodoro da Fonseca", "Floriano Peixoto"],
        respostaCorreta: 2,
        categoria: "História",
        dificuldade: "Fácil",
      },
      {
        id: 32,
        pergunta: "Em que ano aconteceu a Independência do Brasil?",
        alternativas: ["1500", "1822", "1889", "1922"],
        respostaCorreta: 1,
        categoria: "História",
        dificuldade: "Fácil",
      },
      {
        id: 33,
        pergunta: "Qual civilização construiu as pirâmides de Gizé?",
        alternativas: ["Grega", "Romana", "Egípcia", "Persa"],
        respostaCorreta: 2,
        categoria: "História",
        dificuldade: "Fácil",
      },
      {
        id: 34,
        pergunta: "Quem proclamou a chegada dos portugueses ao Brasil em 1500, segundo a história tradicional?",
        alternativas: ["Vasco da Gama", "Pedro Álvares Cabral", "Cristóvão Colombo", "Dom Pedro I"],
        respostaCorreta: 1,
        categoria: "História",
        dificuldade: "Fácil",
      },
      {
        id: 35,
        pergunta: "Em qual país começou a Revolução Francesa?",
        alternativas: ["Inglaterra", "Alemanha", "Itália", "França"],
        respostaCorreta: 3,
        categoria: "História",
        dificuldade: "Fácil",
      },
      {
        id: 36,
        pergunta: "Em que ano começou a Primeira Guerra Mundial?",
        alternativas: ["1905", "1914", "1918", "1939"],
        respostaCorreta: 1,
        categoria: "História",
        dificuldade: "Médio",
      },
      {
        id: 37,
        pergunta: "Quem liderou a Alemanha durante a Segunda Guerra Mundial?",
        alternativas: ["Joseph Stalin", "Benito Mussolini", "Adolf Hitler", "Winston Churchill"],
        respostaCorreta: 2,
        categoria: "História",
        dificuldade: "Médio",
      },
      {
        id: 38,
        pergunta: "Qual lei aboliu oficialmente a escravidão no Brasil?",
        alternativas: ["Lei do Ventre Livre", "Lei Eusébio de Queirós", "Lei Áurea", "Lei dos Sexagenários"],
        respostaCorreta: 2,
        categoria: "História",
        dificuldade: "Médio",
      },
      {
        id: 39,
        pergunta: "Qual civilização desenvolveu a democracia em Atenas?",
        alternativas: ["Egípcia", "Grega", "Romana", "Mesopotâmica"],
        respostaCorreta: 1,
        categoria: "História",
        dificuldade: "Médio",
      },
      {
        id: 40,
        pergunta: "Quem foi o primeiro homem a pisar na Lua?",
        alternativas: ["Yuri Gagarin", "Buzz Aldrin", "Neil Armstrong", "Michael Collins"],
        respostaCorreta: 2,
        categoria: "História",
        dificuldade: "Médio",
      },
      {
        id: 41,
        pergunta: "Qual tratado encerrou oficialmente a Primeira Guerra Mundial entre a Alemanha e os Aliados?",
        alternativas: ["Tratado de Tordesilhas", "Tratado de Versalhes", "Tratado de Paris", "Tratado de Utrecht"],
        respostaCorreta: 1,
        categoria: "História",
        dificuldade: "Difícil",
      },
      {
        id: 42,
        pergunta: "Qual foi o nome do plano econômico criado nos Estados Unidos para combater a Grande Depressão?",
        alternativas: ["Plano Marshall", "New Deal", "Plano Truman", "Doutrina Monroe"],
        respostaCorreta: 1,
        categoria: "História",
        dificuldade: "Difícil",
      },
      {
        id: 43,
        pergunta: "Em que ano ocorreu a Revolução Haitiana?",
        alternativas: ["1776", "1789", "1791", "1804"],
        respostaCorreta: 2,
        categoria: "História",
        dificuldade: "Difícil",
      },
      {
        id: 44,
        pergunta: "Qual imperador romano ficou conhecido por legalizar o cristianismo por meio do Édito de Milão?",
        alternativas: ["Nero", "Júlio César", "Constantino I", "Augusto"],
        respostaCorreta: 2,
        categoria: "História",
        dificuldade: "Difícil",
      },
      {
        id: 45,
        pergunta: "Qual dinastia governava a Rússia durante a Revolução Russa de 1917?",
        alternativas: ["Bourbon", "Romanov", "Tudor", "Habsburgo"],
        respostaCorreta: 1,
        categoria: "História",
        dificuldade: "Difícil",
      },
    ],
  },
<<<<<<< HEAD
  {
    id: 4,
    pergunta: "Qual é o país com a maior extensão territorial do mundo?",
    alternativas: ["Canadá", "China", "Estados Unidos", "Rússia"],
    respostaCorreta: 3,
    categoria: "Geografia",
    dificuldade: "Fácil",
  },
  {
    id: 5,
    pergunta: "Quem pintou a obra 'A Noite Estrelada'?",
    alternativas: ["Pablo Picasso", "Vincent van Gogh", "Claude Monet", "Leonardo da Vinci"],
    respostaCorreta: 1,
    categoria: "Artes",
    dificuldade: "Médio",
  },
  {
    id: 6,
    pergunta: "Qual elemento químico possui o símbolo 'Au' na tabela periódica?",
    alternativas: ["Prata", "Alumínio", "Ouro", "Argônio"],
    respostaCorreta: 2,
    categoria: "Ciência",
    dificuldade: "Médio",
  },
  {
    id: 7,
    pergunta: "No React, qual hook é utilizado para lidar com efeitos colaterais em componentes funcionais?",
    alternativas: ["useState", "useContext", "useEffect", "useReducer"],
    respostaCorreta: 2,
    categoria: "Tecnologia",
    dificuldade: "Médio",
  },
  {
    id: 8,
    pergunta: "Qual é a capital da Austrália?",
    alternativas: ["Sydney", "Melbourne", "Camberra", "Perth"],
    respostaCorreta: 2,
    categoria: "Geografia",
    dificuldade: "Difícil",
  },
  {
    id: 9,
    pergunta: "Quem escreveu o clássico livro 'Dom Quixote'?",
    alternativas: ["Miguel de Cervantes", "William Shakespeare", "Machado de Assis", "Gabriel García Márquez"],
    respostaCorreta: 0,
    categoria: "Literatura",
    dificuldade: "Médio",
  },
  {
    id: 10,
    pergunta: "Qual foi o primeiro satélite artificial lançado ao espaço pela humanidade?",
    alternativas: ["Apollo 11", "Sputnik 1", "Explorer 1", "Voyager 1"],
    respostaCorreta: 1,
    categoria: "História",
    dificuldade: "Difícil",
  },
  {
    id: 11,
    pergunta: "em qual ano occorreu a última crise econômica mundial? ",
    alternativas: ["1929", "1973", "2019", "2008"],
    respostaCorreta: 3,
    categoria: "história",
    dificuldade: "Difícil",
  },
];
=======
};
>>>>>>> 10aeee195e1575613843f7fd1d7fb05968b7fd02

const BoltIcon = () => (
  <svg style={{ width: "14px", height: "14px", flexShrink: 0 }} viewBox="0 0 24 24" fill="#f59e0b">
    <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg style={{ width: "14px", height: "14px", flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke="#059669" strokeWidth={2.2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const TrophyIcon = ({ size = 14, color = "#4f46e5" }) => (
  <svg style={{ width: `${size}px`, height: `${size}px`, flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={2.2}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 21h8m-4-4v4m-5-9a5 5 0 0010 0V4H7v8zm10-6h2a2 2 0 012 2v1a4 4 0 01-4 4h-1M7 6H5a2 2 0 00-2 2v1a4 4 0 004 4h1"
    />
  </svg>
);

function TopNavbar({ onVoltarInicio }) {
  return (
    <nav style={{ width: "100%", maxWidth: "680px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 4px" }}>
      <button
        type="button"
        onClick={onVoltarInicio}
        style={{ display: "flex", alignItems: "center", gap: "10px", background: "transparent", border: "none", padding: 0, cursor: "pointer", textAlign: "left" }}
      >
        <img src="/logo.png" alt="Logo QuizPedia" style={{ height: "42px", width: "auto", borderRadius: "8px", objectFit: "contain" }} />
        <div>
          <span style={{ display: "block", fontSize: "16px", fontWeight: 800, color: "#0f172a", lineHeight: 1.1 }}>
            Quiz<span style={{ color: "#4f46e5" }}>Pedia</span>
          </span>
          <span style={{ display: "block", fontSize: "11px", color: "#64748b", marginTop: "2px" }}>
            Conhecimento Interativo
          </span>
        </div>
      </button>
    </nav>
  );
}

// Tela Inicial com os 3 cards de seleção de questionários
function TelaInicial({ onSelecionarQuiz }) {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f8fafc", display: "flex", flexDirection: "column", padding: "0 16px 32px" }}>
      <TopNavbar onVoltarInicio={() => {}} />

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: "100%", maxWidth: "680px", backgroundColor: "#ffffff", borderRadius: "20px", border: "1px solid #e2e8f0", padding: "32px 28px", textAlign: "center", boxShadow: "0 1px 3px rgba(0,0,0,0.03)" }}>
          <img
            src="/logo.png"
            alt="QuizPedia Cérebro do Conhecimento"
            style={{ width: "130px", height: "auto", borderRadius: "14px", margin: "0 auto 14px", display: "block", objectFit: "contain" }}
          />

          <span style={{ display: "inline-block", padding: "4px 12px", borderRadius: "999px", backgroundColor: "#eef2ff", border: "1px solid #e0e7ff", color: "#4f46e5", fontWeight: 600, fontSize: "12px", marginBottom: "12px" }}>
            Quizzes de Conhecimento
          </span>

          <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#0f172a", marginBottom: "8px", lineHeight: 1.2 }}>
            Escolha um Questionário
          </h1>

          <p style={{ color: "#64748b", fontSize: "14px", maxWidth: "480px", margin: "0 auto 24px", lineHeight: 1.6 }}>
            Selecione abaixo qual dos 3 temas você deseja responder e testar suas habilidades agora.
          </p>

          {/* Grid contendo os 3 questionários/trilhas */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "12px", marginBottom: "12px", textAlign: "left" }}>
            {Object.keys(trilhasDeQuiz).map((chave) => {
              const trilha = trilhasDeQuiz[chave];
              return (
                <div
                  key={chave}
                  style={{
                    padding: "16px",
                    borderRadius: "14px",
                    backgroundColor: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f172a", margin: "0 0 6px" }}>
                      {trilha.titulo}
                    </h3>
                    <p style={{ color: "#64748b", fontSize: "12px", margin: "0 0 14px", lineHeight: 1.4 }}>
                      {trilha.descricao}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelecionarQuiz(trilha.questions)}
                    style={{
                      width: "100%",
                      padding: "9px",
                      backgroundColor: "#4f46e5",
                      color: "#ffffff",
                      fontWeight: 600,
                      fontSize: "12px",
                      borderRadius: "10px",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Jogar Quiz ({trilha.questions.length} perguntas) →
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// Componente do Quiz ativo (para a trilha selecionada)
function Quiz({ questions, onVoltarInicio }) {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [alternativaSelecionada, setAlternativaSelecionada] = useState(null);
  const [pontuacao, setPontuacao] = useState(0);
  const [acertos, setAcertos] = useState(0);
  const [quizFinalizado, setQuizFinalizado] = useState(false);
  const [animarEntrada, setAnimarEntrada] = useState(true);

  const perguntaAtual = questions[indiceAtual];
  const totalPerguntas = questions.length;
  const jaRespondeu = alternativaSelecionada !== null;

  useEffect(() => {
    setAnimarEntrada(false);
    const timer = setTimeout(() => {
      setAnimarEntrada(true);
    }, 40);
    return () => clearTimeout(timer);
  }, [indiceAtual, quizFinalizado]);

  const calcularPontosPorDificuldade = (dificuldade) => {
    switch (dificuldade) {
      case "Fácil": return 10;
      case "Médio": return 20;
      case "Difícil": return 30;
      default: return 10;
    }
  };

  const handleSelecionarAlternativa = (indiceAlternativa) => {
    if (jaRespondeu) return;
    setAlternativaSelecionada(indiceAlternativa);

    if (indiceAlternativa === perguntaAtual.respostaCorreta) {
      const pontosGanhos = calcularPontosPorDificuldade(perguntaAtual.dificuldade);
      setPontuacao((prev) => prev + pontosGanhos);
      setAcertos((prev) => prev + 1);
    }
  };

  const handleProximaPergunta = () => {
    if (indiceAtual + 1 < totalPerguntas) {
      setIndiceAtual((prev) => prev + 1);
      setAlternativaSelecionada(null);
    } else {
      setQuizFinalizado(true);
    }
  };

  const handleReiniciarQuiz = () => {
    setIndiceAtual(0);
    setAlternativaSelecionada(null);
    setPontuacao(0);
    setAcertos(0);
    setQuizFinalizado(false);
  };

  const obterEstiloAlternativa = (index) => {
    const base = {
      width: "100%",
      textAlign: "left",
      padding: "11px 14px",
      borderRadius: "12px",
      border: "1px solid #e2e8f0",
      backgroundColor: "#ffffff",
      color: "#334155",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "12px",
      cursor: jaRespondeu ? "default" : "pointer",
    };

    if (!jaRespondeu) return base;
    if (index === perguntaAtual.respostaCorreta) {
      return { ...base, border: "1.5px solid #10b981", backgroundColor: "#ecfdf5", color: "#064e3b" };
    }
    if (index === alternativaSelecionada && index !== perguntaAtual.respostaCorreta) {
      return { ...base, border: "1.5px solid #f43f5e", backgroundColor: "#fff1f2", color: "#881337" };
    }
    return { ...base, border: "1px solid #f1f5f9", backgroundColor: "#f8fafc", color: "#94a3b8" };
  };

  if (quizFinalizado) {
    const erros = totalPerguntas - acertos;
    const porcentagem = Math.round((acertos / totalPerguntas) * 100);

    return (
      <div style={{ minHeight: "100vh", backgroundColor: "#f8fafc", display: "flex", flexDirection: "column", padding: "0 16px 32px" }}>
        <TopNavbar onVoltarInicio={onVoltarInicio} />

        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: "100%", maxWidth: "680px", backgroundColor: "#ffffff", borderRadius: "20px", border: "1px solid #e2e8f0", padding: "32px 28px", textAlign: "center" }}>
            <div style={{ width: "40px", height: "40px", borderRadius: "12px", backgroundColor: "#eef2ff", border: "1px solid #e0e7ff", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
              <TrophyIcon size={18} color="#4f46e5" />
            </div>

            <h2 style={{ fontSize: "22px", fontWeight: 800, color: "#0f172a", margin: "0 0 6px" }}>Quiz Concluído!</h2>
            <p style={{ color: "#64748b", fontSize: "13px", maxWidth: "420px", margin: "0 auto 24px" }}>Parabéns por concluir esta trilha de perguntas.</p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "10px", marginBottom: "24px" }}>
              <div style={{ padding: "12px", borderRadius: "12px", backgroundColor: "#eef2ff", border: "1px solid #e0e7ff" }}>
                <span style={{ fontSize: "11px", fontWeight: 600, color: "#4f46e5", display: "block" }}>Pontuação</span>
                <span style={{ fontSize: "18px", fontWeight: 800, color: "#312e81" }}>{pontuacao} pts</span>
              </div>
              <div style={{ padding: "12px", borderRadius: "12px", backgroundColor: "#ecfdf5", border: "1px solid #d1fae5" }}>
                <span style={{ fontSize: "11px", fontWeight: 600, color: "#059669", display: "block" }}>Acertos</span>
                <span style={{ fontSize: "18px", fontWeight: 800, color: "#065f46" }}>{acertos}</span>
              </div>
              <div style={{ padding: "12px", borderRadius: "12px", backgroundColor: "#fff1f2", border: "1px solid #ffe4e6" }}>
                <span style={{ fontSize: "11px", fontWeight: 600, color: "#e11d48", display: "block" }}>Erros</span>
                <span style={{ fontSize: "18px", fontWeight: 800, color: "#9f1239" }}>{erros}</span>
              </div>
              <div style={{ padding: "12px", borderRadius: "12px", backgroundColor: "#f8fafc", border: "1px solid #e2e8f0" }}>
                <span style={{ fontSize: "11px", fontWeight: 600, color: "#64748b", display: "block" }}>Aproveitamento</span>
                <span style={{ fontSize: "18px", fontWeight: 800, color: "#1e293b" }}>{porcentagem}%</span>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "10px" }}>
              <button type="button" onClick={handleReiniciarQuiz} style={{ padding: "10px 22px", backgroundColor: "#4f46e5", color: "#ffffff", fontSize: "13px", fontWeight: 600, borderRadius: "10px", border: "none", cursor: "pointer" }}>
                Jogar Novamente
              </button>
              <button type="button" onClick={onVoltarInicio} style={{ padding: "10px 22px", backgroundColor: "#f1f5f9", color: "#334155", fontSize: "13px", fontWeight: 600, borderRadius: "10px", border: "none", cursor: "pointer" }}>
                Escolher Outro Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const progressoPercentual = ((indiceAtual + 1) / totalPerguntas) * 100;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f8fafc", display: "flex", flexDirection: "column", padding: "0 16px 32px" }}>
      <TopNavbar onVoltarInicio={onVoltarInicio} />

      <main style={{ flex: 1, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "4px" }}>
        <div style={{ width: "100%", maxWidth: "680px", backgroundColor: "#ffffff", borderRadius: "20px", border: "1px solid #e2e8f0", padding: "24px 28px", boxShadow: "0 1px 3px rgba(0,0,0,0.03)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", marginBottom: "12px" }}>
            <div>
              <span style={{ display: "block", fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#94a3b8" }}>Progresso</span>
              <p style={{ fontSize: "15px", fontWeight: 800, color: "#0f172a", margin: "2px 0 0" }}>
                Pergunta <span style={{ color: "#4f46e5" }}>{indiceAtual + 1}</span> de {totalPerguntas}
              </p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "5px 11px", borderRadius: "9px", backgroundColor: "#ecfdf5", border: "1px solid #a7f3d0", color: "#047857", fontSize: "12px", fontWeight: 700 }}>
                <CheckCircleIcon />
                <span>{acertos} {acertos === 1 ? "acerto" : "acertos"}</span>
              </div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "5px 11px", borderRadius: "9px", backgroundColor: "#eef2ff", border: "1px solid #c7d2fe", color: "#4338ca", fontSize: "12px", fontWeight: 700 }}>
                <TrophyIcon size={14} color="#4338ca" />
                <span>{pontuacao} pts</span>
              </div>
            </div>
          </div>

          <div style={{ width: "100%", height: "6px", backgroundColor: "#f1f5f9", borderRadius: "999px", overflow: "hidden", marginBottom: "18px" }}>
            <div style={{ height: "100%", width: `${progressoPercentual}%`, backgroundColor: "#4f46e5", borderRadius: "999px", transition: "width 0.3s ease" }} />
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <span style={{ padding: "3px 10px", borderRadius: "6px", backgroundColor: "#eef2ff", border: "1px solid #e0e7ff", color: "#4f46e5", fontSize: "11px", fontWeight: 600 }}>
              {perguntaAtual.categoria}
            </span>
            <span style={{ padding: "3px 10px", borderRadius: "6px", backgroundColor: "#ecfdf5", border: "1px solid #d1fae5", color: "#047857", fontSize: "11px", fontWeight: 600 }}>
              Dificuldade: {perguntaAtual.dificuldade} (+{calcularPontosPorDificuldade(perguntaAtual.dificuldade)} pts)
            </span>
          </div>

          <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f172a", margin: "0 0 18px", lineHeight: 1.4 }}>
            {perguntaAtual.pergunta}
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {perguntaAtual.alternativas.map((alternativa, index) => {
              const letras = ["A", "B", "C", "D"];
              const isCorreta = jaRespondeu && index === perguntaAtual.respostaCorreta;
              const isErrada = jaRespondeu && index === alternativaSelecionada && index !== perguntaAtual.respostaCorreta;
              let corLetra = "#4f46e5";
              if (isCorreta) corLetra = "#047857";
              else if (isErrada) corLetra = "#be123c";
              else if (jaRespondeu) corLetra = "#94a3b8";

              return (
                <button
                  type="button"
                  key={index}
                  onClick={() => handleSelecionarAlternativa(index)}
                  disabled={jaRespondeu}
                  style={obterEstiloAlternativa(index)}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px" }}>
                    <span style={{ fontWeight: 700, color: corLetra }}>{letras[index]})</span>
                    <span style={{ fontWeight: 500 }}>{alternativa}</span>
                  </div>

                  {isCorreta && <span style={{ color: "#059669", fontWeight: 700, fontSize: "12px" }}>✓ Correta</span>}
                  {isErrada && <span style={{ color: "#e11d48", fontWeight: 700, fontSize: "12px" }}>✕ Errada</span>}
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: "20px", paddingTop: "16px", borderTop: "1px solid #f1f5f9", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
            <div style={{ fontSize: "12px" }}>
              {!jaRespondeu ? (
                <span style={{ color: "#94a3b8" }}>Selecione uma alternativa para continuar</span>
              ) : alternativaSelecionada === perguntaAtual.respostaCorreta ? (
                <span style={{ color: "#059669", fontWeight: 600 }}>Resposta correta!</span>
              ) : (
                <span style={{ color: "#e11d48", fontWeight: 600 }}>
                  Incorreto. A correta era <strong>{perguntaAtual.alternativas[perguntaAtual.respostaCorreta]}</strong>.
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleProximaPergunta}
              disabled={!jaRespondeu}
              style={{
                padding: "9px 18px",
                borderRadius: "10px",
                fontWeight: 600,
                fontSize: "12px",
                border: "none",
                backgroundColor: jaRespondeu ? "#4f46e5" : "#e2e8f0",
                color: jaRespondeu ? "#ffffff" : "#94a3b8",
                cursor: jaRespondeu ? "pointer" : "not-allowed",
              }}
            >
              {indiceAtual + 1 === totalPerguntas ? "Finalizar Quiz" : "Próxima Pergunta"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

// Componente principal exportado
export function Hero() {
  const [questoesAtuais, setQuestoesAtuais] = useState(null);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f8fafc", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      {!questoesAtuais ? (
        <TelaInicial onSelecionarQuiz={(perguntasSelecionadas) => setQuestoesAtuais(perguntasSelecionadas)} />
      ) : (
        <Quiz questions={questoesAtuais} onVoltarInicio={() => setQuestoesAtuais(null)} />
      )}
    </div>
  );
}

export default Hero;