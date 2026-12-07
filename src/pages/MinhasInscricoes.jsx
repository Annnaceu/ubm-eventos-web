// src/pages/MinhasInscricoes.jsx — o painel do aluno (NOVO, Aula 12)
// ADAPTADO do roteiro: sem react-router (não instalado neste portal — ver
// RELATORIO_AULA_12.md), o título do evento é texto, não link — não há
// página de detalhe para onde levar; "Ver os eventos" é um botão.
import { useEffect, useState } from "react";
import { listarMinhasInscricoes } from "../servicos/conta";
import { useSessao } from "../contexto/SessaoContext";

 // "2026-11-19T21:40:12.345Z" -> "19/11/2026"
 function formatarData(iso) {
   return new Date(iso).toLocaleDateString("pt-BR");
 }

 function MinhasInscricoes({ onNavegar }) {
   // a RotaProtegida garante: quando esta página aparece, usuario NÃO é null
   const { usuario } = useSessao();
   const [inscricoes, setInscricoes] = useState([]);
   const [carregando, setCarregando] = useState(true);
   const [erro, setErro] = useState(false);

    // os três estados de sempre (Aula 5): carregando, erro, sucesso
    useEffect(() => {
      async function carregarInscricoes() {
        try {
          // GET /me/inscricoes: a API sabe QUEM pede pelo token (interceptor)
          setInscricoes(await listarMinhasInscricoes());
        } catch {
          setErro(true);
        } finally {
          setCarregando(false);
        }
      }
      carregarInscricoes();
    }, []);

  if (carregando) {
    return <p className="aviso">Carregando as suas inscrições...</p>;
  }
  if (erro) {
    return <p className="aviso">Não foi possível carregar as suas inscrições.</p>;
  }

    return (
      <section className="pagina painel">
        <h2>Minhas inscrições</h2>
        <p className="painel-resumo">
          {usuario.nome} · {inscricoes.length}{" "}
          {inscricoes.length === 1 ? "inscrição" : "inscrições"}
        </p>

         {inscricoes.length > 0 ? (
          <ul className="minhas-inscricoes">
            {inscricoes.map((inscricao) => (
              <li key={inscricao.id}>
                <div>
                  {/* o evento vem DENTRO da inscrição: o select atravessou a relação */}
                   <strong>{inscricao.evento.titulo}</strong>
                   <span>{inscricao.evento.data} — {inscricao.evento.local}</span>
                 </div>
                 <small>Inscrição feita em {formatarData(inscricao.criadaEm)}</small>
               </li>
            ))}
          </ul>
       ) : (
          <p className="lista-vazia">
            Você ainda não se inscreveu em nenhum evento.{" "}
            <button type="button" className="link" onClick={() => onNavegar("agenda")}>
              Ver os eventos
            </button>
          </p>
       )}
     </section>
  );
}

 export default MinhasInscricoes;
