import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import Seo, { PAGE_SEO } from "../components/Seo.jsx";
import { openLead } from "../components/Header.jsx";
import { CITIES, SITE } from "../config.js";
import { BLOGS } from "../data/blogs/index.js";
import { PROJECTS, projectBySlug, sortProjects } from "../data/projects/index.js";
import { submitLead, validName, validPhone } from "../lib/lead.js";
import { track } from "../lib/tracking.js";
import { useToast } from "../components/Toast.jsx";

const IMG = "/images/home-new/";

function Head({ eyebrow, children, sub }) {
  return (
    <div className="ah-sec-head">
      <p className="ah-eyebrow"><i />{eyebrow}<i /></p>
      <h2>{children}</h2>
      {sub && <p className="ah-sec-sub">{sub}</p>}
    </div>
  );
}

// Featured / new-launch card data — sectors & configurations verified
// against project data + official sources (see preview report).
const FEATURED = [
  { slug: "ats-destinaire-phase-2-sector-1", badge: "Upcoming", loc: "Sector 1, Greater Noida West", cfg: "3 & 4 BHK Luxury Apartments" },
  { slug: "ats-homekraft-nobility-sector-4", badge: "New Launch", loc: "Sector 4, Greater Noida West", cfg: "3 BHK + Study Residences", img: "/images/projects/ats-homekraft-nobility-sector-4/gallery-1.webp" },
  { slug: "ats-knightsbridge-sector-124", badge: "", loc: "Sector 124, Noida", cfg: "4 & 6 BHK Luxury Apartments" },
  { slug: "ats-rhapsody-sector-1", badge: "", loc: "Sector 1, Greater Noida West", cfg: "3 & 4 BHK Apartments" },
];

const NEW_LAUNCH = [
  { slug: "ats-destinaire-phase-2-sector-1", badge: "Upcoming", loc: "Sector 1, Greater Noida West", cfg: "3 & 4 BHK Apartments", feats: [["leaf", "Premium Amenities"], ["tree", "Green Surroundings"]] },
  { slug: "ats-homekraft-nobility-sector-4", badge: "New Launch", loc: "Sector 4, Greater Noida West", cfg: "3 BHK + Study Residences", img: "/images/projects/ats-homekraft-nobility-sector-4/gallery-1.webp", feats: [["gym", "Fitness Facilities"], ["leaf", "Landscaped Greens"]] },
  { slug: "ats-codename-hotcake-150-sector-150", badge: "New Launch", loc: "Sector 150, Noida", cfg: "3 & 4 BHK Golf Residences", feats: [["pool", "Swimming Pool"], ["club", "Modern Clubhouse"]] },
];

const READY = [
  { slug: "ats-kingston-heath-sector-150", loc: "Sector 150, Noida", badge: "Ready-to-Move" },
  { slug: "ats-le-grandiose-sector-150-noida-expressway", loc: "Sector 150, Noida", badge: "Ready-to-Move" },
  { slug: "ats-picturesque-reprieves-sector-152", loc: "Sector 152, Noida", badge: "Phase 1 Ready" },
  { slug: "ats-dolce-phase-2-zeta-1", loc: "Zeta 1, Greater Noida", badge: "Ready-to-Move" },
];

const LOCATIONS = [
  { name: "Noida", img: "loc-noida", to: "/projects-in-noida", text: "Premium ATS projects with excellent connectivity and urban amenities." },
  { name: "Greater Noida", img: "loc-gn", to: "/projects-in-greater-noida", text: "Well-planned residential communities with spacious homes and green surroundings." },
  { name: "Greater Noida West", img: "loc-gnw", to: "/projects?city=greater-noida&q=Sector", text: "A fast-growing location with modern homes and strong infrastructure." },
  { name: "Yamuna Expressway", img: "loc-yamuna", to: "/projects?q=Yamuna+Expressway", text: "Strategic location with upcoming developments and excellent growth potential." },
  { name: "Ghaziabad", img: "loc-gzb", to: "/projects-in-ghaziabad", text: "Well-connected projects offering a balanced lifestyle and great value." },
];

