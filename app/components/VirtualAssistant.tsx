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
    <aside className="virtual-assistant" aria-label="Anne A. Wedah & Co virtual legal assistant">
      {open && <div className="assistant-panel" ref={panelRef} tabIndex={-1}>
        <div className="assistant-head"><div className="assistant-avatar" aria-hidden="true">WA</div><div><strong>Virtual Legal Assistant</strong><span>Anne A. Wedah &amp; Co Advocates</span></div><button type="button" onClick={close} aria-label="Close virtual assistant">×</button></div>
        <div className="assistant-body">
          {view === "home" && <><p className="assistant-message">Welcome. How may we guide you today?</p><div className="assistant-options"><button type="button" onClick={() => setView("services")}>Find a legal service <span>→</span></button><button type="button" onClick={() => setView("consultation")}>Request a consultation <span>→</span></button><button type="button" onClick={() => setView("office")}>Office and contacts <span>→</span></button></div></>}
          {view === "services" && <><p className="assistant-message">Select the area that best matches your enquiry.</p><div className="assistant-links"><a href="/expertise/succession-family-law">Succession &amp; Family Law</a><a href="/expertise/property-conveyancing">Property &amp; Conveyancing</a><a href="/expertise/litigation-dispute-resolution">Litigation &amp; Dispute Resolution</a><a href="/expertise/commercial-business-law">Commercial &amp; Business Law</a><a href="/expertise">View all expertise</a></div><button className="assistant-back" type="button" onClick={() => setView("home")}>← Back</button></>}
          {view === "consultation" && <><p className="assistant-message">Speak with our team or send a confidential enquiry.</p><div className="assistant-actions"><a href="tel:+254202736999">Call +254 20 2736999</a><a href="tel:+254728652692">Call +254 728 652692</a><a className="primary" href="/contact">Open consultation form</a></div><button className="assistant-back" type="button" onClick={() => setView("home")}>← Back</button></>}
          {view === "office" && <><p className="assistant-message">2nd Floor, Bishops Garden Towers, 1st Ngong Avenue, Nairobi, Kenya. Open Monday to Friday, 8:00 AM–5:00 PM.</p><div className="assistant-actions"><a href="https://maps.google.com/?q=Bishops+Garden+Towers+1st+Ngong+Avenue+Nairobi" target="_blank" rel="noreferrer">Open in Google Maps</a><a href="tel:+254202736999">Call our office</a></div><button className="assistant-back" type="button" onClick={() => setView("home")}>← Back</button></>}
        </div>
        <p className="assistant-disclaimer">General information only. This assistant does not provide legal advice or create an advocate-client relationship.</p>
      </div>}
      <button className="assistant-toggle" type="button" aria-expanded={open} aria-label={open ? "Close virtual legal assistant" : "Open virtual legal assistant"} onClick={() => setOpen(!open)}><span className="assistant-toggle-mark">WA</span><span className="assistant-toggle-label">How can we help?</span></button>
    </aside>
  );
}
