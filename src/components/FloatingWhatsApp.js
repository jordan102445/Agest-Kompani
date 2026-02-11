import { html } from "../lib/react.js";

export default function FloatingWhatsApp() {
  return html`
    <a
      className="floating-wa"
      href="https://wa.me/38976232345"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Отвори WhatsApp"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 3.9A10 10 0 0 0 3.4 18.8L2 23l4.4-1.4A10 10 0 1 0 20 3.9zM12 20a8 8 0 0 1-4.1-1.1l-.3-.2-2.6.8.9-2.5-.2-.3a8 8 0 1 1 6.3 3.3zm4.4-6c-.2-.1-1.5-.8-1.7-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.5.1a6.4 6.4 0 0 1-1.9-1.2 7.1 7.1 0 0 1-1.3-1.7c-.1-.2 0-.4.1-.5l.4-.5a1.8 1.8 0 0 0 .2-.4.4.4 0 0 0 0-.4c0-.1-.6-1.4-.8-1.9-.2-.4-.4-.4-.6-.4H8a1.1 1.1 0 0 0-.8.4 3.3 3.3 0 0 0-1 2.4 5.7 5.7 0 0 0 1.2 3A12.9 12.9 0 0 0 12.2 17c2.6 1 2.6.7 3.1.7a2.8 2.8 0 0 0 1.8-1.2 2.3 2.3 0 0 0 .2-1.2c-.1-.1-.3-.2-.6-.3z" />
      </svg>
      WhatsApp
    </a>
  `;
}


