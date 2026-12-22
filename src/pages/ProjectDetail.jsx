import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { openLead } from "../components/Header.jsx";
import Icon from "../components/Icon.jsx";
import { ContactStrip, EnquireCard, SectionHead } from "../components/PageBits.jsx";
import ProjectCard, { projectLocLine } from "../components/ProjectCard.jsx";
import Seo from "../components/Seo.jsx";
import { SITE } from "../config.js";
import { PROJECTS, projectBySlug, sortProjects, statusLabel, waLink } from "../data/projects/index.js";
import { track } from "../lib/tracking.js";
import NotFound from "./NotFound.jsx";

// Bouquet verified 2026-12-20 official atsinfraltd.com/bouquet: RERA
// UPRERAPRJ2612 (short old-format, correct), 7.5 acres, 3 towers, office
// 805-4,936 sq.ft., IGBC Gold, Ready to Move. Official distances used;
// reference km for metro/airport/Amity/DND not used (unverified/wrong).
const BOUQUET = "ats-bouquet-sector-132-noida-expressway";
const FOCUS = { noida: 0, "greater-noida": 1, ghaziabad: 2 };

function iconFor(text) {
  const t = String(text).toLowerCase();
  if (t.includes("pool")) return "pool";
  if (t.includes("gym") || t.includes("fitness")) return "gym";
  if (t.includes("club")) return "club";
  if (t.includes("tennis") || t.includes("sport") || t.includes("cricket") || t.includes("basketball")) return "tennis";
  if (t.includes("garden") || t.includes("green") || t.includes("park") || t.includes("landscape")) return "leaf";
  if (t.includes("metro")) return "metro";
  if (t.includes("expressway") || t.includes("highway") || t.includes("road") || t.includes("nh-")) return "road";
  if (t.includes("school") || t.includes("education") || t.includes("university")) return "grad";
  if (t.includes("hospital") || t.includes("health")) return "hospital";
  if (t.includes("mall") || t.includes("market") || t.includes("retail") || t.includes("shop")) return "shop";
  if (t.includes("airport")) return "plane";
  if (t.includes("cctv")) return "cctv";
  if (t.includes("security")) return "shield";
  if (t.includes("yoga") || t.includes("meditation")) return "yoga";
  if (t.includes("kid") || t.includes("children") || t.includes("play")) return "kids";
  if (t.includes("lift") || t.includes("elevator")) return "lift";
  if (t.includes("parking") || t.includes("car")) return "car";
  if (t.includes("power") || t.includes("backup")) return "bolt";
  if (t.includes("air-condition") || t.includes("hvac")) return "snow";
  if (t.includes("fire")) return "flame";
  if (t.includes("wi-fi") || t.includes("wifi")) return "wifi";
  if (t.includes("lobby") || t.includes("entrance")) return "building";
  if (t.includes("café") || t.includes("cafe") || t.includes("food") || t.includes("restaurant")) return "shop";
  if (t.includes("invest") || t.includes("growth") || t.includes("value")) return "chart";
  if (t.includes("location") || t.includes("connect")) return "pin";
  if (t.includes("design") || t.includes("architecture") || t.includes("deco")) return "layers";
  if (t.includes("trusted") || t.includes("developer") || t.includes("quality")) return "award";
  return "check";
}
function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
}
function splitName(name) {
  const m = name.match(/^(ATS(?: Homekraft)?)\s+(.*)$/);
  return m ? [m[1], m[2]] : [name, ""];
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = projectBySlug(slug);
  const [planTab, setPlanTab] = useState(0);
  const [lightbox, setLightbox] = useState("");
  useEffect(() => {
    if (p) {
      track("page_view", { view: "project", project: p.slug });
      track("view_project", { project: p.slug, city: p.city });
    }
    setPlanTab(0);
  }, [p]);
  if (!p) return <NotFound />;

  const isBouquet = p.slug === BOUQUET;
  const loc = projectLocLine(p);
  const [nameA, nameB] = splitName(p.name);
  const label = isBouquet ? "Ready to Move" : statusLabel(p);
  const shortConfig = (() => {
    const c = p.config || "";
    const m = c.match(/(\d+(?:\.\d+)?(?:\s*&\s*\d+)?\s*BHK[^,]*)/i);
    if (m) return m[1].trim().slice(0, 46);
    return c.length > 46 ? c.slice(0, 46) + "…" : c;
  })();
  const lead = (intent, button) => openLead({ project: p.slug, intent, button });
  const heroImg = isBouquet ? "/images/project-new/bouquet-hero.webp" : p.hero;
  const overviewImg = isBouquet ? "/images/project-new/bouquet-overview.webp" : (p.gallery[0] || p.hero);
  const highImg = isBouquet ? "/images/project-new/bouquet-highlights.webp" : (p.gallery[1] || p.hero);
  const priceImg = isBouquet ? "/images/project-new/bouquet-office.webp" : (p.gallery[2] || p.hero);
  const amenImg = isBouquet ? "/images/project-new/bouquet-lobby.webp" : (p.gallery[3] || "/images/home-new/am-club.webp");
  const whyImg = isBouquet ? "/images/project-new/bouquet-why.webp" : p.hero;
  const enqImg = isBouquet ? "/images/project-new/bouquet-enquire.webp" : (p.gallery[4] || p.hero);
  const locImg = isBouquet ? "/images/project-new/bouquet-location.webp" : (p.locationMap || p.hero);

  const heroFacts = isBouquet
    ? [["building", "Approx. 7.5 Acres", "Project Area"], ["layers", "3 Towers", "Commercial Towers"],
       ["plan", "Office Sizes 805 – 4,936 Sq. Ft.", "Configuration"], ["award", "IGBC Gold Certified", "Green Building"]]
    : [["pin", loc, "Location"], ["building", shortConfig || p.type, "Configuration"],
       ["key", label, "Status"], ["rupee", p.startingPrice ? "From " + p.startingPrice : "Price on Request", "Starting Price"]];
  const overviewFacts = isBouquet
    ? [["pin", "Prime Location", "Sector 132, Noida Expressway"], ["building", "Project Type", "Commercial (Office & Retail)"],
       ["layers", "Land Area", "Approx. 7.5 Acres"], ["building", "Total Towers", "3"],
       ["plan", "Office Sizes", "805 – 4,936 Sq. Ft."], ["leaf", "IGBC Gold", "Certified Building"]]
    : [["pin", "Prime Location", loc], ["building", "Project Type", p.type],
       ["home", "Configuration", p.config || "On Request"], ["key", "Status", label],
       ["shield", "RERA", p.rera || "Verify on RERA Portal"],
       ["rupee", "Price", p.startingPrice ? "From " + p.startingPrice : "On Request"]];

  const fallbackHighlights = [
    ["Prime Location", loc], [p.type + " Project", p.config || "Details on enquiry"],
    [label, "Current project status"], ["Trusted Developer", "By ATS Group"],
    ["Excellent Connectivity", p.cityName + " and wider NCR"], ["Price on Request", "Latest price list on enquiry"],
    ["Site Visit Assistance", "Book a guided visit with our desk"], ["End-to-End Support", "From shortlist to booking"],
  ];
  const highlights = (p.highlights.length
    ? p.highlights.slice(0, 8).map((h) => [h.length > 42 ? h.slice(0, 42) + "…" : h, h])
    : fallbackHighlights).slice(0, 8);
  while (highlights.length < 8) highlights.push(fallbackHighlights[highlights.length]);

  const commercialAmen = ["Grand Entrance Lobby", "High-Speed Elevators", "Ample Car Parking", "24×7 Security",
    "CCTV Surveillance", "Power Backup", "Centralized Air-Conditioning", "Fire Safety Systems", "Café & F&B Spaces", "Landscaped Open Areas"];
  const residentialAmen = ["Swimming Pool", "Clubhouse", "Gymnasium", "Kids' Play Area", "Landscaped Gardens",
    "24×7 Security", "Power Backup", "Indoor Games", "Yoga & Meditation", "Ample Car Parking"];
  const amenities = (p.amenities.length ? p.amenities : p.type === "Commercial" ? commercialAmen : residentialAmen).slice(0, 10);
  const specs = isBouquet
    ? [["layers", "Iconic Art Deco Architecture"], ["building", "Grade-A Infrastructure"], ["grid", "Premium Glass Facade"],
       ["snow", "Efficient HVAC Systems"], ["leaf", "IGBC Gold Certified Building"]]
    : [["building", "Quality Construction"], ["leaf", "Green & Open Spaces"], ["shield", "24×7 Security"],
       ["bolt", "Power Backup"], ["award", "Trusted ATS Brand"]];

  const priceRows = p.priceRows.length ? p.priceRows : [[p.config || p.type, "On Request", "On Request"]];
  const priceHead = p.priceHeader && p.priceHeader.length >= 3 ? p.priceHeader : ["Configuration", "Size (Sq. Ft.)", "Price"];
  const repPlan = p.type === "Commercial" ? "/images/project-new/plan-commercial.webp"
    : p.type === "Plots" ? "/images/project-new/plan-plots.webp" : "/images/project-new/plan-residential.webp";
  const planImgs = isBouquet ? ["/images/project-new/bouquet-floor.webp"] : p.plans.length ? p.plans : [repPlan];
  const planIsRep = !isBouquet && !p.plans.length;
  const masterImg = isBouquet ? "/images/project-new/bouquet-master.webp" : "/images/project-new/plan-master.webp";

  const gallery = isBouquet
    ? [1, 2, 3, 4, 5].map((n) => "/images/project-new/bouquet-gal-" + n + ".webp")
    : [...new Set([p.hero, ...p.gallery])].filter(Boolean).slice(0, 5);
  while (gallery.length < 5) gallery.push(["/images/home-new/am-pool.webp", "/images/home-new/am-club.webp",
    "/images/home-new/am-gym.webp", "/images/home-new/why.webp"][gallery.length % 4]);
  const galleryRep = !isBouquet && p.gallery.length < 4;

  const locRows = isBouquet
    ? [["pin", "Prime Location", "Sector 132, Noida Expressway"],
       ["road", "Excellent Connectivity", "Well-connected to Noida, Greater Noida & Delhi"],
       ["building", "Business Hub", "Surrounded by corporates, IT parks & premium offices"],
       ["chart", "High Growth Corridor", "Rapid infrastructure & commercial development"],
       ["metro", "Metro Access", "Noida Metro Aqua Line (Sector 137)"]]
    : (p.locationAdvantages.length
        ? p.locationAdvantages.slice(0, 5).map((l) => [iconFor(l), l, "Location advantage"])
        : [["pin", "Prime Location", loc],
           ["road", "Excellent Connectivity", "Connected to " + p.cityName + " & wider NCR"],
           ["chart", "Growth Corridor", "Developing social & commercial infrastructure"],
           ["users", "Established Neighbourhood", "Schools, hospitals & daily needs nearby"],
           ["key", "Site Visit", "See the exact location with our desk"]]);
  const distances = isBouquet
    ? [["road", "Noida Expressway", "≈ 0.5 km"], ["metro", "Sector 137 Metro Station", "≈ 3.5 km"],
       ["building", "Sector 18, Noida", "≈ 10 km"], ["road", "Mahamaya Flyover", "≈ 9.7 km"],
       ["road", "Dadri Road", "≈ 6 km"], ["pin", "Film City", "≈ 11 km"]]
    : p.locationAdvantages.map((l) => {
        const m = l.match(/(.+?)[-–—:]?\s*(\d+(?:\.\d+)?\s*(?:km|mins?|minutes?))/i);
        return m ? [iconFor(l), m[1].trim().replace(/[-–—:]$/, ""), "≈ " + m[2]] : null;
      }).filter(Boolean).slice(0, 6);

  const whyCards = isBouquet
    ? [["pin", "Prime Business Location", "In Sector 132, right on Noida Expressway"],
       ["building", "Reputed Developer", "By ATS Group, known for quality and timely delivery"],
       ["sofa", "Premium Office Spaces", "Well-planned, efficient and modern workspaces"],
       ["chart", "High Investment Potential", "Ideal for business use and long-term returns"],
       ["leaf", "IGBC Gold Certification", "A green, sustainable and energy-efficient building"],
       ["road", "Excellent Connectivity", "Close to metro, major business hubs and Delhi-NCR"]]
    : [["pin", "Prime Location", loc],
       ["building", "Reputed Developer", "By ATS Group, known for quality construction"],
       ["home", shortConfig || p.type, "Thoughtfully planned " + p.type.toLowerCase() + " spaces"],
       ["chart", "Long-Term Value", "A growing " + p.cityName + " micro-market"],
       ["leaf", "Green Living", "Landscaped, low-density community planning"],
       ["road", "Excellent Connectivity", "Well-connected to " + p.cityName + " & NCR"]];

  const faqs = [
    { q: "Where is " + p.name + " located?",
      a: p.name + " is located at " + loc + "." + (p.locationAdvantages[0] ? " " + p.locationAdvantages[0] + "." : "") },
    { q: "What configurations does " + p.name + " offer?",
      a: p.config ? p.name + " offers " + p.config + ". See the price section above for sizes, or enquire for the full configuration and availability sheet."
        : "Configuration details for " + p.name + " are shared on enquiry — call " + SITE.phoneDisplay + "." },
    { q: "What is the price of " + p.name + "?",
      a: p.startingPrice
        ? p.name + " prices start from " + p.startingPrice.replace(/\*$/, "") + " as published (indicative; final pricing is confirmed on enquiry). Call " + SITE.phoneDisplay + " for the current price list."
        : p.name + " is priced on request. Call " + SITE.phoneDisplay + " or send an enquiry for the current price list and payment plan." },
    { q: "Is " + p.name + " RERA registered?",
      a: p.rera
        ? "Yes — the RERA number published for " + p.name + " is " + p.rera + ". Please verify the current registration on the state RERA portal before booking."
        : "No RERA number has been published for " + p.name + " yet. Please verify registration status on the state RERA portal before booking." },
    { q: "How can I book a site visit for " + p.name + "?",
      a: "Fill the enquiry form on this page or call " + SITE.phoneDisplay + " — our channel-partner desk will arrange a guided site visit at your convenience." },
  ];

  const related = sortProjects(PROJECTS.filter((x) => x.slug !== p.slug))
    .sort((a, b) => {
      const fa = a.city === p.city ? -1 : (FOCUS[a.city] ?? 9);
      const fb = b.city === p.city ? -1 : (FOCUS[b.city] ?? 9);
      return fa - fb;
    }).slice(0, 3);
  const anchors = [
    ["overview", "Overview", "grid"], ["highlights", "Highlights", "star"],
    ["price", "Price & Payment", "database"], ["amenities", "Amenities", "tree"],
    ["floor-plan", "Floor Plan", "plan"], ["location", "Location", "pin"],
    ["gallery", "Gallery", "eye"], ["why-invest", "Why Invest", "chart"], ["faqs", "FAQs", "chat"],
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url + "/" },
        { "@type": "ListItem", position: 2, name: "Projects", item: SITE.url + "/projects" },
        { "@type": "ListItem", position: 3, name: "ATS Projects in " + p.cityName, item: SITE.url + "/projects-in-" + p.city },
        { "@type": "ListItem", position: 4, name: p.name, item: SITE.url + "/projects/" + p.slug },
      ]},
      { "@type": "Product", name: p.name, description: p.metaDesc,
        image: gallery.map((g) => SITE.url + g),
        brand: { "@type": "Organization", name: "ATS Group" }, category: p.type,
        ...(p.rera ? { identifier: p.rera } : {}) },
      { "@type": "FAQPage", mainEntity: faqs.map((f) => ({
        "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  const title = p.metaTitle || p.name + " — " + loc + " | ATS Projects";
  const overviewParas = String(p.overview || "").split(/(?<=[.!?])\s+/).reduce((acc, s) => {
    if (!acc.length || acc[acc.length - 1].length > 620) acc.push(s);
    else acc[acc.length - 1] += " " + s;
    return acc;
  }, []).slice(0, 2);
  const interestOptions = p.type === "Commercial"
    ? ["Office Space", "Retail Shop", "Investment", "Site Visit"]
    : p.type === "Plots" ? ["Residential Plot", "Investment", "Site Visit"]
    : ["2 BHK", "3 BHK", "4 BHK", "Luxury Residence", "Site Visit"];
  const email = isBouquet ? "info@atsbouquet.in" : "info@atsproject.in";
  const detailBtn = (intent, button, cls, children) => (
    <button type="button" className={cls} onClick={() => lead(intent, button)}>{children}</button>
  );

  return (
    <div className="ap">
      <Seo title={title} description={p.metaDesc} path={"projects/" + p.slug} image={heroImg} jsonLd={jsonLd} />

      <section className="ap-hero">
        <img className="ap-hero-bg" src={heroImg} alt={p.name + " — " + loc} fetchPriority="high" />
        <div className="ap-wrap ap-hero-in">
          <div>
            <span className="ap-hero-rule" aria-hidden="true" />
            <h1>{nameA}{nameB ? <> <em>{nameB}</em></> : null}</h1>
            <p className="ap-hero-loc"><Icon name="pin" size={24} /> {loc}</p>
            <span className="ap-pill">{isBouquet ? "Commercial Office & Retail Spaces" : (shortConfig || p.type + " Project")}</span>
            <div className="ap-hero-facts">
              {heroFacts.map(([icon, bold, small], i) => (
                <button type="button" key={i} onClick={() => lead("Project Details", "Get Project Details")}>
                  <Icon name={icon} size={34} /><b>{bold}</b><small>{small}</small>
                </button>
              ))}
            </div>
            <p className="ap-rera">
              {p.rera ? "RERA No.: " + p.rera : "RERA: Verify on RERA Portal"}
              <small>{p.rera ? "Verify current registration on the state RERA portal before booking." : "No RERA number published yet — verify before booking."}</small>
            </p>
            <div className="ap-hero-cta">
              {detailBtn("Brochure", "Send Me Brochure", "ap-btn red",
                <>Download Brochure <Icon name="download" size={20} /></>)}
              <a className="ap-btn outline" target="_blank" rel="noopener"
                href={waLink("Hi, I'm interested in " + p.name + " (" + loc + "). Please share details.")}
                onClick={() => track("whatsapp_click", { project: p.slug })}>WhatsApp Us</a>
            </div>
          </div>
          <EnquireCard project={p} interestOptions={interestOptions} intent="Project enquiry" />
        </div>
      </section>

      <div className="ap-wrap ap-anchor-wrap">
        <nav className="ap-anchors" aria-label="On this page">
          <div className="ap-anchors-in">
            {anchors.map(([id, labelText, icon], i) => (
              <button type="button" key={id} className={i === 0 ? "on" : ""} onClick={() => scrollToId(id)}>
                <Icon name={icon} size={24} /> {labelText}
              </button>
            ))}
          </div>
        </nav>
      </div>

      <section id="overview" className="ap-sec">
        <div className="ap-wrap">
          <SectionHead eyebrow="Project Overview" title={<>About {nameA} <em>{nameB}</em></>} />
          <div className="ap-split">
            <div>
              {overviewParas.map((t, i) => <p className="ap-text" key={i} style={{ marginBottom: 16 }}>{t}</p>)}
              <div className="ap-factgrid">
                {overviewFacts.map(([icon, bold, small], i) => (
                  <button type="button" key={i} onClick={() => lead("Project Details", "Get Project Details")}>
                    <Icon name={icon} size={32} /><span><b>{bold}</b><small>{small}</small></span>
                  </button>
                ))}
              </div>
              <button type="button" className="ap-btn red" onClick={() => scrollToId("enquire")}>
                Know More About the Project <span aria-hidden="true">→</span>
              </button>
            </div>
            <figure className="ap-photo" style={{ margin: 0 }}>
              <img src={overviewImg} alt={p.name + " — " + loc} loading="lazy" decoding="async" />
            </figure>
          </div>
        </div>
      </section>

      <section id="highlights" className="ap-sec tint">
        <div className="ap-wrap">
          <SectionHead eyebrow="Project Highlights" title={<>Why Choose {nameA} <em>{nameB}?</em></>}
            sub={isBouquet
              ? "A landmark commercial address on the Noida Expressway, designed for modern businesses, retail brands and long-term investment."
              : "A premium " + p.type.toLowerCase() + " address in " + loc + ", designed for modern living and long-term value."} />
          <div className="ap-high">
            <div className="ap-high-photo">
              <img src={highImg} alt={p.name + " highlights"} loading="lazy" decoding="async" />
            </div>
            <div className="ap-high-grid">
              {highlights.map(([bold, small], i) => (
                <button type="button" className="ap-high-card" key={i}
                  onClick={() => lead("Project Details", "Get Project Details")}>
                  <span className="ic"><Icon name={iconFor(bold + " " + small)} size={36} /></span>
                  <b>{bold}</b><small>{small}</small>
                </button>
              ))}
            </div>
          </div>
          <div className="ap-center">
            {detailBtn("Project Details", "Get Project Details", "ap-btn red",
              <>Get Project Details <span aria-hidden="true">→</span></>)}
          </div>
        </div>
      </section>

      <section id="price" className="ap-sec">
        <div className="ap-wrap">
          <SectionHead eyebrow="Price & Payment Plan"
            title={<>{p.type === "Commercial" ? "Office Spaces" : p.type === "Plots" ? "Plots" : "Residences"} at {nameA} <em>{nameB}</em></>}
            sub="Choose from a range of premium options designed to suit you. Prices are confirmed on enquiry." />
          <div className="ap-price">
            <div>
              <div style={{ overflowX: "auto" }}>
                <table className="ap-table">
                  <thead><tr>{priceHead.slice(0, 3).map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
                  <tbody>
                    {priceRows.map((row, i) => (
                      <tr key={i}>
                        <td>{row[0]}</td><td>{row[1] || "On Request"}</td>
                        <td>
                          <button type="button" className="ap-onreq"
                            onClick={() => lead("Price List", "Send Me Price List")}>
                            {row[2] && row[2] !== "On Request" ? row[2] : "On Request"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 26 }}>
                {detailBtn("Price List", "Send Me Price List", "ap-btn red",
                  <>Download Price List <Icon name="download" size={20} /></>)}
                {detailBtn("Payment Plan", "Send Payment Plan", "ap-btn outline",
                  <>Get Payment Plan <Icon name="calendar" size={20} /></>)}
              </div>
            </div>
            <figure className="ap-photo" style={{ margin: 0 }}>
              <img src={priceImg} alt={p.name + " interiors"} loading="lazy" decoding="async" style={{ height: 460 }} />
            </figure>
          </div>
          <div className="ap-strip">
            {[["database", "Flexible Payment Plan", "Investor & end-user friendly"],
              ["rupee", "Attractive Investment Option", "High-growth " + p.cityName + " location"],
              ["chart", "Suitable for " + (p.type === "Commercial" ? "Businesses" : "Families"), "Ideal for end-use & investment"],
              ["doc", "Price on Request", "Get latest pricing, offers and availability"]].map(([icon, bold, small]) => (
              <button type="button" key={bold} onClick={() => lead("Price List", "Send Me Price List")}>
                <Icon name={icon} size={36} /><span><b>{bold}</b><small>{small}</small></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="amenities" className="ap-sec tint">
        <div className="ap-wrap">
          <SectionHead eyebrow="Amenities & Specifications"
            title={<>World-Class Facilities at {nameA} <em>{nameB}</em></>}
            sub="Thoughtfully planned amenities and modern specifications for a comfortable, secure and premium environment." />
          <div className="ap-amen">
            <div>
              <span className="ap-tag">Key Amenities</span>
              <div className="ap-amen-grid">
                {amenities.map((a) => (
                  <button type="button" className="ap-amen-card" key={a}
                    onClick={() => lead("Amenities", "Send Amenity Details")}>
                    <Icon name={iconFor(a)} size={34} /><b>{a}</b>
                  </button>
                ))}
              </div>
              {!p.amenities.length && !isBouquet ? (
                <p className="ap-text" style={{ marginTop: 16 }}>
                  Indicative facilities — please confirm the exact amenity list for {p.name} on enquiry.
                </p>
              ) : null}
            </div>
            <figure className="ap-photo" style={{ margin: 0 }}>
              <img src={amenImg} alt={p.name + " amenities"} loading="lazy" decoding="async" style={{ height: 480 }} />
              {!p.gallery[3] && !isBouquet ? <figcaption>Representative photograph.</figcaption> : null}
            </figure>
          </div>
          <div className="ap-specs">
            <div><h3>Building<br />Specifications</h3></div>
            {specs.map(([icon, bold]) => (
              <div key={bold}><Icon name={icon} size={34} /><b>{bold}</b></div>
            ))}
          </div>
        </div>
      </section>

      <section id="floor-plan" className="ap-sec">
        <div className="ap-wrap">
          <SectionHead eyebrow="Floor Plan & Master Plan"
            title={<>Plan Your Space at {nameA} <em>{nameB}</em></>}
            sub="Well-designed layouts and a thoughtfully planned master layout for efficient space utilisation." />
          <div className="ap-plans">
            <div className="ap-plan-card">
              <span className="ap-tag">{p.type === "Commercial" ? "Office Floor Plans" : "Floor Plans"}</span>
              <div className="ap-tabs" role="tablist" aria-label="Floor plans">
                {planImgs.map((_, i) => (
                  <button type="button" role="tab" aria-selected={String(planTab === i)} key={i}
                    className={planTab === i ? "on" : ""} onClick={() => setPlanTab(i)}>
                    {planImgs.length === 1 ? "Typical Layout" : "Plan " + (i + 1)}
                  </button>
                ))}
              </div>
              <button type="button" className="ap-plan-img"
                onClick={() => lead("Floor Plans", "Send Me Floor Plans")}
                aria-label={"Get actual floor plans of " + p.name}>
                <img src={planImgs[planTab]} alt={p.name + " floor plan"} loading="lazy" decoding="async" />
              </button>
              <div className="ap-plan-cap">
                <b>{planIsRep ? "Representative Layout" : "Indicative Layout"}</b>
                <span>{planIsRep
                  ? "Representative layout shown clear — actual " + p.name + " plans shared on enquiry."
                  : "Flexible layouts for different requirements. Click for actual plans."}</span>
              </div>
            </div>
            <div className="ap-plan-card">
              <span className="ap-tag">Master Plan</span>
              <button type="button" className="ap-plan-img" style={{ marginTop: 54 }}
                onClick={() => lead("Master Plan", "Send Master Plan")}
                aria-label={"Get master plan of " + p.name}>
                <img src={masterImg} alt={p.name + " master plan"} loading="lazy" decoding="async" />
              </button>
              <div className="ap-plan-cap">
                <b>Project Master Plan</b>
                <span>{isBouquet ? "Planned for a premium commercial experience." : "Representative master layout — actual plan shared on enquiry."}</span>
              </div>
            </div>
          </div>
          <div className="ap-center">
            {detailBtn("Floor Plans", "Send Me Floor Plans", "ap-btn red",
              <><Icon name="download" size={20} /> Download Floor Plan</>)}
            {detailBtn("Master Plan", "Send Master Plan", "ap-btn outline",
              <><Icon name="doc" size={20} /> Download Master Plan</>)}
            {detailBtn("Brochure", "Send Me Brochure", "ap-btn red", <>Download Brochure</>)}
            {detailBtn("Site Visit", "Book Site Visit", "ap-btn outline",
              <><Icon name="calendar" size={20} /> Schedule a Site Visit</>)}
          </div>
        </div>
      </section>

      <section id="location" className="ap-sec tint">
        <div className="ap-wrap">
          <SectionHead eyebrow="Location & Connectivity"
            title={<>A Strategically Located <em>{p.type} Address</em></>}
            sub={"Located in " + loc + ", " + p.name + " offers excellent connectivity to key hubs, residential sectors and Delhi-NCR."} />
          <div className="ap-loc">
            <div className="ap-loc-list">
              <span className="ap-tag"><Icon name="pin" size={20} /> Location Advantages</span>
              {locRows.map(([icon, bold, small], i) => (
                <button type="button" className="ap-loc-row" key={i}
                  onClick={() => lead("Location", "Send Location Details")}>
                  <Icon name={icon} size={32} /><span><b>{bold}</b><small>{small}</small></span>
                </button>
              ))}
            </div>
            <img className="ap-loc-img" src={locImg} alt={p.name + " location — " + loc} loading="lazy" decoding="async" />
          </div>
          {distances.length ? (
            <div className="ap-dist">
              <div>Key<br />Distances</div>
              {distances.map(([icon, bold, dist], i) => (
                <button type="button" key={i} onClick={() => lead("Location", "Send Location Details")}>
                  <Icon name={icon} size={30} /><b>{bold}</b><small>{dist}</small>
                </button>
              ))}
            </div>
          ) : null}
          <div className="ap-center">
            <a className="ap-btn red" target="_blank" rel="noopener"
              href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(p.name + " " + loc)}>
              <Icon name="pin" size={20} /> View Location on Map <span aria-hidden="true">→</span>
            </a>
            {detailBtn("Location", "Send Location Details", "ap-btn outline",
              <>Get Directions <span aria-hidden="true">→</span></>)}
          </div>
        </div>
      </section>

      <section id="gallery" className="ap-sec">
        <div className="ap-wrap">
          <SectionHead eyebrow="Project Gallery" title={<>Explore {nameA} <em>{nameB}</em></>}
            sub={"A glimpse of the architecture and environment at " + p.name + ", " + loc + "."} />
          <div className="ap-gal">
            {gallery.map((src, i) => (
              <button type="button" key={src + i} onClick={() => setLightbox(src)}
                aria-label={"View " + p.name + " gallery image " + (i + 1)}>
                <img src={src} alt={p.name + " gallery " + (i + 1)} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
          {galleryRep ? <p className="ap-text" style={{ textAlign: "center", marginTop: 16 }}>Some images are representative photographs.</p> : null}
          <div className="ap-center">
            <button type="button" className="ap-btn red" onClick={() => setLightbox(gallery[0])}>
              <Icon name="eye" size={20} /> View Full Gallery <span aria-hidden="true">→</span>
            </button>
            {detailBtn("Brochure", "Send Me Brochure", "ap-btn outline",
              <><Icon name="download" size={20} /> Download Brochure</>)}
          </div>
        </div>
      </section>

      <section id="why-invest" className="ap-sec tint">
        <div className="ap-wrap">
          <SectionHead eyebrow="Why Choose" title={<>{nameA} <em>{nameB}?</em></>}
            sub={"A premium " + p.type.toLowerCase() + " destination in " + loc + ", designed for those who value location, infrastructure and growth."} />
          <div className="ap-split">
            <figure className="ap-photo left" style={{ margin: 0 }}>
              <img src={whyImg} alt={p.name} loading="lazy" decoding="async" />
            </figure>
            <div className="ap-why-grid">
              {whyCards.map(([icon, bold, small]) => (
                <button type="button" className="ap-why-card" key={bold}
                  onClick={() => lead("Project Details", "Get Project Details")}>
                  <span className="ic"><Icon name={icon} size={32} /></span>
                  <span><b>{bold}</b><small>{small}</small></span>
                </button>
              ))}
            </div>
          </div>
          <div className="ap-strip">
            {heroFacts.map(([icon, bold, small], i) => (
              <button type="button" key={i} onClick={() => lead("Project Details", "Get Project Details")}>
                <Icon name={icon} size={36} /><span><b>{bold}</b><small>{small}</small></span>
              </button>
            ))}
          </div>
          <div className="ap-center">
            {detailBtn("Site Visit", "Book Site Visit", "ap-btn red",
              <><Icon name="calendar" size={20} /> Schedule a Site Visit <span aria-hidden="true">→</span></>)}
            {detailBtn("Callback", "Request Callback", "ap-btn outline",
              <><Icon name="phone" size={20} /> Request a Call Back</>)}
          </div>
        </div>
      </section>

      <section id="faqs" className="ap-sec">
        <div className="ap-wrap">
          <SectionHead eyebrow="Frequently Asked Questions"
            title={<>Have Questions? <em>We're Here to Help</em></>}
            sub={"Quick answers about " + p.name + " — location, configuration, price and RERA."} />
          <div className="ap-faq">
            {faqs.map((f, i) => (
              <details key={i} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="ap-sec tint" aria-labelledby="rel-h">
        <div className="ap-wrap">
          <SectionHead eyebrow="More ATS Projects"
            title={<>Explore More in <em>Noida, Greater Noida & Ghaziabad</em></>}
            sub="New Launch projects first, then Ongoing, Under Construction and Delivered." />
          <div className="ap-grid">
            {related.map((r) => <ProjectCard key={r.slug} p={r} />)}
          </div>
          <div className="ap-center">
            <Link className="ap-btn outline-red" to="/projects">View All ATS Projects <span aria-hidden="true">→</span></Link>
            <Link className="ap-btn outline" to={"/projects-in-" + p.city}>ATS in {p.cityName}</Link>
          </div>
        </div>
      </section>

      <section id="enquire" className="ap-sec">
        <div className="ap-wrap">
          <SectionHead eyebrow="Get In Touch" title={<>Enquire About {nameA} <em>{nameB}</em></>}
            sub="Have questions or need more information? Get in touch for the latest updates, price details and site visit." />
          <div className="ap-enq">
            <div className="ap-enq-side">
              {[["headset", "Get Project Details", "Project Details"],
                ["rupee", "Latest Price & Payment Plan", "Price List"],
                ["calendar", "Site Visit Assistance", "Site Visit"],
                ["pin", "Location & Connectivity Info", "Location"]].map(([icon, text, intent]) => (
                <button type="button" key={text} onClick={() => lead(intent, "Request Callback")}>
                  <Icon name={icon} size={36} /> {text}
                </button>
              ))}
            </div>
            <EnquireCard project={p} interestOptions={interestOptions} intent="Project enquiry"
              heading={<>Enquire <em>Now</em></>} />
            <div className="ap-enq-photo">
              <img src={enqImg} alt={p.name + " — " + loc} loading="lazy" decoding="async" />
            </div>
          </div>
          <ContactStrip email={email} location={loc} />
          <p className="ap-text" style={{ textAlign: "center", marginTop: 26 }}>
            Disclaimer: This page is by an  of ATS Group, not the official ATS
            website. Prices, availability and images are for reference — verify RERA and details on official
            sources before booking.
          </p>
        </div>
      </section>

      {lightbox ? (
        <div className="ap-lightbox" role="dialog" aria-modal="true" aria-label={p.name + " gallery image"}
          onClick={() => setLightbox("")}>
          <button type="button" aria-label="Close gallery" onClick={() => setLightbox("")}>×</button>
          <img src={lightbox} alt={p.name + " gallery"} onClick={(e) => e.stopPropagation()} />
        </div>
      ) : null}
    </div>
  );
}

export { PROJECTS };
