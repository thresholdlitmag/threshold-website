import { FormEvent, useState } from "react";
import {
  CONTACT_EMAIL,
  FORMSPREE_FORM_ID,
  contactFormReady,
} from "../data/site";
import { showerPetals } from "../lib/petals";

type Status = "idle" | "sending" | "sent" | "error" | "unconnected";

/* Shown as the email subject, so the inbox says what each message is. */
const SUBJECTS: Record<string, string> = {
  general: "General inquiry",
  submissions: "Submissions",
  other: "Something else",
};

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!contactFormReady) {
      setStatus("unconnected");
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);
    const subject = SUBJECTS[String(data.get("subject"))] ?? "Message";
    data.set("_subject", `Threshold website: ${subject}`);

    setStatus("sending");
    try {
      const response = await fetch(
        `https://formspree.io/f/${FORMSPREE_FORM_ID.trim()}`,
        {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        },
      );
      if (!response.ok) throw new Error(`Formspree said ${response.status}`);

      form.reset();
      setStatus("sent");
      showerPetals();
    } catch {
      // Whatever went wrong, the message didn't arrive — say so, and
      // keep what they typed so they can try again or copy it.
      setStatus("error");
    }
  }

  return (
    <div className="page container">
      <span className="kicker">Get in Touch</span>
      <h1 className="page-title">Contact</h1>
      <hr className="rule-double" />

      <section className="contact-single">
        <form className="form" onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" required />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              placeholder="hello@gmail.com"
              required
            />
          </label>
          <label>
            Subject
            <select name="subject" defaultValue="general">
              <option value="general">General inquiry</option>
              <option value="submissions">Submissions</option>
              <option value="other">Something else</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={6}
              placeholder="Salutations! My name is hello, and I was wondering whether I could say hi..."
              required
            />
          </label>
          {/* Spam trap: hidden from people, filled in by bots, and any
              message with it filled in is dropped by Formspree. */}
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ display: "none" }}
          />
          <div>
            <button
              className="btn"
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending…" : "Send Message"}
            </button>
          </div>
          <p className="form__status" role="status" aria-live="polite">
            {status === "sent" &&
              "Thank you! Your message was sent. We'll get back to you soon."}
            {status === "error" && (
              <>
                Sorry, your message didn't go through. Please try again, or
                email us at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </>
            )}
            {status === "unconnected" && (
              <>
                This form isn't connected yet, so no message was sent. Please
                email us at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </>
            )}
          </p>
        </form>

        <div className="sidebar__box">
          <h3>Elsewhere</h3>
          <ul>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <em>Email</em>
            </li>
            <li>
              <a
                href="https://www.instagram.com/threshlitmag"
                target="_blank"
                rel="noreferrer"
              >
                @threshlitmag
              </a>
              <em>Instagram</em>
            </li>
            <li>
              <a
                href="https://www.facebook.com/p/Threshold-Literary-and-Arts-Magazine-100049047613023/"
                target="_blank"
                rel="noreferrer"
              >
                Threshold Literary and Arts Magazine
              </a>
              <em>Facebook</em>
            </li>
            <li>
              <a href="#" onClick={(e) => e.preventDefault()}>
                7GV5-NS9W-SBDDC
              </a>
              <em>Schoology Group Code</em>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
