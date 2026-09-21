import React from "react";

const icones = {
  Tecnologia: "⌁",
  Workshop: "✦",
  Carreira: "↗",
  Competição: "⚡",
  Oficina: "◈",
  Design: "⌘",
  Acadêmico: "＋"
};

function EventoCard({ evento, destaque }) {
  return (
    <article className={destaque ? "evento-card evento-destaque" : "evento-card"}>
      <div className="card-top">
        <span className="categoria-tag">
          <span>{icones[evento.categoria] || "•"}</span> {evento.categoria}
        </span>
        <span className="card-id">#{String(evento.id).padStart(2, "0")}</span>
      </div>

      <div className="date-block">
        <strong>{evento.data.split("/")[0]}</strong>
        <span>{evento.data.split("/")[1]}/{evento.data.split("/")[2]}</span>
      </div>

      <h3>{evento.titulo}</h3>
      <p className="card-description">{evento.descricao}</p>

      <div className="event-meta">
        <span><b>◷</b> {evento.horario}</span>
        <span><b>⌖</b> {evento.local}</span>
      </div>

      <div className="card-footer">
        <span>Com {evento.palestrante}</span>
        <span className="vagas">{evento.vagas} vagas</span>
      </div>
    </article>
  );
}

export default EventoCard;
