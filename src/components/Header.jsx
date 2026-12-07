import React from "react";
import { useSessao } from "../contexto/SessaoContext"; // NOVO (Aula 12)

function Header({ onNavegar }) {
  // NOVO (Aula 12): o Header lê a sessão direto do contexto — sem props.
  // É o equivalente local do Layout.jsx do roteiro (que não existe aqui):
  // a moldura do portal é este Header, desenhado pelo App em toda tela.
  const { usuario, carregando, sair } = useSessao();

  // NOVO (Aula 12, Etapa 2): sai e volta para a lista pública. Sem
  // react-router não há transição de rota: as duas mudanças de estado
  // acontecem no mesmo clique e o React as desenha juntas — a tela
  // protegida não chega a aparecer sem usuário.
  function encerrarSessao() {
    sair();
    onNavegar("agenda");
  }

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
        {/* ADAPTADO (Aula 12): sem NavLink, a Agenda é um botão que troca a
            tela — o href="#agenda" não voltaria da tela de login */}
        <button type="button" onClick={() => onNavegar("agenda")}>Agenda</button>
        {/* ALTERADO (Aula 12, Etapa 3): só o ADMIN vê o que só ele pode fazer.
            usuario?.perfil: o ?. evita o erro quando usuario é null (visitante) */}
        {usuario?.perfil === "ADMIN" && (
          <>
            <button type="button" onClick={() => onNavegar("novo-evento")}>Novo evento</button>
            <button type="button" onClick={() => onNavegar("admin")}>Painel</button> {/* NOVO (Etapa 4) */}
          </>
        )}
        {/* NOVO (Aula 12, Etapa 4): qualquer perfil logado tem as suas inscrições */}
        {usuario && (
          <button type="button" onClick={() => onNavegar("minhas-inscricoes")}>Minhas inscrições</button>
        )}
        <a href="#sobre">Sobre</a>
      </nav>

      <a className="header-action" href="#agenda">Ver eventos <span>↗</span></a>

      {/* NOVO (Aula 12, Etapa 2): a área da sessão passa a ter as duas
          situações — o ternário substitui a da Etapa 1 */}
      {!carregando && (
        <div className="sessao">
          {usuario ? (
            <>
              <span className="sessao-usuario">
                Olá, {usuario.nome} <small>{usuario.perfil}</small>
              </span>
              <button type="button" className="sessao-sair" onClick={encerrarSessao}>
                Sair
              </button>
            </>
          ) : (
            <>
              {/* NOVO (Aula 12, Etapa 2): o visitante vê as portas de entrada */}
              <button type="button" className="sessao-entrar" onClick={() => onNavegar("login")}>
                Entrar
              </button>
              <button type="button" className="sessao-entrar" onClick={() => onNavegar("cadastro")}>
                Criar conta
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
}

export default Header;
