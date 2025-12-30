// @ts-ignore
import React, { useState } from 'react';
import './style.css';


const eventosDestaque = [
  {
    id: 1,
    titulo: "Oficina sobre o Planmob em Taquari",
    data: "20/02",
    horario: "08:00h",
    imagem: "/images/slides/agenda.jpg"
  },
  {
    id: 2,
    titulo: "Reunião comunitária no Parque",
    data: "25/02",
    horario: "14:00h",
    imagem: "/images/slides/agenda.jpg"
  },
  {
    id: 3,
    titulo: "Apresentação do projeto final",
    data: "05/03",
    horario: "10:00h",
    imagem: "/images/slides/agenda.jpg"
  }
];

const todosEventos = [
  ...eventosDestaque,
  { id: 4, titulo: "Evento 4", data: "10/03", horario: "09:00h", imagem: "/images/slides/agenda.jpg" },
  { id: 5, titulo: "Evento 5", data: "12/03", horario: "11:00h", imagem: "/images/slides/agenda.jpg" },
  { id: 6, titulo: "Evento 6", data: "15/03", horario: "13:00h", imagem: "/images/slides/agenda.jpg" },
];

export default function Agenda() {
  const [showModal, setShowModal] = useState(false);

  return (
    <section id="agenda" className="g-section-full bg-agenda">
      <div className="container">
        <h2 className="g-section-title-white">Agenda</h2>
        
        <div className="row g-4">
          {eventosDestaque.map(evento => (
            <div key={evento.id} className="col-md-4">
              <div className="card-agenda">
                <div className="agenda-img">
                  <img src={evento.imagem} alt={evento.titulo} />
                </div>
                <div className="agenda-info">
                  <h5 className="agenda-title">{evento.titulo}</h5>
                  <p className="agenda-data"><strong>Data:</strong> {evento.data}</p>
                  <p className="agenda-horario"><strong>Horário:</strong> {evento.horario}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <button 
            className="btn btn-lg btn-warning"
            onClick={() => setShowModal(true)}
          >
            Eventos anteriores
          </button>
        </div>
      </div>

      {showModal && (
        <div className="modal-agenda" onClick={() => setShowModal(false)}>
          <div className="modal-content-agenda" onClick={e => e.stopPropagation()}>
            <div className="modal-header-agenda">
              <h3>Eventos anteriores</h3>
              <button 
                className="btn-close-modal" 
                onClick={() => setShowModal(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body-agenda">
              <div className="row g-3">
                {todosEventos.map(evento => (
                  <div key={evento.id} className="col-md-6 col-lg-4">
                    <div className="card-agenda-modal">
                      <div className="agenda-img">
                        <img src={evento.imagem} alt={evento.titulo} />
                      </div>
                      <div className="agenda-info">
                        <h6 className="agenda-title">{evento.titulo}</h6>
                        <p className="agenda-data"><strong>Data:</strong> {evento.data}</p>
                        <p className="agenda-horario"><strong>Horário:</strong> {evento.horario}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}