import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CLUSTERS, SITE } from '../../../lib/content';

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }) {
  const c = CLUSTERS.find((x) => x.slug === params.slug);
  return { title: c ? c.name : 'Cluster not found' };
}

export default function ClusterPage({ params }) {
  const c = CLUSTERS.find((x) => x.slug === params.slug);
  if (!c) notFound();
  return (
    <main className="section">
      <div className="wrap">
        <p className="kicker">{c.tag}</p>
        <h1>{c.name}</h1>
        <p className="lead muted">{c.summary}</p>
        <ul className="checks" style={{ marginTop: 28 }}>
          {c.items.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="cta" style={{ marginTop: 36 }}>
          <a className="btn primary" href={SITE.joinUrl}>Join the {c.name}</a>
          <Link className="btn ghost" href="/#clusters">All clusters</Link>
        </div>
      </div>
    </main>
  );
}
