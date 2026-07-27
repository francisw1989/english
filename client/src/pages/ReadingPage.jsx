import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api';
import SpeakButton from '../components/SpeakButton';
import { speak } from '../speak';

function highlightTerms(text, terms) {
  if (!terms?.length) return text;
  const sorted = [...terms].sort((a, b) => b.length - a.length);
  const escaped = sorted.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const re = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(re);
  const lowerSet = new Set(sorted.map((t) => t.toLowerCase()));
  return parts.map((part, i) =>
    lowerSet.has(part.toLowerCase()) ? (
      <mark
        key={`${part}-${i}`}
        className="speakable-mark"
        role="button"
        tabIndex={0}
        title="点击朗读"
        onClick={() => speak(part)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            speak(part);
          }
        }}
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={`${part}-${i}`}>{part}</React.Fragment>
    )
  );
}

export default function ReadingPage() {
  const { week } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [showCn, setShowCn] = useState(true);
  const [highlight, setHighlight] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setData(null);
    api(`/readings/${week}`)
      .then((d) => setData(d.reading))
      .catch((err) => setError(err.message));
  }, [week]);

  const paragraphsEn = useMemo(
    () => (data?.content_en || '').split(/\n\n+/).filter(Boolean),
    [data]
  );
  const paragraphsCn = useMemo(
    () => (data?.content_cn || '').split(/\n\n+/).filter(Boolean),
    [data]
  );

  async function complete(memorized) {
    setBusy(true);
    try {
      const result = await api(`/readings/${week}/complete`, {
        method: 'POST',
        body: JSON.stringify({ memorized }),
      });
      setData((prev) =>
        prev
          ? {
              ...prev,
              read: true,
              memorized: result.memorized,
            }
          : prev
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (error) return <p className="error">{error}</p>;
  if (!data) return <p className="muted">加载本周短文…</p>;

  return (
    <div className="page reading-page">
      <header className="page-head">
        <p className="eyebrow">Week {data.week} Reading</p>
        <h1>{data.title}</h1>
        <p>
          {data.title_cn} · {data.summary}
        </p>
      </header>

      <div className="reading-toolbar">
        <label>
          <input
            type="checkbox"
            checked={highlight}
            onChange={(e) => setHighlight(e.target.checked)}
          />
          高亮本周关键词
        </label>
        <label>
          <input
            type="checkbox"
            checked={showCn}
            onChange={(e) => setShowCn(e.target.checked)}
          />
          显示中文对照
        </label>
        <SpeakButton text={data.content_en} label="朗读全文" />
        <Link className="btn ghost" to="/plan">
          返回计划
        </Link>
      </div>

      <section className="focus-terms">
        <h2>本周融会关键词（点击可朗读）</h2>
        <div className="term-chips">
          {data.focus_terms.map((t) => (
            <button
              key={t}
              type="button"
              className="term-chip-btn"
              onClick={() => speak(t)}
              title="朗读"
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      <article className="reading-body">
        {paragraphsEn.map((p, idx) => (
          <div key={idx} className="reading-block">
            <div className="reading-block-head">
              <SpeakButton text={p} label="读本段" />
            </div>
            <p className="reading-en">
              {highlight ? highlightTerms(p, data.focus_terms) : p}
            </p>
            {showCn && paragraphsCn[idx] ? (
              <p className="reading-cn">{paragraphsCn[idx]}</p>
            ) : null}
          </div>
        ))}
      </article>

      <section className="reading-actions">
        <p className="muted">
          建议：先关中文朗读一遍，再打开对照核对；能不看稿复述大意即可点「已记忆」。
        </p>
        <div className="cta-row">
          <button
            type="button"
            className="btn primary"
            disabled={busy}
            onClick={() => complete(false)}
          >
            {data.read ? '已读过（更新时间）' : '标记已读'}
          </button>
          <button
            type="button"
            className="btn"
            disabled={busy}
            onClick={() => complete(true)}
          >
            {data.memorized ? '已标记记忆' : '已记忆大意'}
          </button>
          {Number(week) < 12 ? (
            <Link className="btn ghost" to={`/reading/${Number(week) + 1}`}>
              下一周短文
            </Link>
          ) : null}
        </div>
        {data.read ? (
          <p className="stat-hint">
            状态：已读{data.memorized ? ' · 已记忆' : ''}
          </p>
        ) : null}
      </section>
    </div>
  );
}
