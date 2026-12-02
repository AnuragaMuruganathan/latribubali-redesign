export function Arrow({ direction = 'right' }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={`icon arrow-${direction}`}><path d={direction === 'down' ? 'M12 4v16m-6-6 6 6 6-6' : 'M4 12h16m-6-6 6 6-6 6'} /></svg>;
}

export function MenuIcon({ open = false }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="icon">{open ? <path d="m5 5 14 14M19 5 5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>;
}

const paths = {
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  facebook: <path d="M14 8h3V4h-3c-3 0-4 2-4 4v3H7v4h3v5h4v-5h3l1-4h-4V8.5c0-.3.2-.5.5-.5H14Z" />,
  whatsapp: <><path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4A8 8 0 1 1 20 11.6Z" /><path d="M8.2 8.1c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4-.1.6.6 1.2 1.6 2.2 2.8 2.8.2.1.4.1.6-.1l.7-.8c.2-.2.4-.3.7-.2l1.8.9c.3.1.4.3.4.5 0 .8-.4 1.5-1.1 1.8-.6.3-1.4.4-2.1.2-3.4-.9-6.4-3.8-7.3-7.2-.2-.7-.1-1.5.4-2.1Z" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m3 7 9 6 9-6" /></>,
  phone: <path d="M7 3H4.5C3.7 3 3 3.7 3.1 4.5c.7 8.9 7.5 15.7 16.4 16.4.8.1 1.5-.6 1.5-1.4V17l-4-1-1.5 2c-4.4-1.5-8-5.1-9.5-9.5L8 7 7 3Z" />,
  map: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
};

export function SocialIcon({ name }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="icon">{paths[name]}</svg>;
}
