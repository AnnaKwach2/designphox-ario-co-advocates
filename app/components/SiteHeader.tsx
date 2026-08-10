"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- full-page navigation avoids a vinext client-router runtime failure */

import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { expertiseAreas } from "../expertise-data";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expertiseOpen, setExpertiseOpen] = useState(false);
  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <header className="nav-shell">
      <a className="brand wedah-brand" href="/" aria-label="Wedah & Co Advocates home"><Image src="/wedah-logo.png" alt="Wedah & Co Advocates" width={48} height={48} priority /><span className="wedah-wordmark"><strong>Wedah &amp; Co</strong><small>Advocates</small></span></a>
      <button className="menu-button" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
      <nav className={open ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
        <a className={isActive("/") ? "active" : undefined} aria-current={isActive("/") ? "page" : undefined} href="/">Home</a>
        <div className={`${expertiseOpen ? "nav-item has-dropdown expanded" : "nav-item has-dropdown"}${isActive("/expertise") ? " active" : ""}`}>
          <a aria-current={isActive("/expertise") ? "page" : undefined} href="/expertise">Expertise</a>
          <button type="button" aria-label="Show expertise areas" aria-expanded={expertiseOpen} onClick={() => setExpertiseOpen(!expertiseOpen)}>⌄</button>
          <div className="expertise-dropdown">
            <span>Focused practice areas</span>
            {expertiseAreas.map(area => <a key={area.slug} href={`/expertise/${area.slug}`}><small>{area.number}</small>{area.title}<b>↗</b></a>)}
            <a className="all-expertise" href="/expertise">View all expertise <b>→</b></a>
          </div>
        </div>
        <a className={isActive("/our-team") ? "active" : undefined} aria-current={isActive("/our-team") ? "page" : undefined} href="/our-team">Our Team</a>
        <a className={isActive("/contact") ? "active" : undefined} aria-current={isActive("/contact") ? "page" : undefined} href="/contact">Contact</a>
      </nav>
      <a className="nav-cta" href="/contact">Private consultation <span>↗</span></a>
    </header>
  );
}
