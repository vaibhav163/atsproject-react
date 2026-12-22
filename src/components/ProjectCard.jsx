import { Link } from "react-router-dom";
import { statusLabel } from "../data/projects/index.js";
import { openLead } from "./Header.jsx";
import Icon from "./Icon.jsx";

export function projectLocLine(p) {
  if (!p.location) return p.cityName;
  return p.location.includes(p.cityName) ? p.location : p.location + ", " + p.cityName;
}

export default function ProjectCard({ p, eager = false }) {
  const img = p.hero || (p.gallery && p.gallery[0]) || "";
  const label = statusLabel(p);
  const price = () => openLead({ project: p.slug, intent: "Price List", button: "Send Me Price List" });
  return (
    <article className="ap-card">
      <Link className="ap-card-img" to={"/projects/" + p.slug} aria-label={"View " + p.name}>
        {img ? (
          <img src={img} alt={p.name + " — " + projectLocLine(p)}
            {...(eager ? { fetchPriority: "high" } : { loading: "lazy", decoding: "async" })}
            width="960" height="640" />
        ) : null}
        <span className="ap-badge">{label}</span>
        <span className="ap-badge green">{p.type}</span>
      </Link>
      <div className="ap-card-body">
        <h3><Link to={"/projects/" + p.slug}>{p.name}</Link></h3>
        <p className="ap-card-loc"><Icon name="pin" size={18} /> {projectLocLine(p)}</p>
        {p.config ? (
          <button type="button" className="ap-card-config" onClick={price}>{p.config}</button>
        ) : null}
        <div className="ap-card-foot">
          <button type="button" className="ap-card-price" onClick={price}>
            {p.startingPrice ? "From " + p.startingPrice : "Price on Request"}
          </button>
          <Link className="ap-btn green small" to={"/projects/" + p.slug}>
            View Details <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export function SkeletonCards({ n = 3 }) {
  return (
    <>
      {Array.from({ length: n }).map((_, i) => (
        <div className="skel" aria-hidden="true" key={i}>
          <div className="sk-img shimmer"></div>
          <div className="sk-line shimmer"></div>
          <div className="sk-line short shimmer"></div>
          <div className="sk-line shimmer"></div>
        </div>
      ))}
    </>
  );
}
