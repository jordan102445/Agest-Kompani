import { html } from "./lib/react.js";
import Navbar from "./components/Navbar.js";
import Hero from "./components/Hero.js";
import Benefits from "./components/Benefits.js";
import Products from "./components/Products.js";
import WhyUs from "./components/WhyUs.js";
import QuoteForm from "./components/QuoteForm.js";
import Contact from "./components/Contact.js";
import SiteFooter from "./components/SiteFooter.js";
import FloatingWhatsApp from "./components/FloatingWhatsApp.js";

export default function App() {
  return html`
    <div className="app-shell">
      <${Navbar} />
      <main>
        <${Hero} />
        <${Benefits} />
        <${Products} />
        <${WhyUs} />
        <${QuoteForm} />
        <${Contact} />
      </main>
      <${SiteFooter} />
      <${FloatingWhatsApp} />
    </div>
  `;
}
