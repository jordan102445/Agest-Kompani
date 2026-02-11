import { html } from "../lib/react.js";

export default function Contact() {
  return html`
    <section className="section" id="kontakt">
      <div className="container contact-grid">
        <article className="contact-card reveal" style=${{ animationDelay: "0.12s" }}>
          <div className="section-title-wrap">
            <span className="eyebrow">Контакт</span>
            <h2>Стапи во контакт со Agest Kompani</h2>
          </div>
          <p className="contact-item">Телефон: +389 76 232 345</p>
          <p className="contact-item">Email: info@agestkompani.mk</p>
          <p className="contact-item">Локација: Северна Македонија</p>
        </article>

        <article className="contact-card reveal" style=${{ animationDelay: "0.2s" }}>
          <h3>Контакт на социјални мрежи</h3>
          <p className="subtitle compact">Контактирајте нѐ преку нашите профили на социјални мрежи.</p>

          <div className="socials">
            <a href="https://www.facebook.com/goran.tonev.17" className="social-link" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 22v-8h2.7l.5-3h-3.2V9.1c0-.9.3-1.6 1.7-1.6h1.7V4.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.4V11H8v3h2.2v8h3.3z" />
              </svg>
            </a>
            <a href="https://www.instagram.com/gorantonev/" className="social-link" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 7a5 5 0 1 0 5 5 5 5 0 0 0-5-5zm0 8.2a3.2 3.2 0 1 1 3.2-3.2 3.2 3.2 0 0 1-3.2 3.2zM18.4 6.8a1.2 1.2 0 1 0 1.2 1.2 1.2 1.2 0 0 0-1.2-1.2zM12 2.5c3.1 0 3.5 0 4.8.1a6.5 6.5 0 0 1 2.2.4 4.5 4.5 0 0 1 1.6 1 4.5 4.5 0 0 1 1 1.6 6.5 6.5 0 0 1 .4 2.2c.1 1.3.1 1.7.1 4.8s0 3.5-.1 4.8a6.5 6.5 0 0 1-.4 2.2 4.7 4.7 0 0 1-2.6 2.6 6.5 6.5 0 0 1-2.2.4c-1.3.1-1.7.1-4.8.1s-3.5 0-4.8-.1a6.5 6.5 0 0 1-2.2-.4 4.5 4.5 0 0 1-1.6-1 4.5 4.5 0 0 1-1-1.6 6.5 6.5 0 0 1-.4-2.2c-.1-1.3-.1-1.7-.1-4.8s0-3.5.1-4.8a6.5 6.5 0 0 1 .4-2.2A4.7 4.7 0 0 1 5 3a6.5 6.5 0 0 1 2.2-.4c1.3-.1 1.7-.1 4.8-.1zm0-1.8c-3.1 0-3.6 0-4.9.1a8.3 8.3 0 0 0-2.8.5A6.5 6.5 0 0 0 2 2.8 6.5 6.5 0 0 0 .5 5.1 8.3 8.3 0 0 0 0 7.9C0 9.2 0 9.7 0 12.8s0 3.6.1 4.9a8.3 8.3 0 0 0 .5 2.8A6.5 6.5 0 0 0 2.1 22a6.5 6.5 0 0 0 2.3 1.5 8.3 8.3 0 0 0 2.8.5c1.3.1 1.8.1 4.9.1s3.6 0 4.9-.1a8.3 8.3 0 0 0 2.8-.5 6.7 6.7 0 0 0 3.8-3.8 8.3 8.3 0 0 0 .5-2.8c.1-1.3.1-1.8.1-4.9s0-3.6-.1-4.9a8.3 8.3 0 0 0-.5-2.8A6.5 6.5 0 0 0 22 2.9a6.5 6.5 0 0 0-2.3-1.5 8.3 8.3 0 0 0-2.8-.5C15.6.8 15.1.7 12 .7z" />
              </svg>
            </a>
          </div>
        </article>
      </div>
    </section>
  `;
}



