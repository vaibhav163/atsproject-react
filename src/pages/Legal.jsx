import { Link } from "react-router-dom";
import { Eyebrow, FocusLinks } from "../components/PageBits.jsx";
import Seo from "../components/Seo.jsx";
import { SITE } from "../config.js";

const PAGES = {
  privacy: {
    title: "Privacy Policy — ATS Project.in",
    h: "Privacy Policy",
    body: [
      "This website is operated by an  of ATS Group. When you submit an enquiry form or popup, we collect your name, mobile number, the project you are interested in and any message you write, so our team can call or message you back about that project.",
      "Your enquiry is delivered to our channel-partner desk by email. We do not sell your personal details. We may use standard analytics and advertising tags (Google Tag Manager) to understand how visitors use this site.",
      "To ask what details we hold about you, or to have them deleted, call us on " + SITE.phoneDisplay + ".",
    ],
  },
  terms: {
    title: "Terms & Conditions — ATS Project.in",
    h: "Terms & Conditions",
    body: [
      "ATSProject.in is operated by an  for ATS Group and is not the official ATS website. Project names, images and details are shown for information only; images are representative renders and may differ from the actual project.",
      "Prices, availability and offers change without notice and are confirmed only on enquiry and in the developer's official cost sheet. Nothing on this site is an offer or a contract.",
      "Please verify the current RERA registration of any project on the respective state RERA portal and on the developer's official website before booking.",
    ],
  },
  disclaimer: {
    title: "Disclaimer — ATS Project.in",
    h: "Disclaimer",
    body: [
      "ATSProject.in is operated by an  for ATS Group. It is not the official ATS website. Project details, prices, availability, images and other information are for reference only and should be independently verified from the official ATS Group sources before making any purchase decision.",
      "RERA numbers, where shown, are as printed in project sources — please verify the current registration on the respective state RERA portal (for example up-rera.in or haryanarera.gov.in) before booking. Projects shown without a RERA number may be upcoming and not yet registered.",
    ],
  },
};

export default function Legal({ kind }) {
  const page = PAGES[kind] || PAGES.disclaimer;
  const [a, ...rest] = page.h.split(" ");
  return (
    <div className="ap">
      <Seo title={page.title} description={page.body[0]} path={"/" + kind} />
      <section className="ap-page-hero">
        <img className="ap-page-hero-bg" src="/images/home-new/hero.webp" alt="ATS projects" fetchPriority="high" />
        <div className="ap-wrap ap-page-hero-in">
          <Eyebrow left>ATS Project.in</Eyebrow>
          <h1>{a} <em>{rest.join(" ")}</em></h1>
          <p className="ap-sub"> of ATS Group — main focus Noida, Greater Noida and Ghaziabad.</p>
          <FocusLinks />
        </div>
      </section>
      <section className="ap-sec">
        <div className="ap-wrap" style={{ maxWidth: 900 }}>
          {page.body.map((t, i) => (
            <p className="ap-text" key={i} style={{ marginBottom: 18 }}>{t}</p>
          ))}
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 28 }}>
            <Link className="ap-btn red" to="/projects">Browse ATS Projects <span aria-hidden="true">→</span></Link>
            <a className="ap-btn outline" href={"tel:+" + SITE.phoneIntl}>Call {SITE.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
