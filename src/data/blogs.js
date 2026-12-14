// Blog posts — one entry per post; the article body lives in
// src/pages/blog-posts/<component>.jsx and is wired in BlogPost.jsx.
export const BLOGS = [
  {
    slug: "ats-destinaire-phase-2-sector-1-greater-noida-west",
    title: "ATS Destinaire Phase 2 in Sector 1, Greater Noida West",
    seoTitle:
      "ATS Destinaire Phase 2, Sector 1 Greater Noida West — Buyer Guide | ATS Projects",
    description:
      "ATS Destinaire Phase 2 in Sector 1, Greater Noida West is listed as upcoming with no separate UP RERA number verified yet. What the listing shows, the Aqua Line extension, amenities, sizes and FAQs — checked 14 Dec 2026.",
    datePublished: "2026-12-14",
    dateLabel: "14 December 2026",
    category: "Buyer Guide",
    cover:
      "/images/blogs/ats-destinaire-phase-2-sector-1-greater-noida-west/cover.webp",
    coverAlt:
      "Illustrative apartment towers beyond a landscaped lawn and tree-lined walking path.",
    excerpt:
      "Phase 2 is listed as upcoming, and some listings mix it up with the existing ATS Destinaire. What is verified, what is inconsistent, and what to ask for before you compare prices.",
    projectSlug: "ats-destinaire-phase-2-sector-1",
    faqs: [
      {
        q: "Has ATS Destinaire Phase 2 officially launched?",
        a: "An official sales launch date could not be verified as of 14 December 2026. The listing describes the phase as upcoming. Look for a dated ATS announcement that names Phase 2 before using a launch date in your plans.",
      },
      {
        q: "Can I use the existing ATS Destinaire RERA number for Phase 2?",
        a: "UP RERA records UPRERAPRJ417134 for the existing ATS Destinaire. A separate Phase 2 number could not be verified. Match the project and phase names on the regulator’s record when the new details are available.",
      },
      {
        q: "Should I wait for Phase 2 or compare other projects now?",
        a: "If your move-in date is flexible, save the best approved layout and cost sheet you find from the other residential projects in Greater Noida West that you visit. That gives you a concrete comparison point when Phase 2 publishes its details. If you need to move by a specific month, start with homes that have a verifiable tower-level timeline.",
      },
    ],
  },
];

export function blogBySlug(slug) {
  return BLOGS.find((b) => b.slug === slug) || null;
}
