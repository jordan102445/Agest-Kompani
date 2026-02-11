import { html } from "../lib/react.js";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return html`
    <footer className="site-footer">
      <div className="container">
        <p>© ${year} Agest Kompani • Картонски и прехранбени пакувања • Сите права се задржани.</p>
      </div>
    </footer>
  `;
}

