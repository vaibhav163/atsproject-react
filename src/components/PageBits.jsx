import { useState } from "react";
import { Link } from "react-router-dom";
import { SITE } from "../config.js";
import { submitLead, validName, validPhone } from "../lib/lead.js";
import { track } from "../lib/tracking.js";
import Icon from "./Icon.jsx";
import { useToast } from "./Toast.jsx";

// Shared vibrant inner-page bits (Bouquet reference design).
export function Eyebrow({ children, left = false }) {
  return (
    <p className={"ap-eyebrow" + (left ? " left" : "")}>
      <i aria-hidden="true" /> {children} <i aria-hidden="true" />
    </p>
  );
}

export function SectionHead({ eyebrow, title, sub }) {
  return (
    <div className="ap-head">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {sub ? <p className="ap-sub">{sub}</p> : null}
    </div>
  );
}

// Main-focus city links: Noida, Greater Noida, Ghaziabad first.
export function FocusLinks() {
  return (
    <div className="ap-focus">
      <Link to="/projects-in-noida">ATS in Noida</Link>
      <Link to="/projects-in-greater-noida">ATS in Greater Noida</Link>
      <Link to="/projects-in-ghaziabad">ATS in Ghaziabad</Link>
      <Link className="alt" to="/projects">All Cities</Link>
    </div>
  );
}

// Hero / section enquire form card (reference: Enquire Now, red submit).
export function EnquireCard({ project, heading, sub, interestOptions, intent = "Project enquiry" }) {
  const toast = useToast();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const projectName = project ? project.name : "General enquiry";

  async function onSubmit(ev) {
    ev.preventDefault();
    const errs = {};
    if (!validName(name)) errs.name = "Please enter your name.";
    if (!validPhone(phone)) errs.phone = "Enter a valid 10-digit mobile number.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast("Please fix the highlighted fields and try again.", "err");
      return;
    }
    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      project: projectName,
      message:
        intent + " — Project: " + projectName +
        (interest ? ". Interested in: " + interest : "") +
        (message.trim() ? ". Message: " + message.trim() : "") +
        ". Please share price list, availability and site-visit options. Consent: Yes — call/SMS/email/WhatsApp.",
      _subject: "New enquiry (" + intent + ") — " + projectName,
      _template: "table",
    };
    setSending(true);
    const sent = await submitLead(payload, project ? project.slug : "general", toast);
    setSending(false);
    if (sent) { setName(""); setPhone(""); setEmail(""); setMessage(""); setErrors({}); }
  }

  return (
    <form className="ap-form" noValidate onSubmit={onSubmit} aria-label={heading || "Enquire now"}>
      <h2>{heading || <>Enquire <em>Now</em></>}</h2>
      <p>{sub || "Get project details, price list and site visit assistance."}</p>
      <label>
        Your Name *
        <input type="text" name="name" autoComplete="name" placeholder="Your Name *"
          value={name} aria-invalid={String(!!errors.name)} onChange={(e) => setName(e.target.value)} />
        {errors.name && <span className="ap-field-err">{errors.name}</span>}
      </label>
      <label>
        Mobile Number *
        <input type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="Mobile Number *"
          value={phone} aria-invalid={String(!!errors.phone)} onChange={(e) => setPhone(e.target.value)} />
        {errors.phone && <span className="ap-field-err">{errors.phone}</span>}
      </label>
      <label>
        Email Address
        <input type="email" name="email" autoComplete="email" placeholder="Email Address"
          value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      {interestOptions && interestOptions.length ? (
        <label>
          Interested In
          <select name="interest" value={interest} onChange={(e) => setInterest(e.target.value)}>
            <option value="">Interested In</option>
            {interestOptions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
      ) : (
        <label>
          Your Message (Optional)
          <textarea name="message" rows="3" placeholder="Your Message (Optional)"
            value={message} onChange={(e) => setMessage(e.target.value)} />
        </label>
      )}
      <button className="ap-btn red" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Submit Enquiry"} <span aria-hidden="true">→</span>
      </button>
      <p className="fine">
        Or call <a href={"tel:+" + SITE.phoneIntl} onClick={() => track("call_click")}>{SITE.phoneDisplay}</a>
      </p>
    </form>
  );
}

export function ContactStrip({ email, location }) {
  return (
    <div className="ap-contact-strip">
      <a href={"tel:+" + SITE.phoneIntl} onClick={() => track("call_click")}>
        <Icon name="phone" size={34} />
        <span><small>Call Us</small><b>{SITE.phoneDisplay}</b></span>
      </a>
      <a href={"mailto:" + email}>
        <Icon name="mail" size={34} />
        <span><small>Email Us</small><b>{email}</b></span>
      </a>
      <span>
        <Icon name="pin" size={34} />
        <span><small>Project Location</small><b>{location}</b></span>
      </span>
    </div>
  );
}
