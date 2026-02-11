import { html } from "../lib/react.js";
import { benefits } from "../data/content.js";

export default function Benefits() {
  return html`
    <section className="section" aria-label="Предности">
      <div className="container">
        <div className="section-title-wrap reveal" style=${{ animationDelay: "0.12s" }}>
          <span className="eyebrow">Предности</span>
          <h2>Практично пакување за секој бизнис</h2>
        </div>
        <div className="card-grid four">
          ${benefits.map(
            (item, index) => html`
              <article className="card reveal" key=${item.title} style=${{ animationDelay: `${0.16 + index * 0.06}s` }}>
                <div className="icon" aria-hidden="true">${item.icon}</div>
                <h3>${item.title}</h3>
                <p>${item.text}</p>
              </article>
            `
          )}
        </div>
      </div>
    </section>
  `;
}
