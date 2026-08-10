import Image from "next/image";
import { expertiseAreas } from "./expertise-data";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { HomeContactForm } from "./components/HomeContactForm";

const lawyers = [
  { image: "/team/amara-mwangi.webp", name: "Amara Mwangi", role: "Managing Partner", focus: "Commercial & Business Law" },
  { image: "/team/steve-otieno.webp", name: "Steve Otieno", role: "Senior Partner", focus: "Litigation & Dispute Resolution" },
  { image: "/team/frida-wanjala.webp", name: "Frida Wanjala", role: "Partner", focus: "Succession, Family & Property" },
];

export default function Home() {
  return (
    <main id="top">
      <div className="noise" aria-hidden="true" />
      <SiteHeader />
      <section className="hero" id="home">
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-copy">
          <div className="eyebrow"><span /> Nairobi · Kenya</div>
          <h1>Clarity for<span className="hero-headline-line"><i>decisive</i> moments.</span></h1>
          <p>Anne A. Wedah &amp; Co Advocates provides practical legal support in family and succession matters, property, business law, and complex civil or criminal litigation.</p>
          <div className="hero-actions"><a className="button gold" href="#contact">Start a conversation <span>→</span></a><a className="text-link" href="#expertise">Explore our expertise <span>↓</span></a></div>
        </div>
        <div className="justice-object" aria-hidden="true"><div className="halo" /><div className="beam"><span className="chain left" /><span className="chain right" /></div><div className="pillar"><span /></div><div className="scale scale-left" /><div className="scale scale-right" /></div>
        <div className="hero-foot"><span>Broad legal coverage</span><i /> <span>Local knowledge</span><i /> <span>Practical guidance</span></div>
      </section>

      <section className="statement section-pad">
        <div className="section-number">01 — OUR APPROACH</div>
        <div className="statement-copy"><h2>Legal guidance<br /><i>for real life.</i></h2><div><p>Based in Nairobi, the firm serves individuals, families and businesses with clear advice, careful preparation and a practical focus on resolving each client&apos;s legal needs.</p><a className="line-link" href="/our-team">How we work <span>↗</span></a></div></div>
        <div className="metrics"><div><strong>04</strong><span>Core legal<br />practice areas</span></div><div><strong>5</strong><span>Business days<br />open each week</span></div><div><strong>2nd</strong><span>Bishops Garden Towers<br />office floor</span></div></div>
      </section>

      <section className="expertise section-pad" id="expertise">
        <div className="section-heading"><div><div className="section-number">02 — EXPERTISE</div><h2>Built for<br /><i>complexity.</i></h2></div><p>Family, property, litigation and business counsel shaped around each client&apos;s circumstances and objectives.</p></div>
        <div className="practice-grid">{expertiseAreas.map((area) => <article className="practice-card" key={area.slug}><div className="card-top"><span>{area.number}</span><b>↗</b></div><h3>{area.title}</h3><p>{area.short}</p><a className="card-link" href={`/expertise/${area.slug}`}>Read more <span>→</span></a></article>)}</div>
      </section>

      <section className="team section-pad" id="team">
        <div className="team-intro"><div className="section-number">03 — OUR PEOPLE</div><h2>Capable minds.<br /><i>Practical focus.</i></h2><p>Demo lawyer profiles illustrating how the firm&apos;s expertise can be presented to prospective clients.</p><a className="line-link" href="/our-team">Meet the firm <span>→</span></a></div>
        <div className="lawyer-list">{lawyers.map((lawyer, index) => <article className="lawyer" key={lawyer.name}><div className="portrait"><Image src={lawyer.image} alt={`${lawyer.name}, ${lawyer.role} — demo profile`} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 33vw, 22vw" /><small>0{index + 1}</small></div><div className="lawyer-copy"><h3>{lawyer.name}</h3><p>{lawyer.role}</p><span>{lawyer.focus}</span></div></article>)}</div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-copy"><div className="section-number">04 — CONTACT</div><h2>Let&apos;s discuss<br /><i>what matters.</i></h2><p>Your enquiry will be handled with complete discretion. The office is open Monday to Friday, 8:00 AM to 5:00 PM.</p><div className="contact-details"><div><span>TELEPHONE</span><a href="tel:+254202736999">+254 20 2736999</a><br /><a href="tel:+254728652692">+254 728 652692</a><br /><a href="tel:+254722734375">+254 722 734375</a></div><div><span>OFFICE</span><p>2nd Floor, Bishops Garden Towers<br />1st Ngong Avenue, Nairobi, Kenya</p></div></div></div>
        <HomeContactForm />
      </section>
      <SiteFooter />
    </main>
  );
}
