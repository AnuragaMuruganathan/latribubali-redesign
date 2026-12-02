import Link from 'next/link';
import ResponsiveImage from '../../components/ResponsiveImage';
import ClosingSection from '../../components/ClosingSection';
import { trainingTopics } from '../../data/content';
import { Arrow } from '../../components/Icons';

export const metadata = { title: 'YTT & retreats', description: 'Yinyasa 50h YACEP teacher training and retreat enquiries at La Tribu Bali.' };

export default function TrainingPage() {
  return <><section className="training-main"><div className="training-photo"><ResponsiveImage name="training-flow" alt="Heart-opening yoga practice from La Tribu’s training collection" sizes="(max-width: 800px) 100vw, 50vw" /></div><div className="training-copy" tabIndex={0}><h1>Yinyasa 50h YTT</h1><p>Traditional Yin meets intuitive vinyasa: a 50-hour YACEP training for embodied, authentic teaching.</p><ul className="training-topics">{trainingTopics.map((topic) => <li key={topic}>{topic}</li>)}</ul><div className="training-price"><div><span>Early bird (until 17 Jan)</span><strong>IDR 9.800.000</strong></div><div><span>Regular price</span><strong>IDR 10.700.000</strong></div></div></div></section>
    <section className="training-inclusions"><div className="inclusions-copy"><h2>What’s included</h2><ul><li>50-hour YACEP certification in Yinyasa</li><li>Yinyasa manual and companion workbook</li><li>The Complete Guide to Yin Yoga by Bernie Clark</li><li>Ongoing support from your teacher</li><li>Accommodation and meals are not included</li></ul></div><div className="inclusions-photo arch-frame"><ResponsiveImage name="training-flow" alt="A yoga student practising a heart-opening pose" sizes="(max-width: 800px) 100vw, 45vw" /></div></section>
    <section className="retreat-band"><div><h2>Yama retreat</h2><p>Ask La Tribu about upcoming retreat dates, inclusions and availability.</p><Link className="button button-dark" href="/book?class=Yama%20retreat" prefetch={false}>Ask about the retreat<Arrow /></Link></div><div className="retreat-image arch-frame"><ResponsiveImage name="community" alt="La Tribu’s arched shala in Uluwatu" sizes="(max-width: 800px) 100vw, 45vw" /></div></section>
    <ClosingSection title="Find the teacher within" text="Ask about the next Yinyasa training and whether it is right for your practice." image="training-flow" href="/book?class=Yinyasa%2050h%20YTT" label="Ask about Yinyasa" tone="paper" alt="A La Tribu yoga student in a backbend" />
  </>;
}
