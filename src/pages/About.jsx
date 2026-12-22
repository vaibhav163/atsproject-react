import { useEffect } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import { Eyebrow, FocusLinks, SectionHead } from "../components/PageBits.jsx";
import Seo, { PAGE_SEO } from "../components/Seo.jsx";
import { SITE } from "../config.js";
import { PROJECTS } from "../data/projects/index.js";
import { track } from "../lib/tracking.js";

export default function About() {
  useEffect(() => { track("page_view", { view: "about" }); }, []);
  return (
    <div className="ap">
      <Seo title={PAGE_SEO.about.t} description={PAGE_SEO.about.d} path="about" />
      <section className="ap-page-hero">
        <img className="ap-page-hero-bg" src="/images/home-new/about.webp" alt="ATS Group residential project" fetchPriority="high" />
        <div className="ap-wrap ap-page-hero-in">
          <nav className="ap-crumbs" aria-label="Breadcrumb" style={{ paddingTop: 0, marginBottom: 18 }}>
            <Link to="/">Home</Link> <span aria-hidden="true">›</span>
            <span aria-current="page">About</span>
          </nav>
          <h1>About <em>ATS Group</em></h1>
          <p className="ap-sub">
            A legacy of trust, quality and thoughtful living — with our main focus on
            Noida, Greater Noida and Ghaziabad.
          </p>
          <FocusLinks />
        </div>
      </section>

      <section className="ap-sec">
        <div className="ap-wrap">
          <div className="ap-split">
            <div>
              <Eyebrow left>About ATS</Eyebrow>
              <h2 className="ap-h2">A Legacy of Trust, Quality & <em>Thoughtful Living</em></h2>
              <p className="ap-text" style={{ marginTop: 20 }}>
                ATS Group — through ATS Greens and its housing arm ATS Homekraft — is a
                Noida-headquartered real estate developer known for green, low-density
                residential communities, quality construction and timely delivery.
              </p>
              <p className="ap-text" style={{ marginTop: 14 }}>
                The portfolio on this site spans {PROJECTS.length} projects, with our main focus on
                Noida, Greater Noida and Ghaziabad: flagship Noida residences such as
                Knightsbridge (Sector 124), Le Grandiose and Kingston Heath (Sector 150);
                Greater Noida projects including Destinaire, Rhapsody, Happy Trails and
                Nobility; Ghaziabad projects including Floral Pathways and Khyber Range;
                plus commercial developments like ATS Bouquet.
              </p>
              <div className="ap-factgrid" style={{ gridTemplateColumns: "1fr 1fr" }}>
                {[["award", "25+ Years", "of Experience since 1998"],
                  ["building", "48+ Projects", "Delivered by ATS Group"],
                  ["users", "35,000+ Customers", "Happy ATS homeowners"],
                  ["pin", "Main Focus", "Noida · Greater Noida · Ghaziabad"]].map(([icon, bold, small]) => (
                  <div key={bold} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                    <span style={{ color: "#c40014" }}><Icon name={icon} size={34} /></span>
                    <span><b style={{ display: "block", fontSize: "1.12rem" }}>{bold}</b>
                    <small style={{ color: "#2c3a31", fontWeight: 650 }}>{small}</small></span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <Link className="ap-btn red" to="/projects">Explore ATS Projects <span aria-hidden="true">→</span></Link>
                <a className="ap-btn outline" href={"tel:+" + SITE.phoneIntl} onClick={() => track("call_click")}>
                  Call {SITE.phoneDisplay}
                </a>
              </div>
            </div>
            <figure className="ap-photo" style={{ margin: 0 }}>
              <img src="/images/home-new/advantage.webp" alt="ATS Group community" loading="lazy" decoding="async" />
            </figure>
          </div>
        </div>
      </section>

      <section className="ap-sec tint">
        <div className="ap-wrap">
          <SectionHead eyebrow=""
            title={<>How This Website <em>Works for You</em></>} />
          <div className="ap-why-grid" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
            {[["shield", "Channel Partner Desk",
               "This website is operated by an  of ATS Group — it is not the official ATS Group website. Your enquiry comes to us, and we arrange site visits, price lists and booking assistance."],
              ["globe", "Official Developer Website",
               "Project details on the developer's official website prevail over anything on this site. Always verify RERA registration on the state RERA portal before booking."],
              ["pin", "Start in Focus Cities",
               "Browse Noida, Greater Noida and Ghaziabad projects first, compare configurations and prices on request, then book a guided site visit with our desk."]].map(([icon, bold, small]) => (
              <div className="ap-why-card" key={bold} style={{ cursor: "default" }}>
                <span className="ic"><Icon name={icon} size={32} /></span>
                <span><b>{bold}</b><small>{small}</small></span>
              </div>
            ))}
          </div>
          <div className="ap-center">
            <Link className="ap-btn red" to="/projects-in-noida">ATS in Noida</Link>
            <Link className="ap-btn green" to="/projects-in-greater-noida">ATS in Greater Noida</Link>
            <Link className="ap-btn outline-red" to="/projects-in-ghaziabad">ATS in Ghaziabad</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
