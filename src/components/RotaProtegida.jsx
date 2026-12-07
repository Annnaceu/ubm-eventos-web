// src/components/RotaProtegida.jsx — o "porteiro" das TELAS (NOVO, Aula 12)
// Uma rota de layout: não desenha nada próprio; decide se a filha aparece.
// ADAPTADO do roteiro: sem react-router (não instalado neste portal — ver
// RELATORIO_AULA_12.md), não há <Outlet/> nem <Navigate/>: as filhas chegam
// por children e o desvio ao login é onNavegar("login", tela), que guarda a
// tela tentada para voltar a ela depois do login.
import { useEffect } from "react";
import { useSessao } from "../contexto/SessaoContext";

// perfis: quem pode ver as rotas filhas. Sem a prop, basta estar logado.
// tela: a tela protegida que está sendo pedida (para voltar depois do login)
function RotaProtegida({ perfis, tela, onNavegar, children }) {
  const { usuario, carregando } = useSessao();

  // 2. ninguém logado: vai para o login — guardando de onde veio, para
  // voltar depois. O efeito roda uma vez: onNavegar é estável (useCallback)
  useEffect(() => {
    if (!carregando && !usuario) {
      onNavegar("login", tela);
    }
  }, [carregando, usuario, tela, onNavegar]);

  // 1. a sessão ainda está sendo conferida (GET /me): espere a resposta.
  // Sem isto, o F5 numa página protegida mandaria ao login quem está logado
  if (carregando) {
    return <p className="aviso">Conferindo a sessão...</p>;
  }

  // 2. ninguém logado: a caminho do login (o efeito acima já desviou)
  if (!usuario) {
    return null;
  }

  // 3. logado, mas com o perfil errado: a versão em tela do 403
  if (perfis && !perfis.includes(usuario.perfil)) {
    return (
      <section className="aviso acesso-negado">
        <h2>Acesso negado</h2>
        <p>Esta página é exclusiva do perfil {perfis.join(" ou ")}.</p>
        <button type="button" className="voltar" onClick={() => onNavegar("agenda")}>
          Voltar para a lista de eventos
        </button>
      </section>
    );
  }

  // 4. pode passar: desenha a rota filha (a tela pedida)
  return children;
}

export default RotaProtegida;
