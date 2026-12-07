import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import Header from "./components/Header";
import EventoCard from "./components/EventoCard";
import Rodape from "./components/Rodape";
import Login from "./pages/Login"; // NOVO (Aula 12)
import Cadastro from "./pages/Cadastro"; // NOVO (Aula 12)
import NovoEvento from "./pages/NovoEvento";
import MinhasInscricoes from "./pages/MinhasInscricoes"; // NOVO (Aula 12, Etapa 4)
import PainelAdmin from "./pages/PainelAdmin"; // NOVO (Aula 12, Etapa 4)
import RotaProtegida from "./components/RotaProtegida"; // NOVO (Aula 12, Etapa 3)
import "./App.css";

const API_URL = "http://localhost:3001/eventos";

function App() {
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("Todos");
  const [eventos, setEventos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  // NOVO (Aula 12): a "tela" é a navegação local do portal — sem react-router
  // (pacote não instalado; ver RELATORIO_AULA_12.md), o App decide qual tela
  // desenhar: "agenda" é a lista; "login" e "cadastro" entram nesta etapa;
  // as telas protegidas entram nas Etapas 3 e 4.
  const [tela, setTela] = useState("agenda");
  // para onde voltar depois do login/cadastro — e de onde o usuário veio
  // (a tela protegida que mandou ao login, para o aviso azul)
  const [destino, setDestino] = useState("agenda");
  const [origem, setOrigem] = useState(null);

  // estável (useCallback): as telas dependem dela em useEffect
  const irPara = useCallback((novaTela, proximoDestino) => {
    if (novaTela === "login" || novaTela === "cadastro") {
      setDestino(proximoDestino ?? "agenda");
      setOrigem(proximoDestino ?? null);
    }
    setTela(novaTela);
  }, []);

  async function carregarEventos() {
    setCarregando(true);
    setErro(false);

    try {
      const resposta = await axios.get(API_URL);
      setEventos(resposta.data);
    } catch {
      setErro(true);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarEventos();
  }, []);

  const categorias = useMemo(
    () => ["Todos", ...new Set(eventos.map((evento) => evento.categoria))],
    [eventos]
  );

  const eventosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();

    return eventos.filter((evento) => {
      const correspondeCategoria =
        categoria === "Todos" || evento.categoria === categoria;
      const correspondeBusca =
        termo === "" ||
        [evento.titulo, evento.categoria, evento.local, evento.palestrante]
          .join(" ")
          .toLowerCase()
          .includes(termo);

      return correspondeCategoria && correspondeBusca;
    });
  }, [busca, categoria, eventos]);

  const eventoDestaque = eventos[0];

  if (carregando) {
    return (
      <div className="estado-tela">
        <div className="spinner" />
        <strong>Carregando a agenda...</strong>
        <span>Buscando os próximos eventos da UBM.</span>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="estado-tela erro-tela">
        <span className="estado-icone">!</span>
        <strong>Não conseguimos abrir a agenda.</strong>
        <span>Confira se a API está rodando em localhost:3001.</span>
        <button className="botao-principal" onClick={carregarEventos}>
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Header onNavegar={irPara} />

      {tela === "login" ? (
        <Login destino={destino} de={origem} onNavegar={irPara} />
      ) : tela === "cadastro" ? (
        <Cadastro destino={destino} onNavegar={irPara} />
      ) : tela === "novo-evento" ? (
        {/* NOVO (Aula 12, Etapa 3): o formulário de cadastro (Aula 9) agora é do ADMIN */}
        <RotaProtegida perfis={["ADMIN"]} tela="novo-evento" onNavegar={irPara}>
          <NovoEvento onCriado={() => irPara("agenda")} />
        </RotaProtegida>
      ) : tela === "minhas-inscricoes" ? (
        {/* NOVO (Aula 12, Etapa 4): rotas de QUALQUER usuário logado (sem perfis) */}
        <RotaProtegida tela="minhas-inscricoes" onNavegar={irPara}>
          <MinhasInscricoes onNavegar={irPara} />
        </RotaProtegida>
      ) : tela === "admin" ? (
        {/* NOVO (Aula 12, Etapa 4): rotas só do administrador */}
        <RotaProtegida perfis={["ADMIN"]} tela="admin" onNavegar={irPara}>
          <PainelAdmin onNavegar={irPara} />
        </RotaProtegida>
      ) : (
        <main>
        <section className="hero">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="hero-copy">
            <p className="eyebrow">AGENDA ACADÊMICA • 2026</p>
            <h1>O que está acontecendo <em>na UBM?</em></h1>
            <p className="hero-text">
              Encontre palestras, workshops, competições e experiências para
              aprender, criar conexões e colocar suas ideias em movimento.
            </p>
            <a className="hero-link" href="#agenda">
              Explorar agenda <span>↓</span>
            </a>
          </div>
          <div className="hero-ticket">
            <span>PRÓXIMO DESTAQUE</span>
            <strong>{eventoDestaque?.data}</strong>
            <small>{eventoDestaque?.titulo}</small>
            <div className="ticket-line" />
            <span>{eventoDestaque?.local}</span>
          </div>
        </section>

        <section className="stats" aria-label="Resumo da agenda">
          <div><strong>{eventos.length}</strong><span>eventos</span></div>
          <div><strong>{categorias.length - 1}</strong><span>categorias</span></div>
          <div><strong>2026</strong><span>temporada</span></div>
        </section>

        <section className="agenda" id="agenda">
          <div className="section-heading">
            <div>
              <p className="eyebrow">AGENDA</p>
              <h2>Escolha seu próximo evento</h2>
            </div>
            <p>{eventosFiltrados.length} resultado(s)</p>
          </div>

          <div className="toolbar">
            <div className="search-wrap">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Buscar por evento, local ou pessoa..."
                value={busca}
                onChange={(event) => setBusca(event.target.value)}
                aria-label="Buscar eventos"
              />
              {busca && (
                <button type="button" onClick={() => setBusca("")} aria-label="Limpar busca">
                  ×
                </button>
              )}
            </div>
          </div>

          <div className="category-list" aria-label="Filtrar por categoria">
            {categorias.map((item) => (
              <button
                key={item}
                className={categoria === item ? "categoria ativa" : "categoria"}
                type="button"
                onClick={() => setCategoria(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {eventosFiltrados.length === 0 ? (
            <div className="empty-state">
              <span>◌</span>
              <h3>Nenhum evento encontrado</h3>
              <p>Tente outro termo ou selecione a categoria “Todos”.</p>
            </div>
          ) : (
            <div className="event-grid">
              {eventosFiltrados.map((evento, index) => (
                <EventoCard key={evento.id} evento={evento} destaque={index === 0 && busca === "" && categoria === "Todos"} />
              ))}
            </div>
          )}
        </section>
        </main>
      )}

      <Rodape />
    </div>
  );
}

export default App;
