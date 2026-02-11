import { html, useState } from "../lib/react.js";
import { navItems } from "../data/content.js";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return html`
    <header className="site-header">
      <nav className="navbar container" aria-label="Главна навигација">
        <a href="#pocetna" className="logo" onClick=${closeMenu}>Agest Kompani</a>

        <button
          className="menu-toggle"
          aria-expanded=${isOpen}
          aria-controls="mainMenu"
          aria-label="Отвори мени"
          onClick=${() => setIsOpen((value) => !value)}
        >
          <span></span>
        </button>

        <div id="mainMenu" className=${`nav-wrap ${isOpen ? "open" : ""}`}>
          <ul className="nav-links">
            ${navItems.map(
              (item) => html`
                <li key=${item.href}>
                  <a href=${item.href} onClick=${closeMenu}>${item.label}</a>
                </li>
              `
            )}
            <li>
              <a
                className="menu-whatsapp"
                href="https://wa.me/38976232345"
                target="_blank"
                rel="noopener noreferrer"
                onClick=${closeMenu}
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  `;
}



