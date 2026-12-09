import { useState } from "react";
import { brand, contact } from "../content";
import { whatsappLink } from "../whatsapp";

export default function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  // No hay servidor: el formulario abre WhatsApp con el mensaje ya escrito.
  const text = [
    name && `Hola, soy ${name}.`,
    message || "Quisiera conversar sobre un proyecto.",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className="contact" id="contacto" aria-labelledby="contacto-title">
      <div className="wrap contact__grid">
        <div>
          <h2 className="contact__title" id="contacto-title">
            {contact.title}
          </h2>
          <p className="contact__text">{contact.text}</p>
          <p className="contact__email">
            O escribe a <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </p>
        </div>

        <form
          className="form"
          onSubmit={(event) => {
            event.preventDefault();
            window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
          }}
        >
          <label>
            Tu nombre
            <input type="text" name="nombre" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label>
            Qué necesitas
            <textarea
              name="mensaje"
              rows={4}
              placeholder="Ej.: una página para mi pastelería con carta y pedidos"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>
          <button className="btn btn--primary btn--block" type="submit">
            {contact.whatsappLabel}
          </button>
        </form>
      </div>
    </section>
  );
}
