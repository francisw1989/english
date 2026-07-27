import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';

const STATUS_LABEL = {
  completed: '已完成',
  in_progress: '进行中',
  not_started: '未开始',
  pending_seed: '词表待导入',
  locked: '未解锁',
};

export default function PlanPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/plan')
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!data) return <p className="muted">加载学习计划…</p>;

  const overallPct = Math.min(
    100,
    Math.round((data.totals.learned / Math.max(1, data.targetWords)) * 100)
  );

  return (
    <div className="page">
      <header className="page-head">
        <h1>12 周学习计划</h1>
        <p>
          每周背词 + 一篇短文融会贯通。学新词按周推进，周末用短文把词用起来。
        </p>
      </header>

      <section className="plan-summary">
        <div>
          <span className="stat-label">当前周</span>
          <strong>
            第 {data.currentWeek} 周
            {data.current ? ` · ${data.current.title}` : ''}
          </strong>
        </div>
        <div>
          <span className="stat-label">累计已学</span>
          <strong>
            {data.totals.learned} / {data.targetWords}
          </strong>
        </div>
        <div>
          <span className="stat-label">词库总量</span>
          <strong>{data.totals.catalogWords}</strong>
        </div>
        <div>
          <span className="stat-label">短文进度</span>
          <strong>
            {data.totals.readingsRead || 0} / {data.totals.readingsTotal || 12}
          </strong>
        </div>
      </section>

      <section className="progress-block">
        <div className="progress-meta">
          <span>总目标进度</span>
          <span>{overallPct}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${overallPct}%` }} />
        </div>
      </section>

      <div className="cta-row" style={{ marginBottom: 20 }}>
        <Link className="btn primary" to="/learn">
          继续学新词
        </Link>
        <Link className="btn" to={`/reading/${data.currentWeek}`}>
          本周短文
        </Link>
        <Link className="btn ghost" to="/">
          返回今日
        </Link>
      </div>

      <div className="week-list">
        {data.weeks.map((w) => (
          <article
            key={w.week}
            className={`week-item ${w.week === data.currentWeek ? 'current' : ''} status-${w.status}`}
          >
            <div className="week-top">
              <div>
                <h2>
                  第 {w.week} 周 · {w.title}
                </h2>
                <p>{w.theme}</p>
              </div>
              <span className={`status-pill ${w.status}`}>
                {STATUS_LABEL[w.status] || w.status}
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${w.percent}%` }} />
            </div>
            <div className="pack-meta">
              <span>
                已学 {w.learned}/{w.total}
              </span>
              <span>剩余 {w.remaining}</span>
              <span>掌握 {w.mastered}</span>
              <span>{w.percent}%</span>
            </div>
            {w.reading ? (
              <div className="week-reading">
                <div>
                  <strong>{w.reading.title_cn}</strong>
                  <span className="muted"> · {w.reading.summary}</span>
                </div>
                <div className="week-reading-actions">
                  <span className={`status-pill ${w.reading.memorized ? 'completed' : w.reading.read ? 'in_progress' : 'not_started'}`}>
                    {w.reading.memorized ? '已记忆' : w.reading.read ? '已读' : '未读'}
                  </span>
                  <Link className="btn ghost" to={`/reading/${w.week}`}>
                    阅读
                  </Link>
                </div>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
