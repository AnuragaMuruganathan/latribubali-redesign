import ContactForm from '../../components/ContactForm';
import ResponsiveImage from '../../components/ResponsiveImage';
import { contact, whatsappLink } from '../../data/content';
import { SocialIcon } from '../../components/Icons';

export const metadata = { title: 'Contact & visit', description: 'Contact La Tribu Bali or visit the shala in Pecatu, Uluwatu.' };

export default function ContactPage() {
  return <section className="form-page final-section"><div className="form-page-intro"><h1>Let’s talk</h1><p>Ask about a class, a pass, an event or your first visit.</p><address>{contact.address}</address><div className="contact-methods"><a href={`mailto:${contact.email}`}><SocialIcon name="mail" />{contact.email}</a><a href={`tel:${contact.phoneHref}`}><SocialIcon name="phone" />{contact.phone}</a><a href={contact.maps} target="_blank" rel="noreferrer"><SocialIcon name="map" />Open in Google Maps</a><a href={whatsappLink('Hello La Tribu, I have a question.')} target="_blank" rel="noreferrer"><SocialIcon name="whatsapp" />Chat on WhatsApp</a></div><div className="form-intro-art arch-frame"><ResponsiveImage name="community" alt="The arched La Tribu shala in Uluwatu" sizes="(max-width: 800px) 100vw, 40vw" /></div></div><div className="form-panel"><ContactForm /><div className="form-panel-art"><ResponsiveImage name="contact" alt="" sizes="(max-width: 800px) 100vw, 50vw" /></div></div></section>;
}
