import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';

export default function TodayPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    api('/today')
      .then((d) => {
        if (alive) setData(d);
      })
      .catch((err) => {
        if (alive) setError(err.message);
      });
    return () => {
      alive = false;
    };
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!data) return <p className="muted">加载今日进度…</p>;

  const targetProgress = Math.min(
    100,
    Math.round((data.learned / Math.max(1, data.targetWords)) * 100)
  );
  const week = data.weekProgress;
  const weekProgress = week
    ? Math.min(100, Math.round((week.learned / Math.max(1, week.total)) * 100))
    : 0;

  return (
    <div className="page">
      <header className="page-head">
        <h1>今日词量</h1>
        <p>
          {data.activeTheme?.name
            ? `当前主题：${data.activeTheme.name}。`
            : ''}
          {week
            ? `当前第 ${week.week} 阶段 · ${week.title}。先学新词扩量，再清复习稳住已学内容。`
            : '先学新词扩量，再清复习稳住已学内容。'}
        </p>
      </header>

      <section className="stat-grid">
        <article className="stat">
          <span className="stat-label">今日新词剩余</span>
          <strong>{data.newRemaining}</strong>
          <span className="stat-hint">
            额度 {data.dailyNewLimit}，已学 {data.learnedToday}
          </span>
        </article>
        <article className="stat">
          <span className="stat-label">待复习</span>
          <strong>{data.dueCount}</strong>
          <span className="stat-hint">今日已复习 {data.reviewedToday}</span>
        </article>
        <article className="stat">
          <span className="stat-label">累计已学</span>
          <strong>{data.learned}</strong>
          <span className="stat-hint">词库共 {data.totalWords} 词</span>
        </article>
        <article className="stat">
          <span className="stat-label">已掌握</span>
          <strong>{data.mastered}</strong>
          <span className="stat-hint">连续打卡 {data.streak} 天</span>
        </article>
      </section>

      {week ? (
        <section className="progress-block">
          <div className="progress-meta">
            <span>
              第 {week.week} 阶段进度（剩余 {week.remaining}）
            </span>
            <span>
              {week.learned} / {week.total}
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${weekProgress}%` }} />
          </div>
        </section>
      ) : null}

      <section className="progress-block">
        <div className="progress-meta">
          <span>总目标词量进度</span>
          <span>
            {data.learned} / {data.targetWords}
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${targetProgress}%` }} />
        </div>
      </section>

      <section className="cta-row">
        <Link className="btn primary" to="/learn">
          学新词
        </Link>
        <Link className="btn" to="/review">
          开始复习{data.dueCount > 0 ? `（${data.dueCount}）` : ''}
        </Link>
        <Link className="btn" to="/exam">
          考试检测
        </Link>
        {week ? (
          <Link className="btn" to={`/reading/week-${week.week}`}>
            本阶段阅读
          </Link>
        ) : null}
        <Link className="btn ghost" to="/plan">
          查看计划
        </Link>
        <Link className="btn ghost" to="/packs">
          词包
        </Link>
      </section>
    </div>
  );
}
