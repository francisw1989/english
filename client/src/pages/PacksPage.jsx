import React, { useEffect, useState } from 'react';
import { api } from '../api';

export default function PacksPage() {
  const [packs, setPacks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/packs')
      .then((d) => setPacks(d.packs || []))
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p className="error">{error}</p>;

  return (
    <div className="page">
      <header className="page-head">
        <h1>词包进度</h1>
        <p>按海外销售场景覆盖商务与电力词量。</p>
      </header>

      <div className="pack-list">
        {packs.map((p) => {
          const pct = p.total ? Math.round((p.learned / p.total) * 100) : 0;
          return (
            <article key={p.id} className="pack-item">
              <div className="pack-top">
                <div>
                  <h2>{p.name}</h2>
                  <p>{p.description}</p>
                </div>
                <strong>
                  {p.learned}/{p.total}
                </strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>
              <div className="pack-meta">
                <span>已学 {p.learned}</span>
                <span>掌握 {p.mastered || 0}</span>
                <span>{pct}%</span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
