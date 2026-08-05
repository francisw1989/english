import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import Flashcard from '../components/Flashcard';

export default function StudyPage({ mode }) {
  const [card, setCard] = useState(null);
  const [done, setDone] = useState(false);
  const [reason, setReason] = useState('');
  const [progress, setProgress] = useState({ a: 0, b: 0 });
  const [stageWeek, setStageWeek] = useState(null);
  const [stageTitle, setStageTitle] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [savingWord, setSavingWord] = useState(false);

  function applyStageMeta(data, fallbackCard = null) {
    if (mode === 'review') {
      setProgress({
        a: data.reviewedToday ?? 0,
        b: data.dueCount ?? 0,
      });
    } else {
      setProgress({
        a: data.stageLearned ?? 0,
        b: data.stageRemaining ?? 0,
      });
    }
    const week = data.stageWeek ?? fallbackCard?.week;
    const title = data.stageTitle || fallbackCard?.pack_name || '';
    if (week) {
      setStageWeek(week);
      setStageTitle(title);
    }
  }
  /** Already-rated cards in this session (most recent at end). */
  const [past, setPast] = useState([]);
  /** Unrated cards parked when going back. */
  const [future, setFuture] = useState([]);

  const loadNext = useCallback(async () => {
    setError('');
    setBusy(true);
    try {
      const path = mode === 'learn' ? '/learn/next' : '/review/next';
      const data = await api(path);
      applyStageMeta(data, data.card);
      if (data.done) {
        setDone(true);
        setReason(data.reason || '完成');
        setCard(null);
      } else {
        setDone(false);
        setCard(data.card);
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
    setPast([]);
    setFuture([]);
    loadNext();
  }, [loadNext]);

  function goPrev() {
    if (!past.length || busy || savingWord) return;
    const nextPast = [...past];
    const prevCard = nextPast.pop();
    if (!prevCard) return;
    setDone(false);
    setError('');
    if (card) setFuture((f) => [...f, card]);
    setPast(nextPast);
    setCard(prevCard);
  }

  async function rate(rating) {
    if (!card || busy) return;
    setBusy(true);
    try {
      const path =
        mode === 'learn'
          ? `/learn/${card.id}/rate`
          : `/review/${card.id}/rate`;
      const data = await api(path, {
        method: 'POST',
        body: JSON.stringify({ rating }),
      });
      const rated = card;
      setPast((prev) => [...prev, rated]);
      applyStageMeta(data, card);

      if (future.length) {
        const nextFuture = [...future];
        const resume = nextFuture.pop();
        setFuture(nextFuture);
        setCard(resume);
        setDone(false);
        setBusy(false);
      } else {
        await loadNext();
      }
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  async function saveWord(payload) {
    if (!card) return;
    setSavingWord(true);
    setError('');
    try {
      const data = await api(`/words/${card.id}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
      if (data.word) {
        const patch = {
          meaning_cn: data.word.meaning_cn,
          example_en: data.word.example_en,
          example_cn: data.word.example_cn,
          phonetic: data.word.phonetic,
        };
        setCard((prev) => (prev ? { ...prev, ...patch } : prev));
        setPast((prev) =>
          prev.map((c) => (c.id === card.id ? { ...c, ...patch } : c))
        );
        setFuture((prev) =>
          prev.map((c) => (c.id === card.id ? { ...c, ...patch } : c))
        );
      }
    } catch (err) {
      setError(err.message || '保存失败');
      throw err;
    } finally {
      setSavingWord(false);
    }
  }

  return (
    <div className="page study-page">
      <header className="page-head">
        <h1>学习，{mode === 'learn' ? '学新词' : '复习'}</h1>
        {stageWeek ? (
          <p className="page-head-sub">
            第 <span className="num-hl">{stageWeek}</span> 阶段
            {stageTitle ? <> · {stageTitle}</> : null}
          </p>
        ) : null}
        <p className="page-head-sub">
          {mode === 'review' ? (
            <>
              已复习 <span className="num-hl">{progress.a}</span>，待复习{' '}
              <span className="num-hl">{progress.b}</span>
            </>
          ) : (
            <>
              当前阶段已学 <span className="num-hl">{progress.a}</span>，剩余{' '}
              <span className="num-hl">{progress.b}</span>
            </>
          )}
        </p>
      </header>

      {error ? <p className="error">{error}</p> : null}

      {done ? (
        <div className="done-panel">
          <h2>{reason}</h2>
          <div className="cta-row">
            {past.length ? (
              <button
                type="button"
                className="btn outline"
                disabled={busy}
                onClick={goPrev}
              >
                查看上一个
              </button>
            ) : null}
            <Link className="btn primary" to="/">
              返回阶段
            </Link>
            {mode === 'learn' ? (
              <Link className="btn outline" to="/review">
                去复习
              </Link>
            ) : (
              <Link className="btn outline" to="/learn">
                去学新词
              </Link>
            )}
          </div>
        </div>
      ) : null}

      {!done && card ? (
        <Flashcard
          card={card}
          onRate={rate}
          disabled={busy || savingWord}
          onSave={saveWord}
          saving={savingWord}
          onPrev={goPrev}
          canPrev={past.length > 0}
        />
      ) : null}

      {!done && !card && !error ? <p className="muted">加载卡片…</p> : null}
    </div>
  );
}
