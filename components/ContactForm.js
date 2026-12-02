'use client';

import { useState } from 'react';
import { contact } from '../data/content';

export default function ContactForm() {
  const [status, setStatus] = useState('');
  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Website enquiry from ${form.get('name')}`;
    const body = `Name: ${form.get('name')}\nEmail: ${form.get('email')}\n\n${form.get('message')}`;
    setStatus('Opening your email app. The message has not been sent yet.');
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  return (
    <form className="form contact-form" onSubmit={submit}>
      <div className="field field-full"><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" type="text" autoComplete="name" required /></div>
      <div className="field field-full"><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" spellCheck={false} required /></div>
      <div className="field field-full"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows="4" required /></div>
      <div className="form-action field-full"><button className="button button-dark" type="submit">Open email to send</button><p>Your email app opens with this message. Nothing is sent automatically.</p></div>
      <p className="sr-only" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
