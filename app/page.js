import { SITE, CLUSTERS, STATS, FEATURES, JOIN_STEPS, FAQS } from '../lib/content';
import { Count, ClusterTabs, Accordion, Consent } from '../components/Interactive';

function Orbit() {
  return (
    <div className="orbit" aria-hidden="true">
      <div className="ring">
        {CLUSTERS.map((c, i) => {
          const a = -Math.PI / 2 + (i * Math.PI) / 2;
          return (
            <div
              key={c.slug}
              className="node"
              style={{ left: `calc(50% + ${(Math.cos(a) * 38).toFixed(2)}%)`, top: `calc(50% + ${(Math.sin(a) * 38).toFixed(2)}%)` }}
            >
              <span className="lbl">{c.short}</span>
            </div>
          );
        })}
      </div>
      <div className="core">SDASA</div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Since 1967</p>
            <h1>
              Welcome to <em>SDASA TOC</em>
            </h1>
            <p className="lead">Empowering members to reach their full potential and contribute meaningfully to society.</p>
            <div className="cta">
              <a className="btn primary" href="#clusters">Explore the clusters</a>
              <a className="btn ghost" href={SITE.joinUrl}>Become a member</a>
            </div>
          </div>
          <Orbit />
        </div>
      </section>

      <section className="stats">
        <div className="wrap stat-row">
          {STATS.map(([n, l]) => (
            <div key={l} className="stat">
              <b><Count to={n} /></b>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="section">
        <div className="wrap">
          <p className="kicker">About SDASA</p>
          <h2>Rooted in service, growing with purpose</h2>
          <p className="muted">
            Since our inception in 1967 as a religious, on-campus student society, we have grown from a small presence at the University of Zululand into a nationwide force across all provinces, with a presence in Eswatini, Lesotho and Botswana.
          </p>
          <div className="grid2" style={{ marginTop: 28 }}>
            <div className="card"><h3>Vision</h3><p className="muted">To be the leading organisation in the holistic advancement of society.</p></div>
            <div className="card"><h3>Mission</h3><p className="muted">To enable our members to reach their full potential in order to contribute meaningfully to society.</p></div>
          </div>
          <p className="small muted" style={{ marginTop: 20 }}>Core values: [to be added]</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">Why SDASA</p>
          <h2>Built for every stage of your journey</h2>
          {FEATURES.map((r, i) => (
            <div key={r.k} className={'feat' + (i % 2 ? ' rev' : '')}>
              <div className="feat-visual"><b>{r.k}</b></div>
              <div className="feat-copy">
                <p className="kicker">{r.kicker}</p>
                <h3>{r.title}</h3>
                <p className="tagline">{r.tag}</p>
                <p className="muted">{r.body}</p>
                <a className="btn ghost" href={`/clusters/${r.slug}`}>Explore</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="clusters" className="section alt">
        <div className="wrap">
          <p className="kicker">Our work</p>
          <h2>Four clusters, one purpose</h2>
          <ClusterTabs clusters={CLUSTERS} />
        </div>
      </section>

      <section id="how" className="section">
        <div className="wrap split">
          <div>
            <p className="kicker">How to join</p>
            <h2>Four steps to membership</h2>
            <p className="muted">Joining takes a few minutes. Open each step to see what happens next.</p>
            <a className="btn primary" href={SITE.joinUrl} style={{ marginTop: 12 }}>Become a member</a>
          </div>
          <Accordion items={JOIN_STEPS} />
        </div>
      </section>

      <section id="faq" className="section alt">
        <div className="wrap split">
          <div>
            <p className="kicker">FAQ</p>
            <h2>Questions, answered</h2>
            <p className="muted">Can’t find what you need? Talk to us and we will help.</p>
            <a className="btn ghost" href="#contact" style={{ marginTop: 12 }}>Talk to us</a>
          </div>
          <Accordion items={FAQS} />
        </div>
      </section>

      <section id="contact" className="section">
        <div className="wrap">
          <p className="kicker">Talk to us</p>
          <h2>We would love to hear from you</h2>
          <div className="contact-grid" style={{ marginTop: 28 }}>
            <div className="card">
              <h3>Call</h3>
              {SITE.phones.map((p) => <a key={p.href} className="contact-link" href={p.href}>{p.label}</a>)}
            </div>
            <div className="card">
              <h3>Email</h3>
              {SITE.emails.map((e) => <a key={e.href} className="contact-link" href={e.href}>{e.label}</a>)}
              <p className="small muted">Use Registration for conference bookings and exhibition booths.</p>
            </div>
            <div className="card">
              <h3>Conference venue</h3>
              <p className="muted">{SITE.venue}</p>
              <p className="small muted">Venue to be confirmed for this year.</p>
            </div>
          </div>
          <div className="social">
            {SITE.social.map((s) => <a key={s.href} className="btn ghost" href={s.href}>{s.label}</a>)}
          </div>
        </div>
      </section>

      <Consent />
    </main>
  );
}
