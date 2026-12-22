import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FocusLinks, SectionHead } from "../components/PageBits.jsx";
import ProjectCard, { SkeletonCards } from "../components/ProjectCard.jsx";
import Seo from "../components/Seo.jsx";
import { CITIES, SITE } from "../config.js";
import { PROJECTS, sortProjects, statusLabel } from "../data/projects/index.js";
import { track } from "../lib/tracking.js";

const TYPES = ["Residential", "Commercial", "Plots"];
const FOCUS = ["noida", "greater-noida", "ghaziabad"];
const CITY_ORDER = [...CITIES].sort((a, b) => {
  const fa = FOCUS.indexOf(a.slug); const fb = FOCUS.indexOf(b.slug);
  return (fa === -1 ? 9 : fa) - (fb === -1 ? 9 : fb);
});
const STATUSES = [["", "All Status"], ["New Launch", "New Launch"], ["Upcoming", "Upcoming"], ["Ready", "Ready-to-Move"]];

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const q = params.get("q") || "";
  const city = params.get("city") || "";
  const type = params.get("type") || "";
  const bhk = params.get("bhk") || "";
  const status = params.get("status") || "";

  useEffect(() => {
    track("page_view", { view: "projects" });
    const t = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(t);
  }, []);

  const set = (k, v) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v); else next.delete(k);
    setParams(next, { replace: true });
  };

  const results = useMemo(() => sortProjects(PROJECTS).filter((p) => {
    if (city && p.city !== city) return false;
    if (type && p.type !== type) return false;
    if (bhk && !(/BHK|Bed/i.test(p.config || "") && new RegExp("(^|[^0-9])" + bhk + "([^0-9]|$)").test(p.config || ""))) return false;
    if (status === "Ready" && statusLabel(p) !== "Ready-to-Move") return false;
    if (status && status !== "Ready" && p.status !== status) return false;
    if (q) {
      const hay = (p.name + " " + p.location + " " + p.cityName + " " + p.config + " " + p.type).toLowerCase();
      if (!hay.includes(q.toLowerCase())) return false;
    }
    return true;
  }), [q, city, type, bhk, status]);

  const jsonLd = {
    "@context": "https://schema.org", "@type": "ItemList", name: "All ATS Group Projects",
    itemListElement: PROJECTS.map((p, i) => ({
      "@type": "ListItem", position: i + 1,
      name: p.name + " — " + (p.location || p.cityName),
      url: SITE.url + "/projects/" + p.slug,
    })),
  };

  return (
    <div className="ap">
      <Seo title={"All ATS Group Projects (" + PROJECTS.length + ") — Noida, Greater Noida & Ghaziabad"}
        description={"Browse all " + PROJECTS.length + " ATS Group projects with prices, floor plans, galleries and RERA details. Main focus Noida, Greater Noida and Ghaziabad. Call +91 87997 56026."}
        path="projects" jsonLd={jsonLd} />
      <section className="ap-page-hero">
        <img className="ap-page-hero-bg" src="/images/home-new/hero.webp" alt="ATS projects in Noida and Greater Noida" fetchPriority="high" />
        <div className="ap-wrap ap-page-hero-in">
          <nav className="ap-crumbs" aria-label="Breadcrumb" style={{ paddingTop: 0, marginBottom: 18 }}>
            <Link to="/">Home</Link> <span aria-hidden="true">›</span>
            <span aria-current="page">Projects</span>
          </nav>
          <h1>Premium ATS Projects in <em>Noida, Greater Noida & Ghaziabad</em></h1>
          <p className="ap-sub">
            {PROJECTS.length} ATS Group projects — New Launch first, then Ongoing, Under Construction
            and Delivered. Filter by city, type or configuration.
          </p>
          <FocusLinks />
        </div>
      </section>

      <div className="ap-wrap">
        <div className="ap-filters" role="search">
          <label className="hidden" htmlFor="pq">Search projects</label>
          <input id="pq" type="search" placeholder="Search by project, sector or city…"
            value={q} onChange={(e) => set("q", e.target.value)} />
          <div className="ap-chip-row" aria-label="Filter by city">
            <b>City:</b>
            <button type="button" className={"ap-chip" + (!city ? " on" : "")} onClick={() => set("city", "")}>All Cities</button>
            {CITY_ORDER.map((c) => (
              <button type="button" key={c.slug} className={"ap-chip" + (city === c.slug ? " on" : "")}
                onClick={() => set("city", c.slug)}>{c.name}</button>
            ))}
          </div>
          <div className="ap-chip-row" aria-label="Filter by type and status">
            <b>Type:</b>
            <button type="button" className={"ap-chip" + (!type ? " on" : "")} onClick={() => set("type", "")}>All Types</button>
            {TYPES.map((t) => (
              <button type="button" key={t} className={"ap-chip" + (type === t ? " on" : "")}
                onClick={() => set("type", t)}>{t}</button>
            ))}
            <b style={{ marginLeft: 14 }}>Status:</b>
            {STATUSES.map(([v, t]) => (
              <button type="button" key={t} className={"ap-chip" + (status === v ? " on" : "")}
                onClick={() => set("status", v)}>{t}</button>
            ))}
            {bhk ? (
              <button type="button" className="ap-chip on" onClick={() => set("bhk", "")}>{bhk} BHK ×</button>
            ) : null}
          </div>
        </div>

        <p className="ap-count" role="status">{results.length} of {PROJECTS.length} projects</p>
        <div className="ap-grid" aria-busy={loading} style={{ paddingBottom: 70 }}>
          {loading ? <SkeletonCards n={6} /> : results.length ? (
            results.map((p, i) => <ProjectCard key={p.slug} p={p} eager={i < 3} />)
          ) : (
            <div className="ap-empty">
              <h2>No projects match that search</h2>
              <p>Try a different city, type or keyword — or ask us and we'll suggest options in Noida, Greater Noida or Ghaziabad.</p>
              <button type="button" className="ap-btn red" onClick={() => setParams({}, { replace: true })}>
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
