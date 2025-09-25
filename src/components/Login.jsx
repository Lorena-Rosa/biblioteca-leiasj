import React, { useState } from "react";
import "./Login.css";

/*
  Estrutura:
  - RA (ou texto "bibliotecario")
  - Senha
  - Seleção: Aluno / Bibliotecário (apenas para UI; back controlará autenticação real)
  Ao submeter, chamamos onLogin com um objeto user. (Sem validação de back)
*/
export default function Login({ onLogin }) {
  const [ra, setRa] = useState("");
  const [senha, setSenha] = useState("");
  const [tipo, setTipo] = useState("aluno");

  function handleSubmit(e) {
    e.preventDefault();
    if (!ra.trim() || !senha.trim()) {
      alert("Preencha RA e senha.");
      return;
    }
    // no front: apenas envia dados para App; backend fará validação real
    if (tipo === "bibliotecario") {
      onLogin({ tipo: "bibliotecario", nome: ra });
    } else {
      onLogin({ tipo: "aluno", ra: ra, nome: ra }); // nome provisório = ra (back populates)
    }
  }

  return (
    <section className="login-page" aria-labelledby="login-title">
      <div className="login-card">
        <h2 id="login-title">Entrar</h2>
        <form
          onSubmit={handleSubmit}
          className="login-form"
          aria-describedby="login-help"
        >
          <label htmlFor="ra">RA (ou usuário)</label>
          <input
            id="ra"
            type="text"
            value={ra}
            onChange={(e) => setRa(e.target.value)}
            required
          />

          <label htmlFor="senha">Senha</label>
          <input
            id="senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />

          <label htmlFor="tipo">Entrar como</label>
          <select
            id="tipo"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          >
            <option value="aluno">Aluno</option>
            <option value="bibliotecario">Bibliotecário</option>
          </select>

          <div className="login-actions">
            <button type="submit" className="btn-primary" aria-label="Entrar">
              Entrar
            </button>
          </div>
          <p id="login-help" className="muted">
            Obs: autenticação real será feita pelo backend.
          </p>
        </form>
      </div>
    </section>
  );
}
