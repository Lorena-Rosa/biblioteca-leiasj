import React, { useState } from "react";
import "./Bibliotecario.css";

export default function Bibliotecario() {
  const [livros, setLivros] = useState([
    {
      id: 1,
      titulo: "Dom Casmurro",
      autor: "Machado de Assis",
      genero: "Romance",
      quantidade: 3,
      capa: "",
    },
  ]);

  const [form, setForm] = useState({
    titulo: "",
    autor: "",
    genero: "",
    quantidade: 1,
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleAdicionar(e) {
    e.preventDefault();
    if (!form.titulo || !form.autor || !form.genero || form.quantidade <= 0) {
      alert("Preencha todos os campos e insira quantidade válida.");
      return;
    }

    setLoading(true);
    let capa = "";
    try {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=intitle:${encodeURIComponent(
          form.titulo
        )}`
      );
      const data = await res.json();
      if (data.items && data.items.length > 0) {
        capa = data.items[0].volumeInfo.imageLinks?.thumbnail || "";
        if (capa && capa.startsWith("http:"))
          capa = capa.replace("http:", "https:");
      }
    } catch (err) {
      console.error("Erro Google Books:", err);
    }

    const novo = {
      id: Date.now(),
      ...form,
      quantidade: Number(form.quantidade),
      capa,
    };
    setLivros((s) => [novo, ...s]);
    setForm({ titulo: "", autor: "", genero: "", quantidade: 1 });
    setLoading(false);
  }

  function handleRemover(id) {
    if (!window.confirm("Remover livro?")) return;
    setLivros((s) => s.filter((l) => l.id !== id));
  }

  function ajustarQuantidade(id, delta) {
    setLivros((s) =>
      s.map((l) =>
        l.id === id
          ? { ...l, quantidade: Math.max(0, l.quantidade + delta) }
          : l
      )
    );
  }

  return (
    <section className="bibliotecario-page">
      <h2>Painel do Bibliotecário</h2>

      <form
        className="form-adicionar"
        onSubmit={handleAdicionar}
        aria-label="Formulário adicionar livro"
      >
        <input
          name="titulo"
          value={form.titulo}
          onChange={handleChange}
          placeholder="Título"
          aria-label="Título"
        />
        <input
          name="autor"
          value={form.autor}
          onChange={handleChange}
          placeholder="Autor"
          aria-label="Autor"
        />
        <input
          name="genero"
          value={form.genero}
          onChange={handleChange}
          placeholder="Gênero"
          aria-label="Gênero"
        />
        <input
          type="number"
          name="quantidade"
          min="1"
          value={form.quantidade}
          onChange={handleChange}
          placeholder="Quantidade"
          aria-label="Quantidade disponível"
        />
        <button type="submit" disabled={loading}>
          {loading ? "Buscando capa..." : "Adicionar"}
        </button>
      </form>

      <ul className="lista-livros-gerenciar">
        {livros.map((l) => (
          <li key={l.id} className="livro-gerenciar">
            <div className="info">
              {l.capa ? (
                <img src={l.capa} alt={`Capa ${l.titulo}`} />
              ) : (
                <div className="placeholder">Sem capa</div>
              )}
              <div>
                <strong>{l.titulo}</strong>
                <div className="muted">
                  {l.autor} • {l.genero}
                </div>
                <div className="quantidade">Disponíveis: {l.quantidade}</div>
              </div>
            </div>
            <div className="acoes">
              <button onClick={() => ajustarQuantidade(l.id, 1)}>+1</button>
              <button
                onClick={() => ajustarQuantidade(l.id, -1)}
                disabled={l.quantidade === 0}
              >
                -1
              </button>
              <button
                onClick={() => alert("Editar: implementar chamada ao backend")}
              >
                Editar
              </button>
              <button
                onClick={() => handleRemover(l.id)}
                className="btn-danger"
              >
                Remover
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
