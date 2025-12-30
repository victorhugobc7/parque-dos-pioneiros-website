// @ts-ignore
// src/sections/noticias/index.tsx
import React from 'react';
import './style.css';

export default function  NoticiasSection() {
  return (
    <section id="noticias" className="g-section-full">
      <div className="container">
       <h2 className="g-section-title">Notícias</h2>
        <div className="row">
          <div className="col-lg-8 mb-4">
            <div className="noticia-card">
              <div className="noticia-img">
                <img
                  src="/images/slides/noticia.jpg"
                  alt="Praia e cidade"
                /* style={{ width: '100%', height: '100%', objectFit: 'cover' }}*/
                />
                <div className="noticia-overlay">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus sed eros leo. Duis sagittis odio sed ligula egestas.
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="row g-3">
              <div className="col-12">
                <div className="noticia-card">
                  <div className="noticia-img">
                    <img
                      src="/images/slides/noticia.jpg"
                      alt="Sol e praia"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div className="noticia-overlay">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus sed eros leo.
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-12">
                <div className="noticia-card">
                  <div className="noticia-img">
                    <img
                      src="/images/slides/noticia.jpg"
                      alt="Sol e praia"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div className="noticia-overlay">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus sed eros leo.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Botão Mais notícias */}
        <div className="text-center mt-4">
          <button className="btn-more-news">Mais notícias  </button>
        </div>
      </div>
    </section>
  );
};
