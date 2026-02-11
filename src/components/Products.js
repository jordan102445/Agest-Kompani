import { html } from "../lib/react.js";
import { products } from "../data/content.js";

export default function Products() {
  return html`
    <section className="section" id="proizvodi">
      <div className="container">
        <div className="section-title-wrap reveal" style=${{ animationDelay: "0.12s" }}>
          <span className="eyebrow">Производи</span>
          <h2>Што нудиме</h2>
        </div>

        <div className="card-grid products-grid">
          ${products.map(
            (item, index) => html`
              <article className="card product-card reveal" key=${item.title} style=${{ animationDelay: `${0.16 + index * 0.05}s` }}>
                <div className="icon" aria-hidden="true">${item.icon}</div>
                <h3>${item.title}</h3>
                <p>${item.text}</p>
                <a className="btn btn-secondary" href="#ponuda">Побарај понуда</a>
              </article>
            `
          )}
        </div>
      </div>
    </section>
  `;
}
