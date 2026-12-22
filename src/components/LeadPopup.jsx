import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { SITE } from "../config.js";
import { PROJECTS, projectBySlug, sortProjects } from "../data/projects/index.js";
import { submitLead, validName, validPhone } from "../lib/lead.js";
import { useToast } from "./Toast.jsx";

// Minimalist lead popup: photo + Project + Name + Mobile + one button.
// Auto-shows once per session (~6s home/city, ~25s project pages so the
// page form is seen first). Any button can open it via the
// "ats-open-lead" event with { project, intent, button }.
const SEEN_KEY = "leadpop-seen";
const SORTED = sortProjects(PROJECTS);

function eligible(pathname) {
  return (
    pathname === "/" ||
    /^\/projects\/[a-z0-9-]+$/.test(pathname) ||
    /^\/projects-in-[a-z-]+$/.test(pathname)
  );
}

export default function LeadPopup() {
  const { pathname } = useLocation();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [project, setProject] = useState("");
  const [intent, setIntent] = useState("General enquiry");
  const [button, setButton] = useState("Request Callback");
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const slugMatch = pathname.match(/^\/projects\/([a-z0-9-]+)$/);
  const urlProject = slugMatch ? projectBySlug(slugMatch[1]) : null;
  const sel = projectBySlug(project);
  const heroImg = (sel && sel.hero) || "/images/home-new/hero.webp";

  useEffect(() => {
    const onOpen = (e) => {
      const d = e.detail || {};
      setProject(d.project || (urlProject ? urlProject.slug : ""));
      setIntent(d.intent || "General enquiry");
      setButton(d.button || "Request Callback");
      setErrors({});
      setOpen(true);
    };
    window.addEventListener("ats-open-lead", onOpen);
    return () => window.removeEventListener("ats-open-lead", onOpen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!eligible(pathname)) return;
    let seen = false;
    try { seen = !!sessionStorage.getItem(SEEN_KEY); } catch (e) {}
    if (seen) return;
    const delay = urlProject ? 25000 : 6000;
    const t = setTimeout(() => {
      setProject(urlProject ? urlProject.slug : "");
      setIntent(urlProject ? "Project enquiry" : "General enquiry");
      setButton("Request Callback");
      setOpen(true);
      try { sessionStorage.setItem(SEEN_KEY, "1"); } catch (e) {}
    }, delay);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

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
    const projectName = sel ? sel.name : "General enquiry";
    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      project: projectName,
      message:
        "Enquiry via popup. Project: " + projectName + ". Intent: " + intent +
        ". Page: " + pathname + ". Consent: Yes — call/SMS/email/WhatsApp.",
      _subject: "New enquiry (" + intent + ") — " + projectName,
      _template: "table",
    };
    setSending(true);
    const sent = await submitLead(payload, project || "general", toast);
    setSending(false);
    if (sent) setOpen(false);
  }

  return (
    <div className="ah-pop-overlay" onClick={() => setOpen(false)} role="presentation">
      <div className="ah-pop" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="ah-pop-close" aria-label="Close popup" onClick={() => setOpen(false)}>
          ×
        </button>
        <div className="ah-pop-media" aria-hidden="true">
          <img src={heroImg} alt="" />
          <span>{sel ? sel.name : "ATS Projects"}</span>
        </div>
        <form className="ah-pop-form" noValidate onSubmit={onSubmit} role="dialog" aria-modal="true" aria-label="Enquire now">
          <h2>{intent === "General enquiry" ? "Enquire Now" : intent}</h2>
          <p>Share your details and our team will call you back shortly.</p>
          <label>
            Project
            <select name="project" value={project} onChange={(e) => setProject(e.target.value)}>
              <option value="">General enquiry — help me choose</option>
              {SORTED.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} — {p.location}
                </option>
              ))}
            </select>
          </label>
          <label>
            Your Name
            <input
              type="text" name="name" autoComplete="name" placeholder="Your name"
              value={name} aria-invalid={String(!!errors.name)}
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && <span className="ah-field-err">{errors.name}</span>}
          </label>
          <label>
            Mobile Number
            <input
              type="tel" name="phone" autoComplete="tel" inputMode="tel"
              placeholder="10-digit mobile number"
              value={phone} aria-invalid={String(!!errors.phone)}
              onChange={(e) => setPhone(e.target.value)}
            />
            {errors.phone && <span className="ah-field-err">{errors.phone}</span>}
          </label>
          <button className="ah-pop-submit" type="submit" disabled={sending}>
            {sending ? "Sending…" : button}
          </button>
          <p className="ah-pop-fine">
            Prefer talking? Call <a href={"tel:+" + SITE.phoneIntl}>{SITE.phoneDisplay}</a>
          </p>
        </form>
      </div>
    </div>
  );
}
