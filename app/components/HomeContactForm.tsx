"use client";

import { FormEvent, useState } from "react";

export function HomeContactForm() {
  const [sent, setSent] = useState(false);

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <form className="contact-form" onSubmit={submitForm}>
      <div className="field-row">
        <label>First name<input name="firstName" required autoComplete="given-name" /></label>
        <label>Last name<input name="lastName" required autoComplete="family-name" /></label>
      </div>
      <label>Email address<input name="email" type="email" required autoComplete="email" /></label>
      <label>How can we help?<textarea name="message" rows={3} required /></label>
      <label className="checkbox"><input type="checkbox" required /><span>I understand that submitting this form does not create an advocate-client relationship.</span></label>
      <button className="button gold" type="submit">Send confidential enquiry <span>→</span></button>
      {sent && <p className="success" role="status">Thank you. Your confidential enquiry has been received.</p>}
    </form>
  );
}
