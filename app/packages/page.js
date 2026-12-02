import Link from 'next/link';
import ResponsiveImage from '../../components/ResponsiveImage';
import ClosingSection from '../../components/ClosingSection';
import { packages } from '../../data/content';
import { Arrow } from '../../components/Icons';

export const metadata = { title: 'Class packages', description: 'Single classes, class passes and unlimited Yoga + Movement at La Tribu Bali.' };

export default function PackagesPage() {
  return <><section className="packages-page" aria-label="Class package prices"><div className="packages-visual"><ResponsiveImage name="contact" alt="Natural texture from La Tribu’s original visual collection" sizes="(max-width: 800px) 100vw, 35vw" /></div><div className="package-catalogue" tabIndex={0}><div className="package-catalogue-head"><h1>Practice at your pace</h1><p>Drop in for one class or choose a pass. Prices are in Indonesian rupiah.</p></div>{packages.map((item) => <article className="package-detail" key={item.name}><h2>{item.name}</h2><p>{item.note}</p><div className="package-prices">{item.prices.map(([name, price]) => <p key={name}><span>{name}</span><strong>{price}</strong></p>)}</div><Link className="button button-dark" href={`/book?class=${encodeURIComponent(item.name)}`} prefetch={false}>Choose this pass<Arrow /></Link></article>)}</div></section>
    <section className="package-terms"><h2>Good to know</h2><div><ul><li>Silks 5 and 10 class passes are valid for 3 months.</li><li>Yoga + Movement 5 and 10 class passes are valid for 2 months; kids’ passes last 3 months.</li><li>Passes and memberships are personal and cannot be transferred.</li><li>Yoga + Movement classes can be rescheduled up to 4 hours before class.</li><li>Workshops and events cannot be rescheduled or refunded.</li></ul><Link className="button button-dark" href="/book" prefetch={false}>Ask about a pass<Arrow /></Link></div><div className="terms-photo arch-frame"><ResponsiveImage name="community" alt="La Tribu’s shala in Uluwatu" sizes="(max-width: 800px) 100vw, 35vw" /></div></section>
    <ClosingSection title="Make movement a ritual" text="Choose your pass, then contact La Tribu to confirm the right option for your practice." image="yoga-class" href="/book" label="Choose your pass" tone="paper" alt="Yoga inside the arched La Tribu shala" />
  </>;
}
