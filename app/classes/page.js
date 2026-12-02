import Link from 'next/link';
import ResponsiveImage from '../../components/ResponsiveImage';
import ClosingSection from '../../components/ClosingSection';
import { classGroups } from '../../data/content';

export const metadata = { title: 'Yoga, dance & movement classes', description: 'Explore yoga, dance, mobility, calisthenics, capoeira and aerial silks in Uluwatu.' };

export default function ClassesPage() {
  return <>{classGroups.map((group, groupIndex) => <section className="class-chapter" id={group.id} key={group.id}><div className="class-chapter-media"><ResponsiveImage name={group.image} alt={`${group.title} practice at La Tribu Bali`} sizes="(max-width: 800px) 100vw, 45vw" /></div><div className="class-chapter-copy">{groupIndex === 0 ? <h1>{group.title}</h1> : <h2>{group.title}</h2>}<p>{group.intro}</p><div className="class-list" role="region" tabIndex={0} aria-label={`${group.title} descriptions`}>{group.classes.map(([name, description], index) => <details key={name} open={index === 0}><summary>{name}</summary><p>{description}</p></details>)}</div><Link className="button button-dark" href="/schedule" prefetch={false}>Find a class</Link></div></section>)}
    <ClosingSection title="Not sure where to begin?" text="Tell us what you want to explore and we’ll help you find a suitable class." image="community" href="/contact" label="Ask La Tribu" alt="The arched entrance to La Tribu’s shala" />
  </>;
}
