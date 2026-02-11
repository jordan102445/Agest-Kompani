import { html, useState } from "../lib/react.js";
import { productOptions } from "../data/content.js";

async function copyText(message) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(message);
    return;
  }

  const area = document.createElement("textarea");
  area.value = message;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.left = "-9999px";
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  document.body.removeChild(area);
}

export default function QuoteForm() {
  const [result, setResult] = useState(null);
  const [copyTextLabel, setCopyTextLabel] = useState("Копирај порака");

  const onSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const tip = data.get("tip");
    const kolicina = data.get("kolicina");
    const dimenzii = data.get("dimenzii");

    const message = `Здраво, заинтересиран сум за ${tip}, количина: ${kolicina}, димензии: ${dimenzii}`;

    setResult({
      message,
      waLink: `https://wa.me/38976232345?text=${encodeURIComponent(message)}`,
      tip
    });

    setCopyTextLabel("Копирај порака");
  };

  const onCopy = async () => {
    if (!result) {
      return;
    }

    try {
      await copyText(result.message);
      setCopyTextLabel("Пораката е копирана");
    } catch (error) {
      setCopyTextLabel("Копирај рачно");
    }

    setTimeout(() => {
      setCopyTextLabel("Копирај порака");
    }, 1800);
  };

  return html`
    <section className="section" id="ponuda">
      <div className="container">
        <div className="section-title-wrap reveal" style=${{ animationDelay: "0.12s" }}>
          <span className="eyebrow">Понуда</span>
          <h2>Побарај понуда</h2>
        </div>

        <article className="form-wrap reveal" style=${{ animationDelay: "0.18s" }}>
          <form id="quoteForm" onSubmit=${onSubmit} noValidate>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="ime">Име и презиме</label>
                <input id="ime" name="ime" type="text" required />
              </div>

              <div className="field">
                <label htmlFor="firma">Име на фирма (опционално)</label>
                <input id="firma" name="firma" type="text" />
              </div>

              <div className="field">
                <label htmlFor="telefon">Телефон</label>
                <input id="telefon" name="telefon" type="tel" required />
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required />
              </div>

              <div className="field">
                <label htmlFor="tip">Тип на производ</label>
                <select id="tip" name="tip" required defaultValue="">
                  <option value="" disabled>Избери тип</option>
                  ${productOptions.map((item) => html`<option key=${item} value=${item}>${item}</option>`)}
                </select>
              </div>

              <div className="field">
                <label htmlFor="dimenzii">Димензии</label>
                <input id="dimenzii" name="dimenzii" type="text" placeholder="Пример: 30 x 30 x 5 см" required />
              </div>

              <div className="field">
                <label htmlFor="kolicina">Количина</label>
                <input id="kolicina" name="kolicina" type="number" min="1" required />
              </div>

              <div className="field full">
                <label htmlFor="zabeleshka">Забелешка</label>
                <textarea id="zabeleshka" name="zabeleshka"></textarea>
              </div>

              <div className="full">
                <button type="submit" className="btn btn-primary">Подготви порака</button>
</div>
            </div>
          </form>

          ${result
            ? html`
                <div className="result-box show" aria-live="polite">
                  <p>Вашата порака е подготвена</p>
                  <div className="result-actions">
                    <button type="button" className="btn btn-secondary" onClick=${onCopy}>${copyTextLabel}</button>
                    <a
                      className="btn btn-primary"
                      href=${result.waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label=${`Испрати порака за ${result.tip} на WhatsApp`}
                    >
                      Испрати на WhatsApp
                    </a>
                  </div>
                </div>
              `
            : null}
        </article>
      </div>
    </section>
  `;
}




