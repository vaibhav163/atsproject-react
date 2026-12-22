import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FocusLinks, SectionHead } from "../components/PageBits.jsx";
import Seo from "../components/Seo.jsx";
import { BLOGS } from "../data/blogs/index.js";
import { track } from "../lib/tracking.js";

export default function Blogs() {
  useEffect(() => { track("page_view", { view: "blogs" }); }, []);
  return (
    <div className="ap">
      <Seo title="Blogs — ATS Group Project Guides | ATS Projects, "
        description="Buyer guides and updates on ATS Group projects in Noida, Greater Noida and Ghaziabad — RERA status, prices, connectivity and what to verify before booking."
        path="blogs" />
      <section className="ap-page-hero">
        <img className="ap-page-hero-bg" src="/images/home-new/blog-nav.webp" alt="ATS project guides" fetchPriority="high" />
        <div className="ap-wrap ap-page-hero-in">
          <nav className="ap-crumbs" aria-label="Breadcrumb" style={{ paddingTop: 0, marginBottom: 18 }}>
            <Link to="/">Home</Link> <span aria-hidden="true">›</span>
            <span aria-current="page">Blogs</span>
          </nav>
          <h1>Latest Blogs & <em>Market Updates</em></h1>
          <p className="ap-sub">
            Expert insights, location guides and project updates for Noida,
            Greater Noida and Ghaziabad homebuyers.
          </p>
          <FocusLinks />
        </div>
      </section>

      <section className="ap-sec">
        <div className="ap-wrap">
          <SectionHead eyebrow="Property Insights"
            title={<>Buyer Guides & <em>Project Updates</em></>}
            sub="What is verified, what is still awaited, and what to check before you book." />
          <div className="ap-grid">
            {BLOGS.map((b) => (
              <article className="ap-card" key={b.slug}>
                <Link className="ap-card-img" to={"/blogs/" + b.slug} aria-label={b.title}>
                  <img src={b.cover} alt={b.coverAlt} loading="lazy" decoding="async" />
                  <span className="ap-badge">{b.category}</span>
                </Link>
                <div className="ap-card-body">
                  <p className="ap-card-loc"><time dateTime={b.datePublished}>{b.dateLabel}</time></p>
                  <h3 style={{ marginTop: 8 }}><Link to={"/blogs/" + b.slug}>{b.title}</Link></h3>
                  <p className="ap-card-desc">{b.excerpt}</p>
                  <div className="ap-card-foot">
                    <Link className="ap-btn green small" to={"/blogs/" + b.slug}>
                      Read More <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
            <article className="ap-card">
              <Link className="ap-card-img" to="/projects" aria-label="Browse ATS projects">
                <img src="/images/home-new/hero.webp" alt="ATS projects in Noida, Greater Noida and Ghaziabad" loading="lazy" decoding="async" />
                <span className="ap-badge">Project Guide</span>
              </Link>
              <div className="ap-card-body">
                <p className="ap-card-loc">Noida · Greater Noida · Ghaziabad</p>
                <h3 style={{ marginTop: 8 }}><Link to="/projects">Explore ATS Projects in Focus Cities</Link></h3>
                <p className="ap-card-desc">
                  New Launch projects first — compare configurations, locations and
                  prices on request across our main-focus markets.
                </p>
                <div className="ap-card-foot">
                  <Link className="ap-btn red small" to="/projects">
                    View Projects <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
