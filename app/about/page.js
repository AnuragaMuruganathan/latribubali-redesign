import ResponsiveImage from '../../components/ResponsiveImage';
import ClosingSection from '../../components/ClosingSection';

export const metadata = { title: 'Our story', description: 'Meet La Tribu: a Spanish soul, a Balinese heart and a community built through movement.' };

export default function AboutPage() {
  return <><section className="about-story"><div className="about-story-copy"><h1>The tribe behind the practice</h1><p>La Tribu means “The Tribe” in Spanish. One of us is Spanish born and raised; the other has Latino roots and speaks the language perfectly.</p><p>Our souls carry Spain, but our hearts belong to Bali. La Tribu brings those parts of our essence together.</p></div><div className="about-story-media"><ResponsiveImage name="community" alt="La Tribu’s thatched shala and tropical garden in Uluwatu" sizes="(max-width: 800px) 100vw, 50vw" /></div></section>
    <section className="about-duality"><div><h2>We’re the sun<br />and the moon</h2><p>Strength and softness. Power and elegance. Traditional and modern. We welcome every expression of movement, exactly as you are.</p><p>Falling is part of the process. No one was born mastering a discipline.</p></div><div className="about-duality-photos"><ResponsiveImage name="movement" alt="Sun and moon body art from La Tribu’s original collection" sizes="(max-width: 800px) 50vw, 25vw" /><ResponsiveImage name="workshop" alt="A quiet sculptural detail inside La Tribu’s shala" sizes="(max-width: 800px) 50vw, 25vw" /></div></section>
    <ClosingSection title="Your practice has a place here" text="Visit the shala, move with us and become part of the tribe." image="dance" href="/contact" label="Plan your visit" tone="peach" alt="Shared movement practice at La Tribu" />
  </>;
}
