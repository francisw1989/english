import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import Flashcard from '../components/Flashcard';

export default function StudyPage({ mode }) {
  const [card, setCard] = useState(null);
  const [done, setDone] = useState(false);
  const [reason, setReason] = useState('');
  const [meta, setMeta] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const loadNext = useCallback(async () => {
    setError('');
    setBusy(true);
    try {
      const path = mode === 'learn' ? '/learn/next' : '/review/next';
      const data = await api(path);
      if (data.done) {
        setDone(true);
        setReason(data.reason || '完成');
        setCard(null);
      } else {
        setDone(false);
        setCard(data.card);
        setMeta(
          mode === 'learn'
            ? `今日剩余新词 ${data.remaining}`
            : `当前到期 ${data.dueCount}`
        );
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }, [mode]);

  useEffect(() => {
    setCard(null);
    setDone(false);
    setReason('');
    loadNext();
  }, [loadNext]);

  async function rate(rating) {
    if (!card || busy) return;
    setBusy(true);
    try {
      const path =
        mode === 'learn'
          ? `/learn/${card.id}/rate`
          : `/review/${card.id}/rate`;
      await api(path, {
        method: 'POST',
        body: JSON.stringify({ rating }),
      });
      await loadNext();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>{mode === 'learn' ? '学新词' : '复习'}</h1>
        <p>
          {meta
            ? `${meta} · 例句用「看 / 背 / 写」练整句`
            : mode === 'learn'
              ? '认词翻面评分；例句用「看 / 背 / 写」练整句'
              : '到期复习；例句用「看 / 背 / 写」巩固表达'}
        </p>
      </header>

      {error ? <p className="error">{error}</p> : null}

      {done ? (
        <div className="done-panel">
          <h2>{reason}</h2>
          <div className="cta-row">
            <Link className="btn primary" to="/">
              返回今日
            </Link>
            {mode === 'learn' ? (
              <Link className="btn" to="/review">
                去复习
              </Link>
            ) : (
              <Link className="btn" to="/learn">
                去学新词
              </Link>
            )}
          </div>
        </div>
      ) : null}

      {!done && card ? (
        <Flashcard card={card} onRate={rate} disabled={busy} />
      ) : null}

      {!done && !card && !error ? <p className="muted">加载卡片…</p> : null}
    </div>
  );
}
