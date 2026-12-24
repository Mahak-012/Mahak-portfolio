import { useState } from "react";
import { PROFILE } from "../data/profile.js";
import {
  IconArrow,
  IconMail,
  IconLinkedIn,
  IconGitHub,
  IconInstagram,
} from "./icons.jsx";

/* ═══ Contact — info + links + form (mailto compose) ═══════════ */

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = (fd.get("name") || "").toString().trim();
    const email = (fd.get("email") || "").toString().trim();
    const message = (fd.get("message") || "").toString().trim();
    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section className="contact reveal" id="contact">
      <div className="container contact__grid">
        <div className="contact__info">
          <p className="contact__kicker">Contact</p>
          <h2 className="contact__title">Let's Connect</h2>
          <p className="contact__sub">
            Have a project in mind? Fill the form or ping me on any platform below — I usually reply within a day.
          </p>
          <div className="contact__links">
            <a className="btn btn--primary btn--big" href={`mailto:${PROFILE.email}`}>
              <IconMail /> Email
            </a>
            <a className="btn btn--outline btn--big" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              <IconLinkedIn /> LinkedIn
            </a>
            <a className="btn btn--outline btn--big" href={PROFILE.github} target="_blank" rel="noreferrer">
              <IconGitHub /> GitHub
            </a>
            <a className="btn btn--outline btn--big" href={PROFILE.instagram} target="_blank" rel="noreferrer">
              <IconInstagram /> Instagram
            </a>
          </div>
        </div>

        <form className="contact__form" onSubmit={onSubmit}>
          <div className="form__row">
            <label>
              Name
              <input name="name" type="text" placeholder="Your name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" placeholder="you@example.com" required />
            </label>
          </div>
          <label>
            Message
            <textarea name="message" rows="5" placeholder="Tell me about your project..." required />
          </label>
          <button className="btn btn--primary btn--big form__send" type="submit">
            <IconArrow /> Send Message
          </button>
          {sent && (
            <p className="form__note">
              Your email app just opened with the message pre-filled — press send and it's on its way.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
