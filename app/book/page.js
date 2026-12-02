import BookingForm from '../../components/BookingForm';
import ResponsiveImage from '../../components/ResponsiveImage';

export const metadata = { title: 'Request a class', description: 'Send a class, package, event or training request to La Tribu Bali.' };

export default async function BookPage({ searchParams }) {
  const params = await searchParams;
  const value = (key) => typeof params[key] === 'string' ? params[key] : '';
  return <section className="form-page final-section"><div className="form-page-intro"><h1>Request your place</h1><p>Choose your class or experience. Your details are carried into a WhatsApp request so La Tribu can confirm availability.</p><p>No payment is taken on this page. Your place is not booked until the team replies.</p><div className="form-intro-art arch-frame"><ResponsiveImage name="ceremony" alt="Ceremonial objects from a La Tribu gathering" sizes="(max-width: 800px) 100vw, 40vw" /></div></div><div className="form-panel"><BookingForm initialClass={value('class')} initialDay={value('day')} initialTime={value('time')} /><div className="form-panel-art"><ResponsiveImage name="training-flow" alt="" sizes="(max-width: 800px) 100vw, 50vw" /></div></div></section>;
}
