import ScheduleTabs from '../../components/ScheduleTabs';
import ClosingSection from '../../components/ClosingSection';

export const metadata = { title: 'Weekly class schedule', description: 'View the La Tribu weekly adult class schedule and request a place.' };

export default function SchedulePage() {
  return <><section className="page-schedule" aria-label="Adult weekly schedule"><div className="schedule-heading"><h1>Weekly schedule</h1><p>Choose a day, find your practice and request a place.</p></div><p className="page-schedule-note">Confirm current availability and schedule changes with La Tribu.</p><ScheduleTabs /></section>
    <ClosingSection title="Already have a package?" text="Choose your class and send your request in WhatsApp. La Tribu will confirm your place." image="training-flow" href="/book" label="Request your class" tone="peach" alt="A student practising yoga at La Tribu" />
  </>;
}
