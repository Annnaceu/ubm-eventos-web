import React from "react";
import { useSessao } from "../contexto/SessaoContext"; // NOVO (Aula 12)

function Header() {
  // NOVO (Aula 12): o Header lê a sessão direto do contexto — sem props.
  // É o equivalente local do Layout.jsx do roteiro (que não existe aqui):
  // a moldura do portal é este Header, desenhado pelo App em toda tela.
  const { usuario, carregando, sair } = useSessao();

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

      {/* NOVO (Aula 12): a área da sessão, à direita do menu.
          Enquanto a sessão é conferida, não mostra nada (evita o "pisca").
          Nesta etapa a agenda é a única tela e é pública: sair só encerra
          a sessão — a navegação para a lista entra na Etapa 2, com a
          troca de telas do App. */}
      {!carregando && usuario && (
        <div className="sessao">
          <span className="sessao-usuario">
            Olá, {usuario.nome} <small>{usuario.perfil}</small>
          </span>
          <button type="button" className="sessao-sair" onClick={sair}>
            Sair
          </button>
        </div>
      )}
    </header>
  );
}

export default Header;
