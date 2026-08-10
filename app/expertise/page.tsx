import type { Metadata } from "next";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { expertiseAreas } from "../expertise-data";

export const metadata: Metadata = { title: "Legal Services | Anne A. Wedah & Co Advocates", description: "Explore succession and family law, property and conveyancing, litigation, dispute resolution, and commercial business law services in Kenya." };

export default function ExpertiseIndex() {
  return <main id="top"><div className="noise" aria-hidden="true" /><SiteHeader />
    <section className="page-hero"><div className="section-number">OUR EXPERTISE</div><h1>Built for<br /><i>your objectives.</i></h1><p>Four core service areas supported by broad legal coverage and comprehensive local knowledge.</p></section>
    <section className="expertise section-pad"><div className="section-heading"><div><div className="section-number">PRACTICE AREAS</div><h2>Specialist depth.<br /><i>Connected thinking.</i></h2></div><p>Choose a practice to explore our capabilities, representative work and approach.</p></div><div className="practice-grid">{expertiseAreas.map(area => <article className="practice-card" key={area.slug}><div className="card-top"><span>{area.number}</span><b>↗</b></div><h3>{area.title}</h3><p>{area.short}</p><a className="card-link" href={`/expertise/${area.slug}`}>Read more <span>→</span></a></article>)}</div></section>
    <section className="expertise-cta section-pad"><div className="section-number">NOT SURE WHERE TO START?</div><h2>Tell us what<br /><i>you are navigating.</i></h2><p>We will connect you with the right senior lawyer for your matter.</p><a className="button gold" href="/contact">Request a consultation <span>→</span></a></section><SiteFooter /></main>;
}
