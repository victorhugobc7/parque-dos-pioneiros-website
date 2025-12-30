// @ts-ignore
import React from 'react';
import './style.css';

export default function Navbar() {
  return (
    <nav className="navbar-floating navbar navbar-expand-lg">
      <div className="container-fluid d-flex align-items-center justify-content-between">

        <div>
          <img src="/logo.png" width="160px" alt="Logo" />
        </div>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
          <ul className="navbar-nav flex-column flex-lg-row text-center">
            <li><a className="nav-link" href="#noticias">Notícias</a></li>
            <li><a className="nav-link" href="#agenda">Agenda</a></li>
            <li><a className="nav-link" href="#programa">O Programa</a></li>
            <li><a className="nav-link" href="#parque">Parque dos Pioneiros</a></li>
            <li><a className="nav-link" href="#fases">Fases</a></li>
            <li><a className="nav-link" href="#documentos">Documentos</a></li>
            <li><a className="nav-link" href="#consulta">Consulta Online</a></li>
            <li><a className="nav-link" href="#videos">Vídeos</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}