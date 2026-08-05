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
  if (!data) return <p className="muted">加载阶段进度…</p>;

  const stage = data.weekProgress;
  const stageProgress = stage
    ? Math.min(100, Math.round((stage.learned / Math.max(1, stage.total)) * 100))
    : 0;
  const targetProgress = Math.min(
    100,
    Math.round((data.learned / Math.max(1, data.targetWords)) * 100)
  );
  const stageDue = stage?.dueCount ?? data.dueCount ?? 0;
  const learned = stage ? stage.learned : data.learned;
  const remaining = stage ? stage.remaining : 0;
  const mastered = stage ? stage.mastered : data.mastered;

  return (
    <div className="page stage-home">
      <header className="stage-hero">
        <div className="stage-hero-main">
          <h1>{stage ? `第 ${stage.week} 阶段` : '当前阶段'}</h1>
          {stage?.title ? (
            <p className="page-head-sub">{stage.title}</p>
          ) : null}
          <p className="page-head-sub stage-hero-desc">
            {data.activeTheme?.name
              ? `当前主题：${data.activeTheme.name}`
              : '先学新词扩量，再清复习稳住已学内容。'}
          </p>
        </div>
        <div className="streak-badge" title="连续打卡">
          <span className="streak-icon" aria-hidden="true" />
          连续打卡 {data.streak} 天
        </div>
      </header>

      <section className="stat-grid stage-stats">
        <article className="stat">
          <span className="stat-icon icon-learn" aria-hidden="true" />
          <span className="stat-label">已学单词</span>
          <strong>
            {learned} <span className="stat-unit">词</span>
          </strong>
        </article>
        <article className="stat">
          <span className="stat-icon icon-remain" aria-hidden="true" />
          <span className="stat-label">剩余单词</span>
          <strong>
            {remaining} <span className="stat-unit">词</span>
          </strong>
        </article>
        <article className="stat">
          <span className="stat-icon icon-review" aria-hidden="true" />
          <span className="stat-label">待复习</span>
          <strong className="stat-accent">
            {stageDue} <span className="stat-unit">待复习</span>
          </strong>
        </article>
        <article className="stat">
          <span className="stat-icon icon-master" aria-hidden="true" />
          <span className="stat-label">已掌握</span>
          <strong>
            {mastered} <span className="stat-unit">词</span>
          </strong>
        </article>
      </section>

      <section className="progress-panel">
        <h2>学习进度</h2>
        {stage ? (
          <div className="progress-row">
            <div className="progress-row-top">
              <span>当前阶段（第 {stage.week} 阶段）</span>
              <strong>{stageProgress}%</strong>
            </div>
            <div className="progress-track thick">
              <div
                className="progress-fill accent"
                style={{ width: `${stageProgress}%` }}
              />
            </div>
            <div className="progress-row-bottom">
              <span />
              <span>
                {stage.learned} / {stage.total} 词
              </span>
            </div>
          </div>
        ) : null}
        <div className="progress-row">
          <div className="progress-row-top">
            <span>课程总进度</span>
            <strong>{targetProgress}%</strong>
          </div>
          <div className="progress-track thick">
            <div
              className="progress-fill ink"
              style={{ width: `${targetProgress}%` }}
            />
          </div>
          <div className="progress-row-bottom">
            <span />
            <span>
              {data.learned} / {data.targetWords} 词
            </span>
          </div>
        </div>
      </section>

      <section className="cta-row stage-cta">
        <Link className="btn primary" to="/learn">
          <span className="btn-ico play" aria-hidden="true" />
          继续学习
        </Link>
        <Link className="btn outline" to="/review">
          <span className="btn-ico refresh" aria-hidden="true" />
          开始复习{stageDue > 0 ? `（${stageDue}）` : ''}
        </Link>
        <Link className="btn outline" to="/exam">
          考试检测
        </Link>
        {stage ? (
          <Link className="btn outline" to={`/reading/week-${stage.week}`}>
            本阶段阅读
          </Link>
        ) : null}
        <Link className="btn outline" to="/plan">
          查看计划
        </Link>
        <Link className="btn outline" to="/packs">
          词包
        </Link>
      </section>
    </div>
  );
}
