import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FocusLinks, SectionHead } from "../components/PageBits.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import Seo from "../components/Seo.jsx";
import { CITIES, SITE } from "../config.js";
import { projectsByCity, sortProjects } from "../data/projects/index.js";
import { track } from "../lib/tracking.js";
import NotFound from "./NotFound.jsx";

const FOCUS = ["noida", "greater-noida", "ghaziabad"];

export default function CityPage({ citySlug }) {
  const { city: routeCity } = useParams();
  const city = citySlug || routeCity;
  const meta = CITIES.find((c) => c.slug === city);
  const list = meta ? sortProjects(projectsByCity(city)) : [];
  useEffect(() => {
    if (meta) track("page_view", { view: "city", city });
  }, [city, meta]);
  if (!meta) return <NotFound />;

  const title = "ATS Projects in " + meta.name + " — ATS Greens & Homekraft | Channel Partner";
  const description =
    "Explore " + list.length + " ATS Group projects in " + meta.name + ": " +
    list.slice(0, 4).map((p) => p.name).join(", ") + (list.length > 4 ? " and more" : "") +
    ". Prices, floor plans, galleries and RERA details. Call +91 87997 56026.";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url + "/" },
        { "@type": "ListItem", position: 2, name: "Projects", item: SITE.url + "/projects" },
        { "@type": "ListItem", position: 3, name: "ATS Projects in " + meta.name, item: SITE.url + "/projects-in-" + city },
      ]},
      { "@type": "ItemList", name: "ATS Projects in " + meta.name,
        itemListElement: list.map((p, i) => ({
          "@type": "ListItem", position: i + 1,
          name: p.name + " — " + (p.location || meta.name),
          url: SITE.url + "/projects/" + p.slug,
        })) },
    ],
  };
  const others = [...CITIES].filter((c) => c.slug !== city).sort((a, b) => {
    const fa = FOCUS.indexOf(a.slug); const fb = FOCUS.indexOf(b.slug);
    return (fa === -1 ? 9 : fa) - (fb === -1 ? 9 : fb);
  });

  return (
    <div className="ap">
      <Seo title={title} description={description} path={"projects-in-" + city} image={meta.img} jsonLd={jsonLd} />
      <section className="ap-page-hero">
        <img className="ap-page-hero-bg" src={meta.img} alt={"ATS projects in " + meta.name} fetchPriority="high" />
        <div className="ap-wrap ap-page-hero-in">
          <nav className="ap-crumbs" aria-label="Breadcrumb" style={{ paddingTop: 0, marginBottom: 18 }}>
            <Link to="/">Home</Link> <span aria-hidden="true">›</span>
            <Link to="/projects">Projects</Link> <span aria-hidden="true">›</span>
            <span aria-current="page">{meta.name}</span>
          </nav>
          <h1>ATS Projects in <em>{meta.name}</em></h1>
          <p className="ap-sub">
            {list.length} project{list.length === 1 ? "" : "s"} — New Launch first, then Ongoing,
            Under Construction and Delivered.
            {FOCUS.includes(city) ? " " + meta.name + " is one of our main-focus markets." : ""}
          </p>
          <FocusLinks />
        </div>
      </section>

      <section className="ap-sec" style={{ paddingTop: 44 }}>
        <div className="ap-wrap">
          {list.length ? (
            <div className="ap-grid">
              {list.map((p, i) => <ProjectCard key={p.slug} p={p} eager={i < 3} />)}
            </div>
          ) : (
            <div className="ap-empty">
              <h2>No ATS projects listed in {meta.name} right now</h2>
              <p>New launches are added as they are announced — ask us what's coming up.</p>
              <Link className="ap-btn red" to="/projects">Browse All Projects</Link>
            </div>
          )}
        </div>
      </section>

      <section className="ap-sec tint">
        <div className="ap-wrap">
          <SectionHead eyebrow="Explore by Location"
            title={<>ATS Projects in <em>Other Cities</em></>}
            sub="Our main focus is Noida, Greater Noida and Ghaziabad — other cities remain fully accessible." />
          <div className="ap-chip-row" style={{ justifyContent: "center" }}>
            {others.map((c) => (
              <Link key={c.slug} className="ap-chip" to={"/projects-in-" + c.slug}>
                {c.name} ({projectsByCity(c.slug).length})
              </Link>
            ))}
          </div>
          <div style={{ maxWidth: 760, margin: "44px auto 0" }}>
            <EnquiryForm heading={"Enquire about ATS projects in " + meta.name} />
          </div>
        </div>
      </section>
    </div>
  );
}
