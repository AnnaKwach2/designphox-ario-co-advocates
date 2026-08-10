"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll(
      ".statement > *, .section-heading, .practice-card, .lawyer, .team-profile, .contact-copy, .contact-panel, .contact-form, .expertise-overview > *, .service-list > div, .matter-section > *, .matter-list > div, .expertise-cta > *, .footer-grid > *"
    ));

    targets.forEach((target, index) => {
      target.classList.add("reveal-target");
      const element = target as HTMLElement;
      if (target.matches(".practice-card, .lawyer, .team-profile")) element.classList.add("reveal-pop");
      else if (target.matches(".service-list > div, .matter-list > div")) element.classList.add("reveal-line");
      else if (target.matches(".contact-copy, .contact-panel, .expertise-overview > :first-child, .matter-section > :first-child")) element.classList.add("reveal-left");
      else if (target.matches(".contact-form, .expertise-overview > :last-child, .matter-section > :last-child")) element.classList.add("reveal-right");
      else element.classList.add("reveal-fade");
      element.style.setProperty("--reveal-delay", `${Math.min(index % 3, 2) * 65}ms`);
    });

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -5%" });
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, []);
  return null;
}
