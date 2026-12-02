import legal from '../../data/legal.json';
import ClosingSection from '../../components/ClosingSection';

export const metadata = { title: 'Legal information', description: 'La Tribu Bali privacy, terms, legal information and studio waiver.' };

export default function LegalPage() {
  return <><section className="legal-home" id="legal-home"><div><h1>Legal information</h1><p>Choose a document to read the original terms, privacy details and studio waiver.</p></div><nav className="legal-nav" aria-label="Legal documents">{Object.entries(legal).map(([slug, doc]) => <a href={`#${slug}`} key={slug}>{doc.title}</a>)}</nav></section>{Object.entries(legal).map(([slug, doc]) => <section className={`legal-document ${doc.lines.length < 20 ? 'legal-document-short' : ''}`} id={slug} key={slug}><div className="legal-document-head"><h2>{doc.title}</h2><a href="#legal-home" className="text-link">All documents</a></div><div className="legal-scroll" tabIndex={0} role="region" aria-label={`${doc.title} document`}>{doc.lines.map((line, index) => <p key={`${slug}-${index}`}>{line}</p>)}</div></section>)}<ClosingSection title="Need clarification?" text="Contact La Tribu before your visit or booking if you have a question about these documents." image="community" href="/contact" label="Contact La Tribu" tone="linen" alt="La Tribu’s shala in Uluwatu" /></>;
}
