import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { SITE } from "../config.js";
import { track } from "../lib/tracking.js";
import Icon from "./Icon.jsx";

const TOP_LOCS = [
  ["Noida", "/projects-in-noida"],
  ["Greater Noida", "/projects-in-greater-noida"],
  ["Noida Extension", "/projects?city=greater-noida&q=Sector"],
  ["Ghaziabad", "/projects-in-ghaziabad"],
  ["Yamuna Expressway", "/projects?q=Yamuna+Expressway"],
];

export function openLead(detail = {}) {
  window.dispatchEvent(new CustomEvent("ats-open-lead", { detail }));
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState("");
  const navigate = useNavigate();
  const close = () => { setOpen(false); setDrop(""); };
  const go = (to) => { close(); navigate(to); };

  const menu = (key, label, items) => (
    <div className="ah-drop" key={key}>
      <button
        type="button"
        className="ah-navlink"
        aria-expanded={String(drop === key)}
        onClick={() => setDrop(drop === key ? "" : key)}
      >
        {label} <span aria-hidden="true">▾</span>
      </button>
      {drop === key && (
        <div className="ah-menu">
          {items.map(([t, to]) => (
            <button type="button" key={t} onClick={() => go(to)}>{t}</button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <header className="ah-head">
      <div className="ah-topbar">
        <div className="ah-wrap ah-top-in">
          <nav className="ah-top-locs" aria-label="Locations">
            <Icon name="pin" size={16} className="ah-pin" />
            {TOP_LOCS.map(([t, to], i) => (
              <span key={t} className="ah-top-loc">
                {i > 0 && <i aria-hidden="true">|</i>}
                <Link to={to}>{t}</Link>
              </span>
            ))}
          </nav>
          <div className="ah-top-contact">
            <a href={"tel:+" + SITE.phoneIntl} data-track="call_click" onClick={() => track("call_click")}>
              <Icon name="phone" size={15} /> {SITE.phoneDisplay}
            </a>
            <i aria-hidden="true">|</i>
            <a className="ah-top-enq" href="mailto:enquiry@atsproject.in">
              <Icon name="mail" size={15} /> enquiry@atsproject.in
            </a>
          </div>
        </div>
      </div>
      <div className="ah-wrap ah-main">
        <Link className="ah-brand" to="/" aria-label="ATS Project.in — home" onClick={close}>
          <img src={SITE.logo} alt="ATS logo" width="150" height="82" />
          <span className="ah-brand-sub"></span>
        </Link>
        <button
          className="ah-toggle"
          aria-expanded={String(open)}
          aria-controls="mainNav"
          onClick={() => setOpen((o) => !o)}
        >
          Menu
        </button>
        <nav className={"ah-nav" + (open ? " open" : "")} id="mainNav" aria-label="Main">
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/about" onClick={close}>About ATS</NavLink>
          {menu("projects", "Projects", [
            ["All Projects", "/projects"],
            ["New Launch Projects", "/projects?status=New+Launch"],
            ["Upcoming Projects", "/projects?status=Upcoming"],
            ["Ready-to-Move Projects", "/projects?status=Ready"],
          ])}
          {menu("locations", "Locations", [
            ["Noida", "/projects-in-noida"],
            ["Greater Noida", "/projects-in-greater-noida"],
            ["Ghaziabad", "/projects-in-ghaziabad"],
            ["Gurugram", "/projects-in-gurugram"],
            ["Delhi", "/projects-in-delhi"],
            ["All Cities", "/projects"],
          ])}
          {menu("type", "Property Type", [
            ["Residential", "/projects?type=Residential"],
            ["Commercial", "/projects?type=Commercial"],
            ["Residential Plots", "/projects?type=Plots"],
            ["2 BHK Flats", "/projects?bhk=2"],
            ["3 BHK Flats", "/projects?bhk=3"],
            ["4 BHK Flats", "/projects?bhk=4"],
          ])}
          <NavLink to="/blogs" onClick={close}>Blogs</NavLink>
          <NavLink to="/contact" onClick={close}>Contact</NavLink>
        </nav>
        <button
          type="button"
          className="ah-enquire-btn"
          onClick={() => { close(); openLead({ intent: "General enquiry" }); }}
        >
          Enquire Now <span aria-hidden="true">→</span>
        </button>
      </div>
    </header>
  );
}
