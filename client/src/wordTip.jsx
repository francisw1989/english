import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { api } from './api';
import { speak } from './speak';

const WordTipContext = createContext(null);

const PACK_OPTIONS = [
  { code: 'biz_comms', name: '商务沟通' },
  { code: 'biz_quote', name: '报价交付' },
  { code: 'power_basics', name: '电力系统基础' },
  { code: 'power_products', name: '电力产品' },
  { code: 'power_project', name: '项目交付' },
  { code: 'english_ii_core', name: '英语二核心词' },
];

export function WordTipProvider({ children }) {
  const [tip, setTip] = useState(null);

  const hide = useCallback(() => setTip(null), []);

  const showWord = useCallback(async (event, word, localHint) => {
    if (!word) return;
    const x = event.clientX;
    const y = event.clientY;
    speak(word);

    const base = {
      word,
      x,
      y,
      loading: true,
      meaning_cn: localHint?.meaning_cn || '',
      term: localHint?.term || word,
      pack_name: localHint?.pack_name || '',
      found: Boolean(localHint),
      inNotebook: false,
      notebookBusy: false,
      notebookMsg: '',
      catalogBusy: false,
      catalogMsg: '',
      catalogAdded: false,
      draftMeaning: '',
      draftPack: 'biz_comms',
      draftWeek: 1,
    };
    setTip(base);

    try {
      const data = await api(`/lookup?q=${encodeURIComponent(word)}`);
      setTip((prev) => {
        if (!prev || prev.word.toLowerCase() !== word.toLowerCase()) return prev;
        if (data.found && data.match) {
          return {
            ...prev,
            loading: false,
            found: true,
            term: data.match.term,
            meaning_cn: data.match.meaning_cn,
            pack_name: data.match.pack_name || prev.pack_name || '',
            inNotebook: Boolean(data.inNotebook),
          };
        }
        return {
          ...prev,
          loading: false,
          found: prev.found || false,
          inNotebook: Boolean(data.inNotebook),
          term: prev.found ? prev.term : word,
        };
      });
    } catch {
      setTip((prev) => {
        if (!prev || prev.word.toLowerCase() !== word.toLowerCase()) return prev;
        return { ...prev, loading: false };
      });
    }
  }, []);

  useEffect(() => {
    if (!tip) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') hide();
    };
    const onScroll = (e) => {
      const tipEl = document.querySelector('.word-tip');
      // Paste/focus often scrolls the page to keep the input in view;
      // don't close the tip while the user is typing inside it.
      if (tipEl && tipEl.contains(document.activeElement)) return;
      if (tipEl && e.target instanceof Node && tipEl.contains(e.target)) return;
      hide();
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, true);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [Boolean(tip), hide]);

  return (
    <WordTipContext.Provider value={{ showWord, hide }}>
      {children}
      {tip ? <WordTipBubble tip={tip} setTip={setTip} onClose={hide} /> : null}
    </WordTipContext.Provider>
  );
}

export function useWordTip() {
  const ctx = useContext(WordTipContext);
  if (!ctx) {
    throw new Error('useWordTip must be used within WordTipProvider');
  }
  return ctx;
}

