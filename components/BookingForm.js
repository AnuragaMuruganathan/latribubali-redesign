'use client';

import { useState } from 'react';
import { classGroups, contact, events, packages } from '../data/content';

const options = [
  ...classGroups.flatMap((group) => group.classes.map(([name]) => name)),
  ...events.map(([, name]) => name),
  ...packages.map((item) => item.name),
  'Yinyasa 50h YTT',
  'Yama retreat',
  'Private class',
];

export default function BookingForm({ initialClass = '', initialDay = '', initialTime = '' }) {
  const [selection, setSelection] = useState(initialClass || 'Vinyasa yoga');
  const [day, setDay] = useState(initialDay);
  const [time, setTime] = useState(initialTime);
  const [status, setStatus] = useState('');
  const allOptions = selection && !options.includes(selection) ? [selection, ...options] : options;

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const lines = [
      'Hello La Tribu, I would like to ask about a place.',
      `Name: ${form.get('name')}`,
      `Email: ${form.get('email') || 'Not provided'}`,
      `Class or experience: ${selection}`,
      day && `Day: ${day}`,
      time && `Time: ${time}`,
      form.get('message') && `Message: ${form.get('message')}`,
    ].filter(Boolean);
    setStatus('Opening WhatsApp. Your request is not confirmed until La Tribu replies.');
    const url = `https://wa.me/${contact.phoneHref.replace('+', '')}?text=${encodeURIComponent(lines.join('\n'))}`;
    const popup = window.open(url, '_blank', 'noopener,noreferrer');
    if (!popup) window.location.href = url;
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="field"><label htmlFor="book-name">Your name</label><input id="book-name" name="name" type="text" autoComplete="name" required /></div>
      <div className="field"><label htmlFor="book-email">Email <span>(optional)</span></label><input id="book-email" name="email" type="email" autoComplete="email" spellCheck={false} /></div>
      <div className="field field-full"><label htmlFor="book-class">Class or experience</label><select id="book-class" name="class" value={selection} onChange={(event) => setSelection(event.target.value)}>{allOptions.map((name) => <option key={name} value={name}>{name}</option>)}</select></div>
      <div className="field"><label htmlFor="book-day">Preferred day <span>(optional)</span></label><input id="book-day" name="day" value={day} onChange={(event) => setDay(event.target.value)} placeholder="e.g. Monday" /></div>
      <div className="field"><label htmlFor="book-time">Preferred time <span>(optional)</span></label><input id="book-time" name="time" value={time} onChange={(event) => setTime(event.target.value)} placeholder="e.g. 9:00 AM" /></div>
      <div className="field field-full"><label htmlFor="book-message">Anything we should know? <span>(optional)</span></label><textarea id="book-message" name="message" rows="3" /></div>
      <div className="form-action field-full"><button className="button button-dark" type="submit">Request in WhatsApp</button><p>WhatsApp opens with your details. Your place is confirmed only when La Tribu replies.</p></div>
      <p className="sr-only" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
