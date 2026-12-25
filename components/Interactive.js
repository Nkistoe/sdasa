'use client';

import { useState, useEffect } from 'react';
import { SITE } from '../lib/content';

export function Count({ to }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let id;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [to]);
  return <span>{n}</span>;
}

export function ClusterTabs({ clusters }) {
  const [i, setI] = useState(0);
  const c = clusters[i];
  return (
    <>
      <div className="tabs" role="tablist">
        {clusters.map((x, k) => (
          <button key={x.slug} role="tab" aria-selected={k === i} className={'tab' + (k === i ? ' on' : '')} onClick={() => setI(k)}>
            {x.name}
          </button>
        ))}
      </div>
      <div key={c.slug} className="panel" role="tabpanel">
        <div>
          <span className="tag">{c.tag}</span>
          <h3>{c.name}</h3>
          <p className="muted">{c.summary}</p>
          <a className="btn primary" href={`/clusters/${c.slug}`}>Explore the {c.name}</a>
        </div>
        <ul className="checks">
          {c.items.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </>
  );
}

export function Accordion({ items }) {
  const [o, setO] = useState(0);
  return (
    <div className="acc">
      {items.map((it, k) => (
        <div key={it.q} className={'acc-item' + (o === k ? ' open' : '')}>
          <button className="acc-btn" aria-expanded={o === k} onClick={() => setO(o === k ? -1 : k)}>
            <span>{it.q}</span>
            <span className="pm">+</span>
          </button>
          {o === k && (
            <div className="acc-body">
              <p style={{ margin: 0 }}>{it.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function Consent() {
  const [shown, setShown] = useState(true);
  if (!shown) return null;
  return (
    <div className="consent" role="region" aria-label="Privacy notice">
      <p>
        We use cookies to improve your experience. Read our <a href={SITE.privacyUrl}>privacy policy</a>.
      </p>
      <div className="btns">
        <button className="btn small" onClick={() => setShown(false)}>Accept</button>
        <button className="btn ghost" onClick={() => setShown(false)}>Dismiss</button>
      </div>
    </div>
  );
}
