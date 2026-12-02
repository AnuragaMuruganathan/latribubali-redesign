'use client';

import { useState } from 'react';
import Link from 'next/link';
import { bookingLink, schedule } from '../data/content';
import { Arrow } from './Icons';

const days = Object.keys(schedule);

export default function ScheduleTabs({ compact = false }) {
  const [active, setActive] = useState('Monday');
  const entries = compact ? schedule[active].slice(0, 4) : schedule[active];

  function onKeyDown(event, index) {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % days.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + days.length) % days.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = days.length - 1;
    else return;
    event.preventDefault();
    setActive(days[next]);
    document.getElementById(`day-${days[next]}`)?.focus();
  }

  return (
    <div className={`schedule-widget ${compact ? 'is-compact' : ''}`}>
      <div className="day-tabs" role="tablist" aria-label="Choose a day">
        {days.map((day, index) => (
          <button key={day} id={`day-${day}`} type="button" role="tab" aria-selected={active === day} aria-controls="schedule-panel" tabIndex={active === day ? 0 : -1} onClick={() => setActive(day)} onKeyDown={(event) => onKeyDown(event, index)}>{day}</button>
        ))}
      </div>
      <div className="schedule-panel" id="schedule-panel" role="tabpanel" aria-labelledby={`day-${active}`} tabIndex={0}>
        {entries.map(([time, name, teacher]) => (
          <div className="schedule-row" key={`${active}-${time}-${name}`}>
            <div><h3>{name}</h3><p>{teacher}</p></div>
            <time>{time}</time>
            <Link href={bookingLink(name, active, time)} prefetch={false} aria-label={`Book ${name}, ${active}, ${time}`}>Book<Arrow /></Link>
          </div>
        ))}
      </div>
    </div>
  );
}