const CONFIGS = [
  { t: ["2 BHK", "Flats"], img: "cfg-2", icon: "plan", to: "/projects?bhk=2", btn: "Explore 2 BHK", text: "Compact, functional and well-designed homes for modern living." },
  { t: ["3 BHK", "Flats"], img: "cfg-3", icon: "sofa", to: "/projects?bhk=3", btn: "Explore 3 BHK", text: "Spacious homes with a perfect balance of comfort and style." },
  { t: ["4 BHK", "Flats"], img: "cfg-4", icon: "bed", to: "/projects?bhk=4", btn: "Explore 4 BHK", text: "Expansive residences designed for larger families and premium living." },
  { t: ["Luxury", "Apartments"], img: "cfg-lux", icon: "diamond", to: "/projects?type=Residential&q=Luxury", btn: "Explore Luxury Homes", text: "Exclusive homes with premium amenities, elegant design and a refined lifestyle." },
];

const FAQS = [
  {
    q: "Which are the best locations to buy a flat in Noida and Greater Noida?",
    a: "Popular locations include Sector 150 Noida, Sector 1 Greater Noida West, Sigma III (Greater Noida), Sector 12 Greater Noida West and Yamuna Expressway, known for good connectivity, infrastructure and future growth potential.",
  },
  {
    q: "What types of residential configurations are available?",
    a: "ATS projects offer 2 BHK, 3 BHK and 4 BHK apartments, luxury residences, commercial spaces and residential plots across Noida, Greater Noida and NCR. Use the configuration cards above to see matching projects.",
  },
  {
    q: "Are there ready-to-move-in flats available in Noida and Greater Noida?",
    a: "Yes — projects such as ATS Kingston Heath and ATS Le Grandiose in Sector 150, Noida and ATS Dolce in Zeta 1, Greater Noida are ready or nearing possession. Availability changes, so enquire for current options and site visits.",
  },
  {
    q: "Is it a good time to invest in property in this region?",
    a: "Noida and Greater Noida continue to see infrastructure growth — expressways, metro expansion and new employment hubs. The right time depends on your budget and horizon; verify RERA details and compare ready vs under-construction options before deciding.",
  },
  {
    q: "Can I get assistance with site visits and project details?",
    a: "Yes. As an , our team can share price lists, floor plans and RERA details, and schedule site visits across ATS projects. Call " + SITE.phoneDisplay + " or submit the enquiry form.",
  },
];