function WordTipBubble({ tip, setTip, onClose }) {
  const missing = !tip.loading && !tip.found && !tip.meaning_cn;
  const tipWidth = missing ? 300 : 240;
  const tipHeight = missing ? 360 : 180;
  const left = Math.min(tip.x + 8, window.innerWidth - tipWidth - 12);
  const top = Math.min(tip.y + 8, window.innerHeight - tipHeight);

  async function addToNotebook() {
    if (tip.notebookBusy || tip.inNotebook) return;
    setTip((prev) => (prev ? { ...prev, notebookBusy: true, notebookMsg: '' } : prev));
    try {
      const result = await api('/notebook', {
        method: 'POST',
        body: JSON.stringify({
          term: tip.term,
          meaning_cn: tip.meaning_cn || tip.draftMeaning || '',
          pack_name: tip.pack_name || '',
          source_word: tip.word,
        }),
      });
      setTip((prev) =>
        prev
          ? {
              ...prev,
              notebookBusy: false,
              inNotebook: true,
              notebookMsg: result.already ? '已在生词本' : '已加入生词本',
            }
          : prev
      );
    } catch (err) {
      setTip((prev) =>
        prev
          ? {
              ...prev,
              notebookBusy: false,
              notebookMsg: err.message || '加入失败',
            }
          : prev
      );
    }
  }

  async function removeFromNotebook() {
    if (tip.notebookBusy || !tip.inNotebook) return;
    setTip((prev) => (prev ? { ...prev, notebookBusy: true, notebookMsg: '' } : prev));
    try {
      await api(`/notebook/by-term/${encodeURIComponent(tip.term)}`, {
        method: 'DELETE',
      });
      setTip((prev) =>
        prev
          ? {
              ...prev,
              notebookBusy: false,
              inNotebook: false,
              notebookMsg: '已移出生词本',
            }
          : prev
      );
    } catch (err) {
      setTip((prev) =>
        prev
          ? {
              ...prev,
              notebookBusy: false,
              notebookMsg: err.message || '移除失败',
            }
          : prev
      );
    }
  }

  async function addToCatalog(e) {
    e.preventDefault();
    if (tip.catalogBusy || tip.catalogAdded) return;
    const meaning = String(tip.draftMeaning || '').trim();
    if (!meaning) {
      setTip((prev) =>
        prev ? { ...prev, catalogMsg: '请先填写中文释义' } : prev
      );
      return;
    }
    setTip((prev) =>
      prev ? { ...prev, catalogBusy: true, catalogMsg: '' } : prev
    );
    try {
      const result = await api('/words', {
        method: 'POST',
        body: JSON.stringify({
          term: tip.term || tip.word,
          meaning_cn: meaning,
          pack: tip.draftPack || 'biz_comms',
          week: Number(tip.draftWeek) || 1,
        }),
      });
      setTip((prev) =>
        prev
          ? {
              ...prev,
              catalogBusy: false,
              catalogAdded: true,
              found: true,
              meaning_cn: result.word?.meaning_cn || meaning,
              pack_name: result.word?.pack_name || '',
              term: result.word?.term || prev.term,
              catalogMsg: '已加入词库，可在「学新词」中刷到',
            }
          : prev
      );
    } catch (err) {
      setTip((prev) =>
        prev
          ? {
              ...prev,
              catalogBusy: false,
              catalogMsg: err.message || '加入词库失败',
            }
          : prev
      );
    }
  }

  return createPortal(
    <>
      <div
        className="word-tip-backdrop"
        onClick={onClose}
        onContextMenu={(e) => e.preventDefault()}
      />
      <div
        className={`word-tip ${missing ? 'word-tip-wide' : ''}`}
        style={{ left, top }}
        role="dialog"
        aria-label={`${tip.term} 释义`}
        onClick={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.preventDefault()}
        onMouseDown={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
      >
        <div className="word-tip-head">
          <strong>{tip.term}</strong>
          <button
            type="button"
            className="word-tip-speak"
            onClick={() => speak(tip.term)}
          >
            再读
          </button>
        </div>
        {tip.loading ? (
          <p className="word-tip-body muted">查询释义中…</p>
        ) : tip.found || tip.meaning_cn ? (
          <>
            <p className="word-tip-body">{tip.meaning_cn || '（暂无释义）'}</p>
            {tip.pack_name ? <p className="word-tip-meta">{tip.pack_name}</p> : null}
          </>
        ) : (
          <p className="word-tip-body muted">
            词库暂无「{tip.word}」的中文释义
          </p>
        )}

        {missing && !tip.catalogAdded ? (
          <form className="word-tip-add" onSubmit={addToCatalog}>
            <label>
              中文释义
              <input
                autoFocus
                value={tip.draftMeaning || ''}
                onChange={(e) =>
                  setTip((prev) =>
                    prev ? { ...prev, draftMeaning: e.target.value } : prev
                  )
                }
                placeholder="例如：敲定；完成定稿"
              />
            </label>
            <div className="word-tip-add-row">
              <label>
                词包
                <select
                  value={tip.draftPack || 'biz_comms'}
                  onChange={(e) =>
                    setTip((prev) =>
                      prev ? { ...prev, draftPack: e.target.value } : prev
                    )
                  }
                >
                  {PACK_OPTIONS.map((p) => (
                    <option key={p.code} value={p.code}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                阶段
                <select
                  value={tip.draftWeek || 1}
                  onChange={(e) =>
                    setTip((prev) =>
                      prev
                        ? { ...prev, draftWeek: Number(e.target.value) }
                        : prev
                    )
                  }
                >
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((w) => (
                    <option key={w} value={w}>
                      第 {w} 阶段
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <button
              type="submit"
              className="word-tip-catalog"
              disabled={tip.catalogBusy}
            >
              {tip.catalogBusy ? '加入中…' : '加入词库'}
            </button>
          </form>
        ) : null}

        <div className="word-tip-actions">
          {tip.inNotebook ? (
            <button
              type="button"
              className="word-tip-notebook in"
              disabled={tip.notebookBusy || tip.loading}
              onClick={removeFromNotebook}
            >
              移出生词本
            </button>
          ) : (
            <button
              type="button"
              className="word-tip-notebook"
              disabled={tip.notebookBusy || tip.loading}
              onClick={addToNotebook}
            >
              加入生词本
            </button>
          )}
          {tip.catalogAdded || tip.found ? (
            <Link
              className="word-tip-link"
              to={`/words?pack=${encodeURIComponent(
                tip.draftPack || 'biz_comms'
              )}&q=${encodeURIComponent(tip.term || tip.word)}`}
              onClick={onClose}
            >
              查看词库
            </Link>
          ) : (
            <Link className="word-tip-link" to="/notebook" onClick={onClose}>
              查看生词本
            </Link>
          )}
        </div>
        {tip.catalogMsg ? <p className="word-tip-msg">{tip.catalogMsg}</p> : null}
        {tip.notebookMsg ? <p className="word-tip-msg">{tip.notebookMsg}</p> : null}
      </div>
    </>,
    document.body
  );
}
