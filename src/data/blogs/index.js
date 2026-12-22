// All blogs — one data file per blog in this folder.
import atsCodenameHotcake150Sector150Noida from "./ats-codename-hotcake-150-sector-150-noida.js";
import atsDestinairePhase2Sector1GreaterNoidaWest from "./ats-destinaire-phase-2-sector-1-greater-noida-west.js";

export const BLOGS = [
  atsCodenameHotcake150Sector150Noida,
  atsDestinairePhase2Sector1GreaterNoidaWest,
];

export function blogBySlug(slug) {
  return BLOGS.find((b) => b.slug === slug) || null;
}
