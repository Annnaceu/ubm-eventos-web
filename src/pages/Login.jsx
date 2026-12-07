// src/pages/Login.jsx — a página de login (NOVO, Aula 12)
// ADAPTADO do roteiro: sem react-router (não instalado neste portal — ver
// RELATORIO_AULA_12.md), a navegação vem por props do App: destino é a tela
// para onde voltar depois do login, de é a tela protegida que mandou para
// cá (mostra o aviso azul) e onNavegar troca a tela.
import { useEffect, useState } from "react";
import { useSessao } from "../contexto/SessaoContext";
import { mensagensDeErro } from "../servicos/api";

// a ficha começa vazia: UM objeto, um campo para cada input (como na Aula 9)
const LOGIN_VAZIO = { email: "", senha: "" };

function Login({ destino = "agenda", de = null, onNavegar }) {
  const { usuario, entrar } = useSessao();
  const [form, setForm] = useState(LOGIN_VAZIO);
  const [erros, setErros] = useState([]); // mensagens vindas da API
  const [enviando, setEnviando] = useState(false); // trava o botão

  // quem JÁ está logado não tem o que fazer aqui: segue para o destino
  useEffect(() => {
    if (usuario) onNavegar(destino);
  }, [usuario, destino, onNavegar]);

  // a mesma função genérica da Aula 9: o name diz qual campo mudou
  function alterarCampo(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function enviar(e) {
    e.preventDefault(); // sem isto, o navegador recarrega a página
    setEnviando(true);
    setErros([]);
    try {
      await entrar(form.email, form.senha); // o contexto guarda token e usuário
      onNavegar(destino); // volta para onde ia (ou para a lista)
    } catch (erro) {
      setErros(mensagensDeErro(erro)); // 401 "E-mail ou senha incorretos", 400...
      setEnviando(false); // só destrava no erro: no sucesso, a tela muda
    }
  }

  if (usuario) {
    return null;
  }

  return (
    <section className="pagina pagina-acesso">
      <h2>Entrar</h2>
      {/* veio de uma página protegida? explica por que está aqui */}
      {de && (
        <p className="acesso-aviso">Entre com a sua conta para continuar.</p>
      )}
      {erros.length > 0 && (
        <ul className="form-erros">
          {erros.map((mensagem) => (
            <li key={mensagem}>{mensagem}</li>
          ))}
        </ul>
      )}
      <form className="formulario" onSubmit={enviar}>
        <label>
          E-mail
          <input type="email" name="email" value={form.email} onChange={alterarCampo}
            autoComplete="username" required />
        </label>
        <label>
          Senha
          {/* type="password": o navegador mostra pontinhos e oferece guardar a senha */}
          <input type="password" name="senha" value={form.senha} onChange={alterarCampo}
            autoComplete="current-password" required />
        </label>
        <button type="submit" className="botao" disabled={enviando}>
          {enviando ? "Entrando..." : "Entrar"}
        </button>
      </form>
      <p className="acesso-troca">
        Ainda não tem conta?{" "}
        {/* repassa o destino: quem se cadastra também volta para onde ia */}
        <button type="button" onClick={() => onNavegar("cadastro", destino)}>
          Crie a sua
        </button>
      </p>
    </section>
  );
}

export default Login;
