import { html } from "../lib/react.js";
import { whyUs } from "../data/content.js";

export default function WhyUs() {
  return html`
    <section className="section" id="zoshto">
      <div className="container">
        <div className="section-title-wrap reveal" style=${{ animationDelay: "0.12s" }}>
          <span className="eyebrow">Зошто ние</span>
          <h2>Сигурен партнер за пакување</h2>
        </div>

        <article className="why-wrap reveal" style=${{ animationDelay: "0.18s" }}>
          <ul className="why-list">
            ${whyUs.map((item) => html`<li key=${item}>${item}</li>`)}
          </ul>
        </article>
      </div>
    </section>
  `;
}
