import Link from 'next/link';
import { Arrow } from './Icons';

export default function PageIntro({ title, children, action, actionHref = '/book' }) {
  return (
    <section className="page-intro">
      <div className="shell page-intro-inner">
        <h1>{title}</h1>
        {children && <div className="page-intro-copy">{children}</div>}
        {action && <Link className="button button-outline" href={actionHref} prefetch={false}>{action}<Arrow /></Link>}
      </div>
    </section>
  );
}
