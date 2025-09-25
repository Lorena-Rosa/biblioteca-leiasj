import React, { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import DetalhesLivro from "./pages/DetalhesLivro";
import Login from "./components/Login";
import Bibliotecario from "./pages/Bibliotecario";
import Emprestimos from "./pages/Emprestimos";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(null); // { tipo: 'aluno'|'bibliotecario', ra?, nome? }
  const navigate = useNavigate();

  const handleLogin = (userObj) => {
    // userObj example: { tipo: 'aluno', ra: '2025001', nome: 'Ana' } or { tipo: 'bibliotecario', nome: 'Bib' }
    setUser(userObj);
    if (userObj.tipo === "bibliotecario") navigate("/bibliotecario");
    else navigate("/catalogo");
  };

  const handleLogout = () => {
    setUser(null);
    navigate("/");
  };

  return (
    <div className="app-root">
      <Header user={user} onLogout={handleLogout} />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route
            path="/catalogo"
            element={user ? <Catalogo user={user} /> : <Navigate to="/login" />}
          />
          <Route
            path="/livro/:id"
            element={user ? <DetalhesLivro /> : <Navigate to="/login" />}
          />
          <Route
            path="/bibliotecario"
            element={
              user && user.tipo === "bibliotecario" ? (
                <Bibliotecario />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/emprestimos"
            element={
              user && user.tipo === "bibliotecario" ? (
                <Emprestimos />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
