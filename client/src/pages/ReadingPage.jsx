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

const KIND_LABEL = {
  article: '短文',
  dialogue: '客户对话',
};

export default function ReadingPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [siblings, setSiblings] = useState([]);
  const [error, setError] = useState('');
  const [showCn, setShowCn] = useState(true);
  const [highlight, setHighlight] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setData(null);
    setError('');
    api(`/readings/${id}`)
      .then((d) => {
        setData(d.reading);
        setSiblings(d.siblings || []);
      })
      .catch((err) => setError(err.message));
  }, [id]);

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
      const result = await api(`/readings/${data.id}/complete`, {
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
      setSiblings((prev) =>
        prev.map((s) =>
          s.id === data.id
            ? { ...s, read: true, memorized: result.memorized || s.memorized }
            : s
        )
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (error) return <p className="error">{error}</p>;
  if (!data) return <p className="muted">加载阅读内容…</p>;

  const isDialogue = data.kind === 'dialogue';
  const nextSibling = siblings.find((s) => s.id !== data.id);

  return (
    <div className={`page reading-page ${isDialogue ? 'is-dialogue' : ''}`}>
      <header className="page-head">
        <h1>{data.title}</h1>
        <p className="page-head-sub">
          第 {data.week} 阶段 · {KIND_LABEL[data.kind] || '阅读'}
        </p>
        <p className="page-head-sub">
          {data.title_cn} · {data.summary}
        </p>
      </header>

      {siblings.length > 1 ? (
        <nav className="reading-siblings" aria-label="本阶段阅读">
          {siblings.map((s) => (
            <Link
              key={s.id}
              className={`reading-sibling ${s.id === data.id ? 'active' : ''}`}
              to={`/reading/${s.id}`}
            >
              <span className="sibling-kind">{KIND_LABEL[s.kind] || s.kind}</span>
              <strong>{s.title_cn}</strong>
              <small>
                {s.memorized ? '已记忆' : s.read ? '已读' : '未读'}
              </small>
            </Link>
          ))}
        </nav>
      ) : null}

      <div className="reading-toolbar">
        <label>
          <input
            type="checkbox"
            checked={highlight}
            onChange={(e) => setHighlight(e.target.checked)}
          />
          高亮关键词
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
        <Link className="btn outline" to="/plan">
          返回计划
        </Link>
      </div>

      <section className="focus-terms">
        <h2>{isDialogue ? '对话关键词（点击可朗读）' : '本阶段融会关键词（点击可朗读）'}</h2>
        <div className="term-chips">
          {(data.focus_terms || []).map((t) => (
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
          {isDialogue
            ? '建议：先扮演销售方跟读，再关中文复述买方问题与你的回应。'
            : '建议：先关中文朗读一遍，再打开对照核对；能不看稿复述大意即可点「已记忆」。'}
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
            className="btn outline"
            disabled={busy}
            onClick={() => complete(true)}
          >
            {data.memorized ? '已标记记忆' : '已记忆大意'}
          </button>
          {nextSibling ? (
            <Link className="btn outline" to={`/reading/${nextSibling.id}`}>
              同阶段另一篇
            </Link>
          ) : data.week < 12 ? (
            <Link className="btn outline" to={`/reading/week-${data.week + 1}`}>
              下一阶段短文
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
