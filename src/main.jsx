import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { SessaoProvider } from "./contexto/SessaoContext"; // NOVO (Aula 12)
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* NOVO (Aula 12): a sessão envolve o App inteiro — toda página e todo
        componente lá dentro podem perguntar "quem está logado?"
        Sem BrowserRouter: o react-router não está instalado neste portal
        (ver RELATORIO_AULA_12.md) — a navegação é por estado local no App. */}
    <SessaoProvider>
      <App />
    </SessaoProvider>
  </StrictMode>
);
