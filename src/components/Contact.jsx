import { useState } from "react";
import { PROFILE } from "../data/profile.js";
import {
  IconWhatsApp,
  IconMail,
  IconLinkedIn,
  IconGitHub,
  IconInstagram,
  IconExternal,
} from "./icons.jsx";

/* ═══ Contact — WhatsApp direct form ═══════════════════════════
   Send dabane par form ka data WhatsApp ke andar pre-filled
   message ban kar khulta hai — visitor bas SEND dabata hai aur
   poori baat seedhi Mahak ki WhatsApp chat me pohanch jati hai.
   Na backend chahiye, na email app.

   Number neeche WHATSAPP_NUMBER line me hai — badalna ho to sirf
   wahan karo. 03xx ya +92 3xx dono format chalega.              */

const WHATSAPP_NUMBER = "0324 8640948"; // ← Mahak ka WhatsApp

const PURPOSES = {
  project: "Project inquiry",
  okiiee: "Okiiee — business inquiry",
  hello: "Hello!",
};

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  /* number clean karo — +, spaces, dashes khud nikal dete hain.
     Local format (0324 8640948) ko WhatsApp ka international
     format (923248640948) khud bana dete hain. */
  const waNum = (() => {
    let n = WHATSAPP_NUMBER.replace(/\D/g, "");
    if (n.length === 11 && n.startsWith("0")) n = "92" + n.slice(1);
    if (n.length === 10) n = "92" + n;
    return n;
  })();
  const numberOk = waNum.length >= 11 && waNum.length <= 14;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!numberOk) {
      window.alert(
        "WhatsApp number is not set yet! Open Contact.jsx and put your number in the WHATSAPP_NUMBER line at the top."
      );
      return;
    }
    const fd = new FormData(e.currentTarget);
    const name = (fd.get("name") || "").toString().trim();
    const email = (fd.get("email") || "").toString().trim();
    const purpose = (fd.get("purpose") || "project").toString();
    const message = (fd.get("message") || "").toString().trim();
    if (!name || !email || !message) return;

    /* WhatsApp text — *bold* aur _italic_ WhatsApp khud render karta hai */
    const text = [
      "Hi Mahak!",
      "",
      `*Name:* ${name}`,
      `*Email:* ${email}`,
      `*Purpose:* ${PURPOSES[purpose] || "Project inquiry"}`,
      "",
      message,
      "",
      "_sent from Mahak's portfolio_",
    ].join("\n");

    const wa = `https://wa.me/${waNum}?text=${encodeURIComponent(text)}`;
    window.open(wa, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard block ho to bhi WhatsApp button maujood hai */
    }
  };

  return (
    <section className="contact reveal" id="contact">
      <div className="container contact__grid">
        <div className="contact__info">
          <p className="contact__kicker">Contact</p>
          <h2 className="contact__title">Let's Connect</h2>
          <p className="contact__sub">
            Have a project in mind, or want to work with Okiiee? Message me on
            WhatsApp — I usually reply within a day.
          </p>

          <div className="contact__links">
            <a
              className="btn btn--primary btn--big contact__wa"
              href={numberOk ? `https://wa.me/${waNum}` : "https://wa.me/"}
              target="_blank"
              rel="noreferrer"
            >
              <IconWhatsApp /> Chat on WhatsApp
            </a>
            <button
              className="btn btn--outline btn--big contact__copy"
              onClick={copyEmail}
              type="button"
            >
              <IconMail /> {copied ? "Copied — paste anywhere!" : PROFILE.email}
            </button>
            <a
              className="btn btn--outline btn--big"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <IconLinkedIn /> LinkedIn
            </a>
            <a
              className="btn btn--outline btn--big"
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
            >
              <IconGitHub /> GitHub
            </a>
            <a
              className="btn btn--outline btn--big"
              href={PROFILE.instagram}
              target="_blank"
              rel="noreferrer"
            >
              <IconInstagram /> Instagram
            </a>
          </div>

          {/* Okiiee — company reach card */}
          <a
            className="contact__okiiee"
            href="https://okiiee.com"
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact__okiiee-badge">
              Okiiee • Software Company
            </span>
            <h3>Looking for a full software team?</h3>
            <p>
              Okiiee builds websites, apps and digital solutions for growing
              businesses — I handle business &amp; growth there.
            </p>
            <span className="contact__okiiee-link">
              Visit okiiee.com <IconExternal />
            </span>
          </a>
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
            Purpose
            <select name="purpose" defaultValue="project">
              <option value="project">Project / freelance work</option>
              <option value="okiiee">Okiiee — business inquiry</option>
              <option value="hello">Just saying hello</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows="5"
              placeholder="Tell me about your project or idea..."
              required
            />
          </label>
          <button className="btn btn--big form__send form__send--wa" type="submit">
            <IconWhatsApp /> Send on WhatsApp
          </button>
          <p className="form__hint">
            Tap send — your message opens in WhatsApp, ready to go. No email
            app needed.
          </p>
          {sent && (
            <p className="form__note">
              WhatsApp just opened with your message ready — press send there
              and it lands straight in my chat.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}