import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FocusLinks } from "../components/PageBits.jsx";
import Seo, { PAGE_SEO } from "../components/Seo.jsx";
import { track } from "../lib/tracking.js";

export default function NotFound() {
  useEffect(() => { track("page_view", { view: "notfound" }); }, []);
  return (
    <div className="ap">
      <Seo title={PAGE_SEO.notfound.t} description={PAGE_SEO.notfound.d} path="404" />
      <section className="ap-page-hero">
        <img className="ap-page-hero-bg" src="/images/home-new/hero.webp" alt="ATS projects" fetchPriority="high" />
        <div className="ap-wrap ap-page-hero-in" style={{ paddingBottom: 90 }}>
          <p style={{ fontFamily: '"Fraunces",Georgia,serif', fontWeight: 700, color: "#c40014",
            fontSize: "clamp(4rem,9vw,7rem)", lineHeight: 1 }} aria-hidden="true">404</p>
          <h1 style={{ marginTop: 10 }}>This Address Doesn't Exist — <em>Yet</em></h1>
          <p className="ap-sub">
            The page you're looking for may have moved, or the link has a typo.
            The projects in Noida, Greater Noida and Ghaziabad, however, are very real.
          </p>
          <FocusLinks />
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 26 }}>
            <Link className="ap-btn red" to="/projects">Browse All Projects</Link>
            <Link className="ap-btn outline" to="/">Back to Home</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
