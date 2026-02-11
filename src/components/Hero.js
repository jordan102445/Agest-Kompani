import { html } from "../lib/react.js";

export default function Hero() {
  return html`
    <section className="hero" id="pocetna">
      <div className="container">
        <article className="hero-card reveal" style=${{ animationDelay: "0.06s" }}>
          <p className="eyebrow">Agest Kompani</p>
          <h1>Картонски кутии и пакување за храна по мерка</h1>
          <p className="subtitle">
            Кутии за пица, торти, пастрмајлии, помфрит и транспортна картонжа.
          </p>
          <div className="btn-row">
            <a className="btn btn-primary" href="#proizvodi">Види производи</a>
            <a className="btn btn-secondary" href="#ponuda">Побарај понуда</a>
          </div>
        </article>
      </div>
    </section>
  `;
}

