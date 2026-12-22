import { Link } from "react-router-dom";
import { SITE } from "../config.js";
import { PROJECTS, projectBySlug, waLink } from "../data/projects/index.js";
import { track } from "../lib/tracking.js";
import Icon from "./Icon.jsx";
import { openLead } from "./Header.jsx";

const FEATURED = [
  "ats-destinaire-sector-1",
  "ats-destinaire-phase-2-sector-1",
  "ats-le-grandiose-sector-150-noida-expressway",
  "ats-picturesque-reprieves-sector-152",
  "ats-homekraft-happy-trails-sector-10",
  "ats-knightsbridge-sector-124",
];

export default function Footer() {
  const featured = FEATURED.map(projectBySlug).filter(Boolean);
  return (
    <>
      <footer className="ah-foot">
        <div className="ah-wrap">
          <div className="ah-foot-grid">
            <div className="ah-foot-brand">
              <Link to="/" className="ah-foot-logo" aria-label="ATS Project.in — home">
                <span className="ah-foot-mark" aria-hidden="true">
                  <i /><i /><i /><i />
                </span>
                <span>
                  <b>ATS</b>
                  <span>Project<em>.in</em></span>
                </span>
              </Link>
              <p>
                ATSProject.in brings you a curated selection of ATS projects in Noida, Greater Noida
                and NCR. Explore premium homes with modern design, comprehensive amenities and
                well-connected locations.
              </p>
              <p className="ah-foot-cp"> — not the official ATS website.</p>
              <div className="ah-social">
                <a href={waLink("Hi, I'm interested in an ATS Group project.")} target="_blank" rel="noopener" aria-label="WhatsApp us" data-track="whatsapp_click" onClick={() => track("whatsapp_click")}>
                  <Icon name="chat" size={18} />
                </a>
                <a href={"tel:+" + SITE.phoneIntl} aria-label={"Call " + SITE.phoneDisplay} data-track="call_click" onClick={() => track("call_click")}>
                  <Icon name="phone" size={18} />
                </a>
                <button type="button" aria-label="Enquire now" onClick={() => openLead({ intent: "General enquiry" })}>
                  <Icon name="mail" size={18} />
                </button>
                <Link to="/blogs" aria-label="Read our blogs">
                  <Icon name="doc" size={18} />
                </Link>
              </div>
            </div>
            <nav aria-label="Quick links">
              <h3>Quick Links</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/projects">ATS Projects</Link></li>
                <li><Link to="/projects?city=noida">Property by Location</Link></li>
                <li><Link to="/projects?type=Residential">Property by Type</Link></li>
                <li><Link to="/blogs">Blogs</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
              </ul>
            </nav>
            <nav aria-label="Featured ATS projects">
              <h3>Featured ATS Projects</h3>
              <ul>
                {featured.map((p) => (
                  <li key={p.slug}><Link to={"/projects/" + p.slug}>{p.name}</Link></li>
                ))}
                <li><Link to="/projects">All ATS Projects</Link></li>
              </ul>
            </nav>
            <nav aria-label="Explore by location">
              <h3>Explore by Location</h3>
              <ul>
                <li><Link to="/projects-in-noida">Noida</Link></li>
                <li><Link to="/projects-in-greater-noida">Greater Noida</Link></li>
                <li><Link to="/projects?city=greater-noida&q=Sector">Greater Noida West</Link></li>
                <li><Link to="/projects?q=Sector+150">Sector 150, Noida</Link></li>
                <li><Link to="/projects?q=Sector+1">Sector 1, Greater Noida West</Link></li>
                <li><Link to="/projects?q=Sector+12">Sector 12, Greater Noida West</Link></li>
                <li><Link to="/projects?q=Yamuna+Expressway">Yamuna Expressway</Link></li>
              </ul>
            </nav>
            <nav aria-label="Explore by configuration">
              <h3>Explore by Configuration</h3>
              <ul>
                <li><Link to="/projects?bhk=2&city=noida">2 BHK Flats in Noida</Link></li>
                <li><Link to="/projects?bhk=3&city=noida">3 BHK Flats in Noida</Link></li>
                <li><Link to="/projects?bhk=4&city=noida">4 BHK Flats in Noida</Link></li>
                <li><Link to="/projects?bhk=2&city=greater-noida">2 BHK Flats in Greater Noida</Link></li>
                <li><Link to="/projects?bhk=3&city=greater-noida">3 BHK Flats in Greater Noida</Link></li>
                <li><Link to="/projects?bhk=4&city=greater-noida">4 BHK Flats in Greater Noida</Link></li>
              </ul>
            </nav>
            <div className="ah-foot-contact">
              <h3>Contact Us</h3>
              <a href={"tel:+" + SITE.phoneIntl} data-track="call_click" onClick={() => track("call_click")}>
                <span className="ah-fc-ico"><Icon name="phone" size={16} /></span> {SITE.phoneDisplay}
              </a>
              <a href="mailto:info@atsproject.in">
                <span className="ah-fc-ico"><Icon name="mail" size={16} /></span> info@atsproject.in
              </a>
              <Link to="/">
                <span className="ah-fc-ico"><Icon name="globe" size={16} /></span> www.atsproject.in
              </Link>
              <Link to="/contact">
                <span className="ah-fc-ico"><Icon name="pin" size={16} /></span> Noida, Greater Noida &amp; NCR
              </Link>
            </div>
          </div>
        </div>
        <div className="ah-foot-sky" aria-hidden="true">
          <img src="/images/home-new/footer-sky.webp" alt="" loading="lazy" decoding="async" />
        </div>
        <div className="ah-wrap">
          <div className="ah-foot-strip">
            <button type="button" onClick={() => openLead({ intent: "Site Visit" })}>
              <Icon name="calendar" size={30} /><span>Schedule<br />a Site Visit</span>
            </button>
            <button type="button" onClick={() => openLead({ intent: "Expert guidance" })}>
              <Icon name="headset" size={30} /><span>Expert<br />Guidance</span>
            </button>
            <Link to="/projects?status=New+Launch">
              <Icon name="layers" size={30} /><span>Latest<br />Project Updates</span>
            </Link>
            <Link to="/contact">
              <Icon name="handshake" size={30} /><span>End-to-End<br />Homebuying Support</span>
            </Link>
          </div>
          <p className="ah-disclaimer" id="disclaimer">
            <b>Disclaimer:</b> ATSProject.in is operated by an  for ATS Group.
            It is not the official ATS website. Project details, prices, availability, images and other
            information are for reference only and should be independently verified from the official ATS
            Group sources and the respective state RERA portal before making any purchase decision. {PROJECTS.length} projects listed.
          </p>
        </div>
        <div className="ah-foot-bottom">
          <div className="ah-wrap ah-foot-bottom-in">
            <span>© 2026 ATSProject.in. All Rights Reserved.</span>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/disclaimer">Disclaimer</Link>
          </div>
        </div>
      </footer>

      {/* Sticky mobile actions */}
      <div className="action-bar">
        <a className="btn small" href={"tel:+" + SITE.phoneIntl} data-track="call_click" onClick={() => track("call_click")}>
          ☎ Call now
        </a>
        <a
          className="btn small wa"
          target="_blank"
          rel="noopener"
          data-track="whatsapp_click"
          onClick={() => track("whatsapp_click")}
          href={waLink("Hi, I'm interested in an ATS Group project.")}
        >
          WhatsApp
        </a>
        <button type="button" className="btn small on-dark" onClick={() => openLead({ intent: "General enquiry" })}>
          Enquire
        </button>
      </div>
    </>
  );
}
