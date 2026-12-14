import { useEffect } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import { BLOGS } from "../data/blogs.js";
import { track } from "../lib/tracking.js";

export default function Blogs() {
  useEffect(() => {
    track("page_view", { view: "blogs" });
  }, []);
  return (
    <div className="wrap">
      <Seo
        title="Blogs — ATS Group Project Guides | ATS Projects, Authorized Channel Partner"
        description="Buyer guides and updates on ATS Group projects in Noida, Greater Noida and Ghaziabad — RERA status, prices, connectivity and what to verify before booking."
        path="blogs"
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">Blogs</span>
      </nav>
      <section className="block" style={{ paddingTop: 18 }} aria-labelledby="blogs-h">
        <div className="sec-head">
          <p className="eyebrow">ATS Projects — Authorized Channel Partner</p>
          <h1 id="blogs-h">Blogs</h1>
          <p>
            Buyer guides on ATS Group projects — what is verified, what is still
            awaited, and what to check before you book.
          </p>
        </div>
        <div className="blog-grid">
          {BLOGS.map((b) => (
            <article className="card blog-card" key={b.slug}>
              <Link className="card-media" to={"/blogs/" + b.slug} aria-label={b.title}>
                <img src={b.cover} alt={b.coverAlt} loading="lazy" decoding="async" />
              </Link>
              <div className="card-body">
                <p className="blog-meta">
                  {b.category} · <time dateTime={b.datePublished}>{b.dateLabel}</time>
                </p>
                <h3>
                  <Link to={"/blogs/" + b.slug}>{b.title}</Link>
                </h3>
                <p className="card-desc">{b.excerpt}</p>
                <Link className="btn small" to={"/blogs/" + b.slug}>
                  Read the guide
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
