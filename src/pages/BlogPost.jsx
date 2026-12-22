import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import EnquiryForm from "../components/EnquiryForm.jsx";
import Seo from "../components/Seo.jsx";
import { SITE } from "../config.js";
import { blogBySlug } from "../data/blogs/index.js";
import { track } from "../lib/tracking.js";
import AtsCodenameHotcake150 from "./blog-posts/AtsCodenameHotcake150.jsx";
import AtsDestinairePhase2 from "./blog-posts/AtsDestinairePhase2.jsx";
import NotFound from "./NotFound.jsx";

const POST_BODIES = {
  "ats-codename-hotcake-150-sector-150-noida": AtsCodenameHotcake150,
  "ats-destinaire-phase-2-sector-1-greater-noida-west": AtsDestinairePhase2,
};

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogBySlug(slug);
  useEffect(() => {
    if (post) track("page_view", { view: "blog", slug: post.slug });
  }, [post]);
  if (!post || !POST_BODIES[post.slug]) return <NotFound />;
  const Body = POST_BODIES[post.slug];
  const url = SITE.url + "/blogs/" + post.slug;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      image: SITE.url + post.cover,
      datePublished: post.datePublished,
      dateModified: post.datePublished,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: SITE.name, url: SITE.url },
      publisher: {
        "@type": "Organization",
        name: SITE.name,
        logo: { "@type": "ImageObject", url: SITE.url + SITE.logo },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url + "/" },
        { "@type": "ListItem", position: 2, name: "Blogs", item: SITE.url + "/blogs" },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  return (
    <div className="ap"><div className="ap-wrap" style={{ paddingBlock: "34px 70px" }}>
      <Seo
        title={post.seoTitle}
        description={post.description}
        path={"blogs/" + post.slug}
        image={post.cover}
        jsonLd={jsonLd}
      />
      <nav className="ap-crumbs" aria-label="Breadcrumb" style={{ paddingTop: 0, marginBottom: 24 }}>
        <Link to="/">Home</Link>
        <span aria-hidden="true">›</span>
        <Link to="/blogs">Blogs</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{post.title}</span>
      </nav>
      <article className="ap-article">
        <p className="eyebrow">{post.category}</p>
        <h1>{post.title}</h1>
        <p className="blog-meta">
          Published <time dateTime={post.datePublished}>{post.dateLabel}</time> ·{" "}
          {SITE.name}
        </p>
        <Body post={post} />
      </article>
      <section aria-label={post.enquiryHeading} style={{ maxWidth: 760, margin: "48px auto 0" }}>
        <EnquiryForm
          defaultProject={post.projectSlug}
          heading={post.enquiryHeading}
        />
      </section>
    </div>
    </div>
  );
}
