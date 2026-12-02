import Link from 'next/link';
import { Arrow } from '../components/Icons';

export default function NotFound() {
  return <section className="not-found final-section"><h1>This path ends here</h1><p>Return to the studio or find your next class.</p><div className="button-row"><Link className="button button-dark" href="/" prefetch={false}>Back to home<Arrow /></Link><Link className="button button-outline" href="/schedule" prefetch={false}>View schedule</Link></div></section>;
}
