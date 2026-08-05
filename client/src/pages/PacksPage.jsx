import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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
        <p className="page-head-sub">
          当前学习主题下的词包。点击可进入统一词库查看该包单词；顶栏可切换主题。
        </p>
      </header>

      <div className="pack-list">
        {packs.map((p) => {
          const pct = p.total ? Math.round((p.learned / p.total) * 100) : 0;
          return (
            <Link
              key={p.id}
              to={`/words?pack=${encodeURIComponent(p.code)}`}
              className="pack-item pack-item-link"
            >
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
                <span className="pack-open-hint">查看词库 →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