function ProjectCard({ item, big = false }) {
  const p = projectBySlug(item.slug);
  if (!p) return null;
  return (
    <article className={"ah-card" + (big ? " ah-card-big" : "")}>
      <Link className="ah-card-img" to={"/projects/" + p.slug} aria-label={p.name}>
        <img src={item.img || p.hero} alt={p.name + ", " + item.loc} loading="lazy" decoding="async" />
        {item.badge && <span className={"ah-badge" + (item.badge === "Upcoming" ? " green" : "")}>{item.badge}</span>}
      </Link>
      <div className="ah-card-body">
        <h3><Link to={"/projects/" + p.slug}>{p.name}</Link></h3>
        <p className="ah-card-loc"><Icon name="pin" size={16} /> {item.loc}</p>
        {big ? (
          <div className="ah-card-feats">
            <span><Icon name="building" size={22} />{item.cfg}</span>
            {item.feats.map(([ic, t]) => (
              <span key={t}><Icon name={ic} size={22} />{t}</span>
            ))}
          </div>
        ) : (
          <button type="button" className="ah-card-cfg" title="Price on Request — click for price list" onClick={() => openLead({ project: p.slug, intent: "Price List", button: "Send Me Price List" })}>{item.cfg}</button>
        )}
        <div className="ah-card-actions">
          <Link className="ah-btn green" to={"/projects/" + p.slug}>
            {big ? "Know More" : "View Details"} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const toast = useToast();
  const [lookFor, setLookFor] = useState("Residential");
  const [bhk, setBhk] = useState("2");
  const [loc, setLoc] = useState("");
  const [faq, setFaq] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  useEffect(() => { track("page_view", { view: "home" }); }, []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateAgent",
        "@id": SITE.url + "/#business",
        name: SITE.name,
        description:
          " for ATS Group (ATS Greens & ATS Homekraft) projects across Noida, Greater Noida and Ghaziabad.",
        url: SITE.url + "/",
        logo: SITE.url + SITE.logo,
        telephone: "+91-8799756026",
        image: SITE.url + SITE.ogImage,
        areaServed: CITIES.map((c) => c.name),
        address: { "@type": "PostalAddress", addressLocality: "Noida", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
      },
      { "@type": "WebSite", name: SITE.name, url: SITE.url + "/", publisher: { "@id": SITE.url + "/#business" } },
      {
        "@type": "ItemList",
        name: "ATS Group Projects",
        itemListElement: sortProjects(PROJECTS).map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.name + " — " + (p.location || p.cityName),
          url: SITE.url + "/projects/" + p.slug,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  const search = (e) => {
    e.preventDefault();
    const q = new URLSearchParams();
    if (lookFor) q.set("type", lookFor);
    if (lookFor === "Residential" && bhk) q.set("bhk", bhk);
    if (loc) q.set("city", loc);
    navigate("/projects?" + q.toString());
  };

  const submitEnquiry = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!validName(form.name)) errs.name = "Please enter your name.";
    if (!validPhone(form.phone)) errs.phone = "Enter a valid 10-digit mobile number.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      errs.email = "Enter a valid email address.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast("Please fix the highlighted fields and try again.", "err");
      return;
    }
    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      project: "General enquiry",
      message:
        (form.message.trim() || "Homepage enquiry.") +
        (form.email.trim() ? " Email: " + form.email.trim() : "") +
        " Consent: Yes — call/SMS/email/WhatsApp.",
      _subject: "New ATS enquiry — Homepage",
      _template: "table",
    };
    setSending(true);
    const sent = await submitLead(payload, "general", toast);
    setSending(false);
    if (sent) { setForm({ name: "", phone: "", email: "", message: "" }); setErrors({}); }
  };

  const blogs = [...BLOGS].sort((a, b) => b.datePublished.localeCompare(a.datePublished));

  return (
    <div className="ah-home">
      <Seo title={PAGE_SEO.home.t} description={PAGE_SEO.home.d} path="" jsonLd={jsonLd} />

      {/* ---------- Hero ---------- */}
      <section className="ah-hero">
        <img className="ah-hero-bg" src={IMG + "hero.webp"} alt="" fetchPriority="high" />
        <div className="ah-wrap ah-hero-in">
          <p className="ah-eyebrow left">Explore <i /></p>
          <h1>Premium <em>ATS</em> Projects<br />in Noida &amp; Greater Noida</h1>
          <p className="ah-hero-sub">
            Thoughtfully designed homes with world-class amenities, excellent connectivity and a
            green, sustainable lifestyle.
          </p>
          <div className="ah-hero-feats">
            {[["building", "Residential Apartments"], ["leaf", "Green Living"], ["pin", "Prime Locations"], ["award", "Trusted Developer"]].map(([ic, t]) => (
              <button type="button" key={t} onClick={() => navigate("/projects?type=Residential")}>
                <Icon name={ic} size={34} /><span>{t}</span>
              </button>
            ))}
          </div>
        </div>
        <form className="ah-search" onSubmit={search} role="search" aria-label="Search ATS projects">
          <label>
            I&apos;m Looking For
            <select value={lookFor} onChange={(e) => setLookFor(e.target.value)}>
              <option>Residential</option>
              <option>Commercial</option>
              <option>Plots</option>
            </select>
          </label>
          <label>
            Configuration
            <select value={bhk} onChange={(e) => setBhk(e.target.value)} disabled={lookFor !== "Residential"}>
              <option value="2">2 BHK</option>
              <option value="3">3 BHK</option>
              <option value="4">4 BHK</option>
              <option value="">Any</option>
            </select>
          </label>
          <label>
            Location
            <select value={loc} onChange={(e) => setLoc(e.target.value)}>
              <option value="">All Locations</option>
              {CITIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </label>
          <button className="ah-btn red ah-search-btn" type="submit">
            <Icon name="search" size={20} /> Search Properties
          </button>
        </form>
      </section>

      {/* ---------- About ---------- */}
      <section className="ah-sec">
        <div className="ah-wrap">
          <div className="ah-about">
            <div>
              <p className="ah-eyebrow left red">About ATS</p>
              <h2 className="ah-h2">A Legacy of<br />Trust, Quality &amp;<br /><em>Thoughtful Living</em></h2>
              <span className="ah-rule" />
              <p className="ah-text">
                ATS Group is a leading real estate developer known for creating landmark residential,
                commercial and plotted developments in Noida, Greater Noida, Ghaziabad and Yamuna
                Expressway. With a strong focus on design, quality construction and sustainable
                living, ATS delivers communities that offer a premium lifestyle and long-term value
                for homebuyers.
              </p>
              <Link className="ah-btn red" to="/projects">Explore ATS Projects <span aria-hidden="true">→</span></Link>
            </div>
            <div className="ah-about-img">
              <img src={IMG + "about.webp"} alt="ATS residential towers with landscaped greens" loading="lazy" decoding="async" />
            </div>
          </div>
          <div className="ah-strip">
            {[["building", "25+ Years", "of Experience", "/about"], ["award", "Quality", "Construction", "/about"], ["leaf", "Sustainable", "Developments", "/about"], ["users", "Trusted by", "Thousands of Families", "/projects"]].map(([ic, a, b, to]) => (
              <Link key={a} to={to}><Icon name={ic} size={36} /><span><b>{a}</b><small>{b}</small></span></Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Featured ---------- */}
      <section className="ah-sec tint">
        <div className="ah-wrap">
          <Head eyebrow="Featured" sub="Explore a curated selection of ATS residential projects in Noida, Greater Noida and adjoining locations, designed for a refined and modern lifestyle.">
            Premium ATS <em>Projects</em>
          </Head>
          <div className="ah-grid4">
            {FEATURED.map((item) => <ProjectCard key={item.slug} item={item} />)}
          </div>
          <div className="ah-center">
            <Link className="ah-btn outline-red" to="/projects">View All ATS Projects <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {/* ---------- Why choose ---------- */}
      <section className="ah-sec ah-why-sec">
        <div className="ah-why">
          <div className="ah-why-img">
            <img src={IMG + "why.webp"} alt="ATS community pool and clubhouse" loading="lazy" decoding="async" />
          </div>
          <div className="ah-why-body">
            <p className="ah-eyebrow left red">Why Choose ATS <i /></p>
            <h2 className="ah-h2">More Than Homes,<br /><em>A Better Way of Living</em></h2>
            <p className="ah-text">
              ATS projects are known for superior design, quality construction and thoughtful
              communities that offer comfort, convenience and long-term value.
            </p>
            <div className="ah-why-grid">
              {[["building", "Trusted Developer"], ["award", "High-Quality Construction"], ["leaf", "Green & Sustainable Living"], ["pin", "Prime Locations"], ["users", "Thoughtful Amenities"], ["chart", "Strong Investment Value"]].map(([ic, t]) => (
                <button type="button" key={t} onClick={() => navigate("/about")}>
                  <Icon name={ic} size={34} /><span>{t}</span>
                </button>
              ))}
            </div>
            <Link className="ah-btn red" to="/about">Know More About ATS <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {/* ---------- Locations ---------- */}
      <section className="ah-sec">
        <div className="ah-wrap">
          <Head eyebrow="Explore by Location" sub="Discover ATS residential and commercial projects in the most sought-after locations, offering excellent connectivity, modern infrastructure and a well-developed social ecosystem.">
            ATS Projects Across <em>Prime Locations</em>
          </Head>
          <div className="ah-grid5">
            {LOCATIONS.map((l) => (
              <article className="ah-loc-card" key={l.name}>
                <Link to={l.to} aria-label={"ATS projects in " + l.name}>
                  <img src={IMG + l.img + ".webp"} alt={"ATS projects in " + l.name} loading="lazy" decoding="async" />
                </Link>
                <div>
                  <h3><Icon name="pin" size={20} /> {l.name}</h3>
                  <p>{l.text}</p>
                  <Link className="ah-btn outline-red small" to={l.to}>Explore Projects <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Configuration ---------- */}
      <section className="ah-sec tint ah-cfg-sec">
        <img className="ah-cfg-side" src={IMG + "cfg-side.webp"} alt="" loading="lazy" decoding="async" aria-hidden="true" />
        <div className="ah-wrap">
          <Head eyebrow="Explore by Configuration" sub="Choose from a wide range of 2 BHK, 3 BHK and 4 BHK apartments and luxury residences across ATS projects in Noida, Greater Noida and nearby locations.">
            Find Your Ideal ATS <em>Home</em>
          </Head>
          <div className="ah-grid4">
            {CONFIGS.map((c) => (
              <article className="ah-cfg-card" key={c.btn}>
                <Link to={c.to} aria-label={c.btn}>
                  <img src={IMG + c.img + ".webp"} alt={c.t.join(" ") + " interior"} loading="lazy" decoding="async" />
                </Link>
                <div>
                  <h3>{c.t[0]} <em>{c.t[1]}</em></h3>
                  <p><Icon name={c.icon} size={30} />{c.text}</p>
                  <Link className="ah-cfg-btn" to={c.to}>{c.btn} <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
          </div>
          <div className="ah-strip pill">
            {[["building", "Modern Architecture"], ["leaf", "Green Surroundings"], ["gym", "Lifestyle Amenities"], ["pin", "Prime Connectivity"], ["shield", "Trusted Brand"]].map(([ic, t]) => (
              <button type="button" key={t} onClick={() => navigate("/projects")}>
                <Icon name={ic} size={32} /><span>{t}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- New launch ---------- */}
      <section className="ah-sec">
        <div className="ah-wrap">
          <Head eyebrow="New Launch & Upcoming" sub="Explore the latest and upcoming ATS residential projects in Noida, Greater Noida and adjoining locations, designed for a modern and elevated lifestyle.">
            Upcoming ATS <em>Projects</em>
          </Head>
          <div className="ah-grid3">
            {NEW_LAUNCH.map((item) => <ProjectCard key={item.slug} item={item} big />)}
          </div>
          <div className="ah-center">
            <Link className="ah-btn outline-red" to="/projects?status=New+Launch">View All New &amp; Upcoming Projects <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {/* ---------- Ready to move ---------- */}
      <section className="ah-sec tint">
        <div className="ah-wrap">
          <div className="ah-ready">
            <div>
              <p className="ah-eyebrow left red"><i /> Ready-to-Move <i /></p>
              <h2 className="ah-h2">Move In to Your<br />ATS <em>Home Sooner</em></h2>
              <p className="ah-text">
                Explore ready-to-move ATS projects in Noida and Greater Noida with premium
                residences, complete amenities and an established community.
              </p>
              <div className="ah-ready-feats">
                {[["key", "Immediate Possession"], ["users", "Live Community"], ["award", "Completed Infrastructure"], ["building", "Modern Amenities"]].map(([ic, t]) => (
                  <button type="button" key={t} onClick={() => navigate("/projects?status=Ready")}>
                    <Icon name={ic} size={30} /><span>{t}</span>
                  </button>
                ))}
              </div>
              <Link className="ah-btn red" to="/projects?status=Ready">Explore Ready-to-Move Projects <span aria-hidden="true">→</span></Link>
            </div>
            <div className="ah-ready-img">
              <img src={IMG + "ready-bg.webp"} alt="Ready ATS community with landscaped greens" loading="lazy" decoding="async" />
            </div>
          </div>
          <div className="ah-grid4 ah-ready-cards">
            {READY.map((item) => {
              const p = projectBySlug(item.slug);
              if (!p) return null;
              return (
                <article className="ah-ready-card" key={item.slug}>
                  <Link to={"/projects/" + p.slug} aria-label={p.name}>
                    <img src={item.img || p.hero} alt={p.name + ", " + item.loc} loading="lazy" decoding="async" />
                  </Link>
                  <div>
                    <h3><Link to={"/projects/" + p.slug}>{p.name}</Link></h3>
                    <p className="ah-card-loc"><Icon name="pin" size={15} /> {item.loc}</p>
                    <span className="ah-ready-badge">{item.badge}</span>
                    <Link className="ah-btn outline-red small" to={"/projects/" + p.slug}>View Details <span aria-hidden="true">→</span></Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Amenities ---------- */}
      <section className="ah-sec">
        <div className="ah-wrap">
          <Head eyebrow="World-Class Amenities" sub="Enjoy a range of modern amenities designed for wellness, recreation and a balanced lifestyle for you and your family.">
            A Complete Lifestyle at <em>ATS Communities</em>
          </Head>
          <div className="ah-amen">
            <button type="button" className="ah-amen-main" onClick={() => navigate("/projects?type=Residential")} aria-label="Explore ATS residential projects">
              <img src={IMG + "am-pool.webp"} alt="Swimming pool at an ATS community" loading="lazy" decoding="async" />
            </button>
            {[["am-tennis", "Tennis court"], ["am-gym", "Gym and fitness centre"], ["am-kids", "Kids play area"], ["am-club", "Clubhouse lounge"]].map(([img, alt]) => (
              <button type="button" key={img} onClick={() => navigate("/projects?type=Residential")} aria-label="Explore ATS residential projects">
                <img src={IMG + img + ".webp"} alt={alt} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
          <div className="ah-strip pill amen">
            {[["pool", "Swimming Pool"], ["tennis", "Tennis Court"], ["gym", "Gym & Fitness"], ["kids", "Kids' Play Area"], ["club", "Clubhouse"], ["yoga", "Yoga & Wellness"], ["tree", "Landscaped Gardens"], ["shield", "24×7 Security"]].map(([ic, t]) => (
              <button type="button" key={t} onClick={() => navigate("/projects?type=Residential")}>
                <Icon name={ic} size={32} /><span>{t}</span>
              </button>
            ))}
          </div>
          <div className="ah-center">
            <button type="button" className="ah-btn red" onClick={() => openLead({ intent: "Amenities & Project Details", button: "Send Me Details" })}>
              Explore Amenities <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* ---------- Advantage ---------- */}
      <section className="ah-sec tint">
        <div className="ah-wrap">
          <div className="ah-adv">
            <div>
              <p className="ah-eyebrow left red"><i /> Why Choose ATS <i /></p>
              <h2 className="ah-h2">The ATS <em>Advantage</em></h2>
              <p className="ah-text">
                A trusted real estate brand known for quality construction, thoughtful design and
                value-driven homes across Noida, Greater Noida and NCR.
              </p>
              <div className="ah-adv-grid">
                {[["award", "Trusted Real Estate Brand"], ["layers", "Quality Construction"], ["building", "Well-Planned Communities"], ["leaf", "Green & Open Spaces"], ["pin", "Prime NCR Locations"], ["chart", "Long-Term Value & Growth"]].map(([ic, t]) => (
                  <button type="button" key={t} onClick={() => navigate("/about")}>
                    <span className="ah-adv-ico"><Icon name={ic} size={26} /></span><span>{t}</span>
                  </button>
                ))}
              </div>
              <Link className="ah-btn red" to="/projects">Explore ATS Projects <span aria-hidden="true">→</span></Link>
            </div>
            <div className="ah-adv-img">
              <img src={IMG + "advantage.webp"} alt="ATS towers with green open spaces" loading="lazy" decoding="async" />
            </div>
          </div>
          <div className="ah-strip pill stats">
            <Link to="/about"><Icon name="building" size={36} /><span><b>25+ Years</b><small>of Real Estate Excellence (since 1998)</small></span></Link>
            <Link to="/projects"><Icon name="home" size={36} /><span><b>48+</b><small>Projects Delivered</small></span></Link>
            <Link to="/projects"><Icon name="users" size={36} /><span><b>35,000+</b><small>Happy Customers</small></span></Link>
            <Link to="/projects"><Icon name="chart" size={36} /><span><b>Multiple</b><small>Prime Locations in NCR</small></span></Link>
          </div>
        </div>
      </section>

      {/* ---------- Commercial & plots ---------- */}
      <section className="ah-sec">
        <div className="ah-wrap">
          <Head eyebrow="More Property Options" sub="Explore a diverse range of commercial spaces and residential plots in Noida, Greater Noida and key NCR locations for investment and business growth.">
            Commercial Projects &amp; <em>Residential Plots</em>
          </Head>
          <div className="ah-grid2">
            <article className="ah-big-card">
              <Link to="/projects?type=Commercial" aria-label="Explore ATS commercial projects">
                <img src={IMG + "commercial.webp"} alt="ATS commercial high-street retail" loading="lazy" decoding="async" />
              </Link>
              <div>
                <h3>Commercial <em>Projects</em></h3>
                <div className="ah-big-feats">
                  <span><Icon name="shop" size={28} />Retail Shops in Noida</span>
                  <span><Icon name="building" size={28} />Office Spaces in Greater Noida</span>
                  <span><Icon name="chart" size={28} />High Investment Potential</span>
                </div>
                <Link className="ah-btn red" to="/projects?type=Commercial">Explore Commercial Properties <span aria-hidden="true">→</span></Link>
              </div>
            </article>
            <article className="ah-big-card">
              <Link to="/projects?type=Plots" aria-label="Explore ATS residential plots">
                <img src={IMG + "plots.webp"} alt="ATS residential plotted development" loading="lazy" decoding="async" />
              </Link>
              <div>
                <h3>Residential <em>Plots</em></h3>
                <div className="ah-big-feats">
                  <span><Icon name="pin" size={28} />Plots in Noida</span>
                  <span><Icon name="layers" size={28} />Plots in Greater Noida</span>
                  <span><Icon name="leaf" size={28} />Planned &amp; Developing Locations</span>
                </div>
                <Link className="ah-btn green" to="/projects?type=Plots">Explore Plots <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          </div>
          <div className="ah-strip pill">
            {[["rupee", "Diverse Property Options", "/projects"], ["handshake", "Suitable for End-Use & Investment", "/contact"], ["pin", "Strategic NCR Locations", "/projects"], ["chart", "Long-Term Growth Potential", "/projects?type=Plots"]].map(([ic, t, to]) => (
              <Link key={t} to={to}><Icon name={ic} size={32} /><span>{t}</span></Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Buyer guidance (honest testimonial-style section) ---------- */}
      <section className="ah-sec tint">
        <div className="ah-wrap">
          <Head eyebrow="Buyer Guidance" sub="How our channel-partner team helps homebuyers compare ATS projects, verify details and plan site visits.">
            What Our <em>Homebuyers</em> Value
          </Head>
          <div className="ah-grid3">
            {[
              ["testi-1", "A smooth and transparent home-buying experience — clear price lists, floor plans and RERA details shared before you decide.", "Sector 150, Noida", "/projects?q=Sector+150"],
              ["testi-2", "Professional, responsive and genuinely helpful guidance across new launches and ready-to-move options.", "Greater Noida West", "/projects?city=greater-noida&q=Sector"],
              ["testi-3", "Excellent support and clear communication throughout the process, from shortlisting to site visit.", "Yamuna Expressway", "/projects?q=Yamuna+Expressway"],
            ].map(([img, text, locName, to]) => (
              <article className="ah-testi" key={locName}>
                <Link to={to} aria-label={"ATS projects in " + locName}>
                  <img src={IMG + img + ".webp"} alt={"ATS community in " + locName} loading="lazy" decoding="async" />
                </Link>
                <div>
                  <span className="ah-quote" aria-hidden="true">“</span>
                  <p>{text}</p>
                  <Link className="ah-testi-loc" to={to}><Icon name="pin" size={16} /> {locName}</Link>
                </div>
              </article>
            ))}
          </div>
          <div className="ah-strip pill stats">
            <Link to="/projects"><Icon name="users" size={36} /><span><b>35,000+</b><small>Happy Customers (ATS Group)</small></span></Link>
            <Link to="/projects"><Icon name="building" size={36} /><span><b>{PROJECTS.length}</b><small>Projects Listed Here</small></span></Link>
            <Link to="/about"><Icon name="award" size={36} /><span><b>48+</b><small>Projects Delivered</small></span></Link>
            <Link to="/contact"><Icon name="handshake" size={36} /><span><b>Transparent</b><small>Process, Start to Finish</small></span></Link>
          </div>
          <div className="ah-center">
            <Link className="ah-btn red" to="/about">Read More About Us <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {/* ---------- Enquire ---------- */}
      <section className="ah-enquire">
        <img className="ah-enquire-bg" src={IMG + "enquire-bg.webp"} alt="" loading="lazy" decoding="async" />
        <div className="ah-wrap ah-enquire-in">
          <div className="ah-enquire-text">
            <p className="ah-eyebrow left red"><i /> Get in Touch <i /></p>
            <h2 className="ah-h2">Find Your<br /><em>Dream Home</em></h2>
            <p className="ah-text">
              Have questions or want to know more about our projects in Noida, Greater Noida or NCR?
              Our team is here to help you.
            </p>
            <div className="ah-enquire-feats">
              {[["headset", "Expert Assistance"], ["layers", "Multiple Project Options"], ["calendar", "Schedule a Site Visit"]].map(([ic, t]) => (
                <button type="button" key={t} onClick={() => openLead({ intent: t, button: "Request Callback" })}>
                  <Icon name={ic} size={32} /><span>{t}</span>
                </button>
              ))}
            </div>
          </div>
          <form className="ah-form" noValidate onSubmit={submitEnquiry} aria-label="Enquire now">
            <h3>Enquire <em>Now</em></h3>
            <p>Share your details and our property expert will get in touch with you shortly.</p>
            <label>
              <Icon name="user" size={18} />
              <input
                type="text" name="name" autoComplete="name" placeholder="Your Name *"
                value={form.name} aria-invalid={String(!!errors.name)}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            {errors.name && <span className="ah-field-err">{errors.name}</span>}
            <label>
              <Icon name="phone" size={18} />
              <input
                type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="Mobile Number *"
                value={form.phone} aria-invalid={String(!!errors.phone)}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </label>
            {errors.phone && <span className="ah-field-err">{errors.phone}</span>}
            <label>
              <Icon name="mail" size={18} />
              <input
                type="email" name="email" autoComplete="email" placeholder="Email Address"
                value={form.email} aria-invalid={String(!!errors.email)}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>
            {errors.email && <span className="ah-field-err">{errors.email}</span>}
            <label className="ah-form-msg">
              <Icon name="chat" size={18} />
              <textarea
                name="message" rows="3" placeholder="Your Message (Optional)"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </label>
            <button className="ah-btn red ah-form-submit" type="submit" disabled={sending}>
              {sending ? "Sending…" : "Submit Enquiry"} <span aria-hidden="true">→</span>
            </button>
          </form>
        </div>
        <div className="ah-wrap">
          <div className="ah-strip pill">
            {[["bolt", "Quick Response", "from Our Team"], ["pin", "Project Information", "Across Key Locations"], ["calendar", "Site Visit Support", "as per Your Convenience"], ["home", "End-to-End Guidance", "for a Hassle-Free Experience"]].map(([ic, a, b]) => (
              <button type="button" key={a} onClick={() => openLead({ intent: a, button: "Request Callback" })}>
                <Icon name={ic} size={32} /><span><b>{a}</b><small>{b}</small></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Blogs ---------- */}
      <section className="ah-sec">
        <div className="ah-wrap">
          <Head eyebrow="Property Insights" sub="Expert insights, location guides, project updates and homebuying tips for Noida, Greater Noida and NCR.">
            Latest Blogs &amp; <em>Market Updates</em>
          </Head>
          <div className="ah-grid3">
            {blogs.map((b) => (
              <article className="ah-blog" key={b.slug}>
                <Link to={"/blogs/" + b.slug} aria-label={b.title}>
                  <img src={b.cover} alt={b.coverAlt || b.title} loading="lazy" decoding="async" />
                  <span className="ah-badge">{b.category}</span>
                </Link>
                <div>
                  <h3><Link to={"/blogs/" + b.slug}>{b.title}</Link></h3>
                  <p>{b.excerpt}</p>
                  <Link className="ah-readmore" to={"/blogs/" + b.slug}>Read More <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
            <article className="ah-blog">
              <Link to="/blogs" aria-label="View all blogs">
                <img src={IMG + "blog-nav.webp"} alt="Noida and Greater Noida skyline" loading="lazy" decoding="async" />
                <span className="ah-badge">All Guides</span>
              </Link>
              <div>
                <h3><Link to="/blogs">Upcoming Residential Projects in Noida &amp; Greater Noida</Link></h3>
                <p>Browse all our project guides and buyer updates, with new articles added as projects launch.</p>
                <Link className="ah-readmore" to="/blogs">View All Blogs <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          </div>
          <div className="ah-center">
            <Link className="ah-btn red" to="/blogs">View All Blogs <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="ah-sec tint ah-faq-sec">
        <div className="ah-faq">
          <div className="ah-faq-img">
            <img src={IMG + "faq.webp"} alt="ATS towers with landscaped gardens" loading="lazy" decoding="async" />
          </div>
          <div className="ah-faq-body">
            <Head eyebrow="Frequently Asked Questions" sub="Find quick answers to common queries about buying property in Noida, Greater Noida and NCR.">
              Have Questions? <em>We&apos;re Here to Help</em>
            </Head>
            <div className="ah-faq-list">
              {FAQS.map((f, i) => (
                <div className={"ah-faq-item" + (faq === i ? " open" : "")} key={f.q}>
                  <button type="button" aria-expanded={String(faq === i)} onClick={() => setFaq(faq === i ? -1 : i)}>
                    {f.q}<span aria-hidden="true">{faq === i ? "⌃" : "⌄"}</span>
                  </button>
                  {faq === i && <p>{f.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="ah-wrap">
          <div className="ah-strip pill">
            {[["pin", "Prime Locations", "/projects"], ["building", "Multiple Project Options", "/projects"], ["handshake", "Expert Guidance", "/contact"], ["doc", "End-to-End Support", "/contact"]].map(([ic, t, to]) => (
              <Link key={t} to={to}><Icon name={ic} size={32} /><span>{t}</span></Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
