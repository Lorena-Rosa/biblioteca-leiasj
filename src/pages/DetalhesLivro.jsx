import React from "react";
import "./DetalhesLivro.css";

export default function DetalhesLivro() {
  // rota /livro/:id — quando integrar backend, buscar por id
  return (
    <section className="detalhes-page">
      <h2>Detalhes do Livro</h2>
      <p>
        Aqui virão informações detalhadas do livro (sinopse, ano, editora,
        disponibilidade).
      </p>
      <p>
        <em>Integre com o backend para puxar dados reais por ID.</em>
      </p>
    </section>
  );
}
