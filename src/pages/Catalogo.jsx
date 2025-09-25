import React from "react";
import "./Catalogo.css";

export default function Catalogo({ user }) {
  // dados de exemplo
  const livros = [
    {
      id: 1,
      titulo: "Dom Casmurro",
      autor: "Machado de Assis",
      genero: "Romance",
      capa: "",
      quantidade: 2,
    },
    {
      id: 2,
      titulo: "Código Limpo",
      autor: "Robert C. Martin",
      genero: "Tecnologia",
      capa: "",
      quantidade: 0,
    },
  ];

  return (
    <section className="catalogo-page">
      <h2>Catálogo</h2>

      <div
        className="catalog-controls"
        role="search"
        aria-label="Pesquisar livros"
      >
        <input
          placeholder="Pesquisar título, autor..."
          aria-label="Pesquisar livros"
        />
        <select aria-label="Filtrar por gênero">
          <option>Todos os gêneros</option>
        </select>
        <button onClick={() => alert("Pesquisa/filtragem via backend")}>
          Buscar
        </button>
      </div>

      <div className="livros-grid" role="list">
        {livros.map((livro) => (
          <article
            key={livro.id}
            className="livro-card"
            role="listitem"
            aria-label={livro.titulo}
          >
            {livro.capa ? (
              <img src={livro.capa} alt={`Capa de ${livro.titulo}`} />
            ) : (
              <div className="livro-placeholder" aria-hidden="true">
                Sem capa
              </div>
            )}
            <h3>{livro.titulo}</h3>
            <p className="muted">{livro.autor}</p>
            <p className="muted">{livro.genero}</p>
            <p className="qtd">Disponíveis: {livro.quantidade}</p>
            <div className="card-actions">
              <button
                disabled={livro.quantidade === 0}
                onClick={() =>
                  alert(
                    "Solicitar empréstimo: implementar POST /emprestimos no backend"
                  )
                }
              >
                Solicitar Empréstimo
              </button>
              <button onClick={() => alert("Ver detalhes (rota /livro/:id)")}>
                Ver detalhes
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
