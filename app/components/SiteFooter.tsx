/* eslint-disable @next/next/no-html-link-for-pages -- full-page navigation avoids a vinext client-router runtime failure */
import { expertiseAreas } from "../expertise-data";
import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <a className="brand wedah-brand footer-wedah-brand" href="/#home" aria-label="Wedah & Co Advocates home"><Image src="/wedah-logo.png" alt="Wedah & Co Advocates" width={58} height={58} /><span className="wedah-wordmark"><strong>Wedah &amp; Co</strong><small>Advocates</small></span></a>
          <p>Practical legal counsel for businesses,<br />families and private clients in Kenya.</p>
          <div className="socials" aria-label="Social media links">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook demo link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-9h3l.5-3.5h-3.5V7.25c0-1.02.28-1.71 1.75-1.71H17V2.4c-.3-.04-1.35-.13-2.57-.13-2.55 0-4.3 1.56-4.3 4.42V9.5H7.25V13h2.88v9h3.37Z" /></svg></a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram demo link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.7 2h8.6A5.71 5.71 0 0 1 22 7.7v8.6a5.71 5.71 0 0 1-5.7 5.7H7.7A5.71 5.71 0 0 1 2 16.3V7.7A5.71 5.71 0 0 1 7.7 2Zm-.2 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" /></svg></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn demo link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.34 7.5A2.17 2.17 0 1 1 5.34 3a2.17 2.17 0 0 1 0 4.5ZM3.5 8.75h3.68V21H3.5V8.75Zm5.68 0h3.53v1.68h.05c.49-.93 1.69-1.91 3.48-1.91 3.72 0 4.41 2.45 4.41 5.64V21h-3.68v-6.06c0-1.45-.03-3.31-2.02-3.31-2.02 0-2.33 1.58-2.33 3.2V21H9.18V8.75Z" /></svg></a>
            <a href="https://x.com/" target="_blank" rel="noreferrer" aria-label="X demo link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.39L6.48 22H3.36l7.26-8.3L2.98 2h6.4l4.42 5.84L18.9 2Zm-1.09 17.84h1.72L8.44 4.05H6.59l11.22 15.79Z" /></svg></a>
          </div>
        </div>
        <div className="footer-column"><h3>Explore</h3><a href="/">Home</a><a href="/expertise">Expertise</a><a href="/our-team">Our team</a><a href="/contact">Consultation</a></div>
        <div className="footer-column"><h3>Expertise</h3>{expertiseAreas.map(area => <a key={area.slug} href={`/expertise/${area.slug}`}>{area.title}</a>)}</div>
        <div className="footer-column footer-contact">
          <h3>Have a question?</h3>
          <a href="https://maps.google.com/?q=Bishops+Garden+Towers+1st+Ngong+Avenue+Nairobi" target="_blank" rel="noreferrer"><span className="contact-icon">◆</span><span>2nd Floor, Bishops Garden Towers<br />1st Ngong Avenue, Nairobi, Kenya</span></a>
          <a href="tel:+254202736999"><span className="contact-icon">☎</span><span>+254 20 2736999</span></a>
          <a href="tel:+254728652692"><span className="contact-icon">☎</span><span>+254 728 652692</span></a>
          <a href="/contact"><span className="contact-icon">@</span><span>Email enquiries via consultation form</span></a>
          <span className="domain-placeholder">P.O. Box 53013–00200<br />City Square, Nairobi, Kenya</span>
        </div>
      </div>
      {/* Permanent demo disclosure: preserve this exact message during all client customizations. */}
      <p className="footer-disclaimer">This website is a DesignPhox demonstration created to showcase modern website design for Kenyan law firms.</p>
      <div className="footer-bottom"><span>Copyright © 2026. Anne A. Wedah &amp; Co Advocates. Design By <a href="https://designphox.com" target="_blank" rel="noreferrer">DesignPhox</a>.</span><span>Nairobi · Kenya</span><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}
