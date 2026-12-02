import Link from 'next/link';
import ResponsiveImage from '../../components/ResponsiveImage';
import ClosingSection from '../../components/ClosingSection';
import { events } from '../../data/content';
import { Arrow } from '../../components/Icons';

export const metadata = { title: 'Workshops & events', description: 'Workshops, sound healing, meditation, movement and creative gatherings at La Tribu Bali.' };

export default function WorkshopsPage() {
  return <><div className="events-page-grid"><aside className="events-page-aside"><h1>Workshops & events</h1><p>Movement, meditation, sound and craft in a space made for exploration.</p><ResponsiveImage name="ceremony" alt="Ceremonial objects used in a La Tribu gathering" sizes="(max-width: 800px) 100vw, 35vw" /></aside><section className="event-ledger" aria-label="Upcoming events" tabIndex={0}>{events.map(([date, name, host]) => <article className="event-ledger-row" key={name}><time>{date}</time><div><h2>{name}</h2><p>{host}</p></div><Link className="button button-outline" href={`/book?class=${encodeURIComponent(name)}`} prefetch={false}>Ask about this event<Arrow /></Link></article>)}</section></div>
    <ClosingSection title="Try something for the first time" text="Ask about an upcoming workshop or bring your idea to the tribe. Events cannot be rescheduled or refunded." image="dance" href="/contact" label="Start a conversation" tone="linen" alt="Two dancers sharing a movement practice at La Tribu" />
  </>;
}
