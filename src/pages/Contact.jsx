import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { openLead } from "../components/Header.jsx";
import Icon from "../components/Icon.jsx";
import { ContactStrip, EnquireCard, FocusLinks, SectionHead } from "../components/PageBits.jsx";
import Seo, { PAGE_SEO } from "../components/Seo.jsx";
import { SITE } from "../config.js";
import { projectBySlug, waLink } from "../data/projects/index.js";
import { track } from "../lib/tracking.js";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const pre = searchParams.get("project");
  const project = pre && projectBySlug(pre) ? projectBySlug(pre) : null;
  useEffect(() => { track("page_view", { view: "contact" }); }, []);

  return (
    <div className="ap">
      <Seo title={PAGE_SEO.contact.t} description={PAGE_SEO.contact.d} path="contact" />
      <section className="ap-page-hero">
        <img className="ap-page-hero-bg" src="/images/home-new/enquire-bg.webp" alt="ATS projects" fetchPriority="high" />
        <div className="ap-wrap ap-page-hero-in">
          <nav className="ap-crumbs" aria-label="Breadcrumb" style={{ paddingTop: 0, marginBottom: 18 }}>
            <Link to="/">Home</Link> <span aria-hidden="true">›</span>
            <span aria-current="page">Contact</span>
          </nav>
          <h1>Find Your <em>Dream Home</em></h1>
          <p className="ap-sub">
            Questions about ATS projects in Noida, Greater Noida or Ghaziabad?
            Our channel-partner team is here to help.
          </p>
          <FocusLinks />
        </div>
      </section>

      <section className="ap-sec">
        <div className="ap-wrap">
          <SectionHead eyebrow="Get In Touch"
            title={<>Enquire About <em>ATS Projects</em></>}
            sub="Share your details and our property expert will get in touch shortly with price lists, availability and site-visit options." />
          <div className="ap-enq">
            <div className="ap-enq-side">
              {[["headset", "Expert Assistance"], ["layers", "Multiple Project Options"],
                ["calendar", "Schedule a Site Visit"], ["pin", "Noida · Greater Noida · Ghaziabad"]].map(([icon, text]) => (
                <button type="button" key={text}
                  onClick={() => openLead({ project: project ? project.slug : "", intent: "General enquiry" })}>
                  <Icon name={icon} size={36} /> {text}
                </button>
              ))}
            </div>
            <EnquireCard project={project} intent="General enquiry"
              interestOptions={["Residential", "Commercial", "Residential Plots", "Site Visit"]}
              heading={<>Enquire <em>Now</em></>} />
            <div className="ap-enq-photo">
              <img src="/images/home-new/why.webp" alt="ATS community" loading="lazy" decoding="async" />
            </div>
          </div>
          <ContactStrip email="enquiry@atsproject.in" location="Noida, Greater Noida & Ghaziabad" />
          <div className="ap-center">
            <a className="ap-btn red" href={"tel:+" + SITE.phoneIntl} onClick={() => track("call_click")}>
              <Icon name="phone" size={20} /> Call {SITE.phoneDisplay}
            </a>
            <a className="ap-btn green" target="_blank" rel="noopener"
              href={waLink("Hi, I'm interested in an ATS Group project in Noida / Greater Noida / Ghaziabad.")}
              onClick={() => track("whatsapp_click")}>WhatsApp Us</a>
            <Link className="ap-btn outline" to="/projects">Browse All Projects</Link>
          </div>
          <p className="ap-text" style={{ textAlign: "center", marginTop: 26 }}>
            Popular right now:{" "}
            <Link to="/projects/ats-knightsbridge-sector-124">ATS Knightsbridge</Link> ·{" "}
            <Link to="/projects/ats-destinaire-phase-2-sector-1">ATS Destinaire Phase 2</Link> ·{" "}
            <Link to="/projects/ats-floral-pathways-nh-24">ATS Floral Pathways</Link> ·{" "}
            <Link to="/projects/ats-bouquet-sector-132-noida-expressway">ATS Bouquet</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
