"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- full-page navigation avoids a vinext client-router runtime failure */

import { useEffect, useRef, useState } from "react";

type View = "home" | "services" | "consultation" | "office";

export function VirtualAssistant() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<View>("home");
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (open) panelRef.current?.focus(); }, [open]);
  const close = () => setOpen(false);
  return (
    <aside className="virtual-assistant" aria-label="Ario & Co virtual legal assistant">
      {open && <div className="assistant-panel" ref={panelRef} tabIndex={-1}>
        <div className="assistant-head"><div className="assistant-avatar" aria-hidden="true">AA</div><div><strong>Virtual Legal Assistant</strong><span>Ario &amp; Co Advocates</span></div><button type="button" onClick={close} aria-label="Close virtual assistant">×</button></div>
        <div className="assistant-body">
          {view === "home" && <><p className="assistant-message">Welcome. How may we guide you today?</p><div className="assistant-options"><button type="button" onClick={() => setView("services")}>Find a legal service <span>→</span></button><button type="button" onClick={() => setView("consultation")}>Request a consultation <span>→</span></button><button type="button" onClick={() => setView("office")}>Office and contacts <span>→</span></button></div></>}
          {view === "services" && <><p className="assistant-message">Select the area that best matches your enquiry.</p><div className="assistant-links"><a href="/expertise/tax-law">Tax Law</a><a href="/expertise/family-law">Family Law</a><a href="/expertise/procurement-law">Procurement Law</a><a href="/expertise/commercial-civil-representation">Commercial &amp; Civil Representation</a><a href="/expertise">View all expertise</a></div><button className="assistant-back" type="button" onClick={() => setView("home")}>← Back</button></>}
          {view === "consultation" && <><p className="assistant-message">Speak with our team or send a confidential enquiry.</p><div className="assistant-actions"><a href="tel:+254722881485">Call +254 722 881485</a><a href="tel:+254734544062">Call +254 734 544062</a><a className="primary" href="/contact">Open consultation form</a></div><button className="assistant-back" type="button" onClick={() => setView("home")}>← Back</button></>}
          {view === "office" && <><p className="assistant-message">Off Elgeyo Marakwet Road, Hurlingham/Kilimani, Nairobi, Kenya. Open Monday to Friday, 9:00 AM–5:00 PM, excluding public holidays.</p><div className="assistant-actions"><a href="https://maps.google.com/?q=Elgeyo+Marakwet+Road+Hurlingham+Nairobi" target="_blank" rel="noreferrer">Open in Google Maps</a><a href="tel:+254722881485">Call our office</a></div><button className="assistant-back" type="button" onClick={() => setView("home")}>← Back</button></>}
        </div>
        <p className="assistant-disclaimer">General information only. This assistant does not provide legal advice or create an advocate-client relationship.</p>
      </div>}
      <button className="assistant-toggle" type="button" aria-expanded={open} aria-label={open ? "Close virtual legal assistant" : "Open virtual legal assistant"} onClick={() => setOpen(!open)}><span className="assistant-toggle-mark">AA</span><span className="assistant-toggle-label">How can we help?</span></button>
    </aside>
  );
}
