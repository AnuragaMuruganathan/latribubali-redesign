import Link from 'next/link';
import ResponsiveImage from '../components/ResponsiveImage';
import ScheduleTabs from '../components/ScheduleTabs';
import { Arrow, SocialIcon } from '../components/Icons';
import { classGroups, contact, events, packages, whatsappLink } from '../data/content';

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <h1 id="home-title">The art of<br />movement</h1>
          <p>A playground for adults in Uluwatu, Bali. Rediscover yoga, dance and movement with curiosity, courage and joy.</p>
          <div className="button-row"><Link className="button button-dark" href="/classes" prefetch={false}>Explore classes<Arrow /></Link><Link className="button button-outline" href="/schedule" prefetch={false}>View schedule</Link></div>
        </div>
        <div className="hero-media arch-frame">
          <ResponsiveImage name="community" alt="La Tribu’s distinctive arched shala and thatched roof in Uluwatu" priority sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
      </section>

      <section className="home-panel movement-section" id="movement">
        <div className="section-top" data-reveal><h2>Find what moves you</h2><p>Traditional practice meets modern expression. Choose a strong flow, a slow pause, or something completely new.</p><Link className="text-link" href="/classes" prefetch={false}>All classes<Arrow /></Link></div>
        <div className="movement-grid">
          {classGroups.map((group, index) => (
            <Link href={`/classes#${group.id}`} prefetch={false} className={`movement-card ${index === 0 ? 'featured' : ''}`} key={group.id}>
              <div className="movement-media"><ResponsiveImage name={group.image} alt={`${group.title} at La Tribu Bali`} sizes="(max-width: 800px) 100vw, 45vw" /></div>
              <div className="movement-card-copy"><h3>{group.title}</h3><p>{group.intro}</p><span className="text-link">Explore {group.title.toLowerCase()}<Arrow /></span></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-panel schedule-section" id="schedule-preview">
        <div className="section-top" data-reveal><h2>Your week, in motion</h2><p>Start with a morning flow, build strength at midday, or slow down with yin.</p><Link className="text-link" href="/schedule" prefetch={false}>Full schedule<Arrow /></Link></div>
        <div className="schedule-home-grid">
          <ScheduleTabs compact />
          <div className="schedule-photo arch-frame"><ResponsiveImage name="training-flow" alt="A La Tribu student moving through a heart-opening yoga practice" sizes="(max-width: 800px) 100vw, 28vw" /></div>
        </div>
      </section>

      <section className="home-panel events-section" id="events-preview">
        <div className="events-photo"><ResponsiveImage name="ceremony" alt="A ceremonial shell and palo santo from a La Tribu gathering" sizes="(max-width: 800px) 100vw, 42vw" /></div>
        <div className="events-content" data-reveal><h2>Make room for wonder</h2><p>Workshops and gatherings for deeper practice, shared creativity and new firsts.</p>
          <div className="event-preview-list">{events.slice(0, 4).map(([date, name, host]) => <div className="event-preview" key={name}><time>{date}</time><div><h3>{name}</h3><p>{host}</p></div><Link href={`/book?class=${encodeURIComponent(name)}`} prefetch={false} aria-label={`Ask about ${name}`}><Arrow /></Link></div>)}</div>
          <Link className="button button-dark" href="/workshops" prefetch={false}>See all events<Arrow /></Link>
        </div>
      </section>

      <section className="home-panel packages-section" id="packages-preview">
        <div className="section-top" data-reveal><h2>Practice, your way</h2><p>Drop in once or make movement part of your Bali rhythm.</p><Link className="text-link" href="/packages" prefetch={false}>Pass details<Arrow /></Link></div>
        <div className="package-home-grid"><div className="package-ledger">{packages.map((item) => <Link href={`/book?class=${encodeURIComponent(item.name)}`} prefetch={false} key={item.name} className="package-row"><h3>{item.name}</h3><p>{item.note}</p><strong>{item.prices[0][1]}</strong><Arrow /></Link>)}</div><div className="package-texture"><ResponsiveImage name="contact" alt="Natural texture from La Tribu’s original visual collection" sizes="(max-width: 800px) 100vw, 35vw" /></div></div>
      </section>

      <section className="home-panel manifesto-section" id="manifesto">
        <div className="manifesto-copy" data-reveal><h2>You are art,<br />exactly as you are</h2><p>At the beginning of each day you are given a white canvas. Take the chance, seek the thrill and have the courage to fall over.</p><p>Use your body with the curiosity of a child. Find what moves you.</p><Link className="button button-outline" href="/about" prefetch={false}>Our story<Arrow /></Link></div>
        <div className="manifesto-photos"><div className="arch-frame"><ResponsiveImage name="movement" alt="Sun and moon tattoo from La Tribu’s original art collection" sizes="(max-width: 800px) 50vw, 25vw" /></div><div><ResponsiveImage name="workshop" alt="A sculptural detail inside La Tribu’s shala" sizes="(max-width: 800px) 50vw, 25vw" /></div></div>
      </section>

      <section className="contact-panel final-section" id="contact">
        <div className="contact-home-copy" data-reveal><h2>Come as you are</h2><p>Step into the shala, meet the community and find your practice.</p><address>{contact.address}</address><div className="contact-methods"><a href={`mailto:${contact.email}`}><SocialIcon name="mail" />{contact.email}</a><a href={`tel:${contact.phoneHref}`}><SocialIcon name="phone" />{contact.phone}</a></div><div className="button-row"><a className="button button-dark" href={whatsappLink('Hello La Tribu, I would like to visit the studio.')} target="_blank" rel="noreferrer">Chat on WhatsApp<Arrow /></a><a className="button button-outline" href={contact.maps} target="_blank" rel="noreferrer">Open in Maps</a></div></div>
        <div className="contact-home-photo"><ResponsiveImage name="yoga-class" alt="A yoga student inside La Tribu’s light-filled arched shala" sizes="(max-width: 800px) 100vw, 50vw" /></div>
      </section>
    </div>
  );
}
