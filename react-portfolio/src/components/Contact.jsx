import { useState } from "react";
import { EMAIL, PHONE, socials } from "../data.js";
import { mailtoLink, sendEmail } from "../sendEmail.js";
import Section from "./Section.jsx";

const empty = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle, sending, sent, failed

  const field = (name) => ({
    id: name,
    name,
    value: form[name],
    required: true,
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;
    // Hidden field: people never see it, so only bots fill it in
    if (new FormData(e.currentTarget).get("company")) return;
    setStatus("sending");
    try {
      await sendEmail(form);
      setForm(empty);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <Section id="contact" title="Contact">
      <div className="contact-grid">
        <div>
          <p className="contact-line">Hiring, or have a project in mind? Send me a message and I'll reply by email.</p>
          <ul className="contact-list">
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href={`tel:+91${PHONE}`}>+91 {PHONE}</a></li>
          </ul>
          <ul className="socials">
            {socials.map(([label, url]) => (
              <li key={label}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>
            ))}
          </ul>
        </div>
        <form onSubmit={onSubmit}>
          <label htmlFor="name">Your name</label>
          <input {...field("name")} type="text" autoComplete="name" />
          <label htmlFor="email">Your email</label>
          <input {...field("email")} type="email" autoComplete="email" />
          <label htmlFor="message">Message</label>
          <textarea {...field("message")} rows="5" />
          <input className="trap" type="text" name="company" tabIndex="-1" autoComplete="off" aria-hidden="true" />
          <button className="button solid" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p className="form-status" role="status">
            {status === "sent" && "Message sent. I'll reply to your email soon."}
            {status === "failed" && (
              <>Your message didn't send. <a href={mailtoLink(form)}>Send it from your email app</a> instead; what you wrote is already filled in.</>
            )}
          </p>
        </form>
      </div>
    </Section>
  );
}
