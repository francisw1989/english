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

  if (data.supported === false) {
    return (
      <div className="page">
        <header className="page-head">
          <h1>学习计划</h1>
          <p className="page-head-sub">
            当前主题「{data.activeTheme?.name || '—'}」尚未配置计划。
          </p>
        </header>
        <section className="progress-block">
          <p className="muted">
            {data.message ||
              '请使用学新词、复习与考试。可在顶栏切换到已配置计划的主题。'}
          </p>
          <div className="actions" style={{ marginTop: 16 }}>
            <Link className="btn primary" to="/learn">
              去学新词
            </Link>
            <Link className="btn outline" to="/exam">
              去考试
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const showReadings = Boolean(data.features?.readings);
  const overallPct = Math.min(
    100,
    Math.round(
      (data.totals.learned / Math.max(1, data.targetWords || data.totals.catalogWords || 1)) *
        100
    )
  );
  const stageCount = data.weeks?.length || 12;

  return (
    <div className="page">
      <header className="page-head">
        <h1>{data.title || `${stageCount} 阶段学习计划`}</h1>
        <p className="page-head-sub">
          {data.activeTheme?.name ? `当前主题：${data.activeTheme.name}。` : ''}
          {data.subtitle ||
            '按阶段推进背词；学新词跟当前阶段走，复习稳住已学内容。'}
        </p>
      </header>

      <section className="plan-summary">
        <div>
          <span className="stat-label">当前阶段</span>
          <strong>
            第 {data.currentWeek} 阶段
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
        {showReadings ? (
          <div>
            <span className="stat-label">阅读进度</span>
            <strong>
              {data.totals.readingsRead || 0} / {data.totals.readingsTotal || 0}
            </strong>
          </div>
        ) : (
          <div>
            <span className="stat-label">阶段数</span>
            <strong>{stageCount}</strong>
          </div>
        )}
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
        {showReadings ? (
          <Link className="btn outline" to={`/reading/week-${data.currentWeek}`}>
            本阶段阅读
          </Link>
        ) : null}
        <Link className="btn outline" to="/">
          返回阶段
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
                  第 {w.week} 阶段 · {w.title}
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
            {showReadings
              ? (w.readings && w.readings.length
                  ? w.readings
                  : w.reading
                    ? [w.reading]
                    : []
                ).map((r) => (
                  <div key={r.id || r.title_cn} className="week-reading">
                    <div>
                      <span className="reading-kind-pill">
                        {r.kind === 'dialogue' ? '对话' : '短文'}
                      </span>
                      <strong>{r.title_cn}</strong>
                      <span className="muted"> · {r.summary}</span>
                    </div>
                    <div className="week-reading-actions">
                      <span
                        className={`btn outline week-reading-btn is-status ${
                          r.memorized
                            ? 'completed'
                            : r.read
                              ? 'in_progress'
                              : 'not_started'
                        }`}
                      >
                        {r.memorized ? '已记忆' : r.read ? '已读' : '未读'}
                      </span>
                      <Link
                        className="btn outline week-reading-btn"
                        to={`/reading/${r.id || `week-${w.week}`}`}
                      >
                        阅读
                      </Link>
                    </div>
                  </div>
                ))
              : null}
          </article>
        ))}
      </div>
    </div>
  );
}
