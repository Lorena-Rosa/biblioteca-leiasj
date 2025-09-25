import React from "react";
import "./Emprestimos.css";

/*
  Interface para o bibliotecário gerenciar pedidos.
  Atualização real deve vir do backend; aqui mostramos a UI.
*/
export default function Emprestimos() {
  const emprestimosExemplo = [
    {
      id: 1,
      ra: "2025001",
      aluno: "Ana Souza",
      livro: "Dom Casmurro",
      status: "pendente",
      data: "2025-09-25",
    },
    {
      id: 2,
      ra: "2025002",
      aluno: "João Lima",
      livro: "Código Limpo",
      status: "emprestado",
      data: "2025-09-20",
    },
  ];

  return (
    <section className="emprestimos-page">
      <h2>Gerenciar Empréstimos</h2>
      <table
        className="tabela-emprestimos"
        role="table"
        aria-label="Tabela de empréstimos"
      >
        <thead>
          <tr>
            <th>RA</th>
            <th>Aluno</th>
            <th>Livro</th>
            <th>Data</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {emprestimosExemplo.map((e) => (
            <tr key={e.id}>
              <td>{e.ra}</td>
              <td>{e.aluno}</td>
              <td>{e.livro}</td>
              <td>{e.data}</td>
              <td>{e.status}</td>
              <td>
                <button
                  onClick={() =>
                    alert("Aprovar: substituir por chamada ao backend")
                  }
                >
                  Aprovar
                </button>
                <button
                  onClick={() =>
                    alert("Rejeitar: substituir por chamada ao backend")
                  }
                >
                  Rejeitar
                </button>
                <button
                  onClick={() =>
                    alert(
                      "Finalizar/Devolver: substituir por chamada ao backend"
                    )
                  }
                >
                  Finalizar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
