import Link from 'next/link';
import ResponsiveImage from './ResponsiveImage';
import { Arrow } from './Icons';

export default function ClosingSection({ title, text, image = 'community', href = '/contact', label = 'Talk to the tribe', tone = 'peach', alt }) {
  return (
    <section className={`closing-section final-section ${tone}`}>
      <div className="closing-copy" data-reveal>
        <h2>{title}</h2>
        <p>{text}</p>
        <Link className="button button-dark" href={href} prefetch={false}>{label}<Arrow /></Link>
      </div>
      <div className="closing-image arch-frame">
        <ResponsiveImage name={image} alt={alt || 'La Tribu Bali'} sizes="(max-width: 800px) 100vw, 45vw" />
      </div>
    </section>
  );
}
