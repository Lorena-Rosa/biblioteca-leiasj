import React from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/Logo3.png"; // importa a logo otimizada
import "./Header.css";

export default function Header({ user, onLogout }) {
  return (
    <header className="site-header">
      <div className="logo">
        <Link to="/" aria-label="Página inicial">
          <img src={Logo} alt="LeiaSJ logo" className="logo-img" />
        </Link>
      </div>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          {user && (
            <li>
              <Link to="/catalogo">Catálogo</Link>
            </li>
          )}
          {user?.role === "bibliotecario" && (
            <li>
              <Link to="/bibliotecario">Gerenciar</Link>
            </li>
          )}
          {user?.role === "bibliotecario" && (
            <li>
              <Link to="/emprestimos">Empréstimos</Link>
            </li>
          )}
          {user ? (
            <li>
              <button onClick={onLogout} className="logout-btn">
                Sair
              </button>
            </li>
          ) : (
            <li>
              <Link to="/login">Login</Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
