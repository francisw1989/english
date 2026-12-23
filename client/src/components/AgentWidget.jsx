import React, { useEffect, useRef, useState } from 'react';
import { api } from '../api';
import { speak } from '../speak';

const AGENT_ID = 'word_translate';

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightWord(sentence, word) {
  const text = String(sentence || '');
  const clean = String(word || '').trim();
  if (!clean) return text;
  const parts = clean.split(/\s+/).filter(Boolean).map(escapeRegExp);
  if (!parts.length) return text;
  const pattern = parts.join('[\\s-]+');
  const re = new RegExp(`(${pattern}(?![A-Za-z]))`, 'ig');
  return text.split(re).map((chunk, i) =>
    i % 2 === 1 ? <mark key={i}>{chunk}</mark> : chunk
  );
}

function AgentResult({ result }) {
  const meanings = result.meanings || [];
  const sentences = result.sentences || [];
  return (
    <div className="agent-result">
      <div className="agent-word-row">
        <div>
          <p className="agent-word">{result.word}</p>
          {result.phonetic ? (
            <p className="agent-phonetic">{result.phonetic}</p>
          ) : null}
        </div>
        <button
          type="button"
          className="agent-speak"
          onClick={() => speak(result.word)}
          title="朗读单词"
        >
          听读 ♪
        </button>
      </div>

      {result.fallback ? (
        <p className="agent-note">AI 服务未配置，已使用在线词典结果</p>
      ) : null}

      {meanings.length ? (
        <div className="agent-section">
          <h4>常用含义</h4>
          <ul className="agent-meanings">
            {meanings.map((m, i) => (
              <li key={i}>
                {m.pos ? <span className="agent-pos">{m.pos}</span> : null}
                <span className="agent-cn">{m.cn}</span>
                {m.en ? <span className="agent-en">{m.en}</span> : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {sentences.length ? (
        <div className="agent-section">
          <h4>含该词的短句</h4>
          <ul className="agent-sentences">
            {sentences.map((s, i) => (
              <li key={i}>
                <button
                  type="button"
                  className="agent-sentence-en"
                  onClick={() => speak(s.en)}
                  title="点击朗读"
                >
                  {highlightWord(s.en, result.word)}
                </button>
                {s.cn ? <p className="agent-sentence-cn">{s.cn}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export default function AgentWidget() {
  const [open, setOpen] = useState(false);
  const [word, setWord] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const inputRef = useRef(null);
  const reqIdRef = useRef(0);

  useEffect(() => {
    if (!open) return undefined;
    const timer = setTimeout(() => inputRef.current?.focus(), 30);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  async function onSubmit(e) {
    e.preventDefault();
    const q = word.trim();
    if (!q || loading) return;
    const reqId = reqIdRef.current + 1;
    reqIdRef.current = reqId;
    setLoading(true);
    setError('');
    try {
      const data = await api('/agents/run', {
        method: 'POST',
        body: JSON.stringify({ agent: AGENT_ID, input: { word: q } }),
      });
      if (reqId !== reqIdRef.current) return;
      if (!data || !data.result) {
        setResult(null);
        setError('未获取到结果，请重试');
        return;
      }
      setResult(data.result);
    } catch (err) {
      if (reqId !== reqIdRef.current) return;
      setResult(null);
      setError(err.message || '查询失败，请稍后重试');
    } finally {
      if (reqId === reqIdRef.current) setLoading(false);
    }
  }

  return (
    <div className={`agent-widget ${open ? 'is-open' : ''}`}>
      {open ? (
        <section className="agent-panel" role="dialog" aria-label="AI 词译">
          <header className="agent-panel-head">
            <div>
              <h3>AI 词译</h3>
              <p>输入英文单词，查看常用含义与短句</p>
            </div>
            <button
              type="button"
              className="agent-close"
              aria-label="关闭"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </header>

          <form className="agent-form" onSubmit={onSubmit}>
            <input
              ref={inputRef}
              className="agent-input"
              value={word}
              onChange={(e) => setWord(e.target.value)}
              placeholder="输入英文单词，如 modular"
              maxLength={40}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label="要查询的英文单词"
            />
            <button
              type="submit"
              className="agent-submit"
              disabled={loading || !word.trim()}
            >
              {loading ? '查询中…' : '查询'}
            </button>
          </form>

          <div className="agent-body">
            {error ? <p className="agent-error">{error}</p> : null}
            {loading ? (
              <p className="agent-loading">
                <span className="agent-spinner" aria-hidden="true" />
                AI 正在思考…
              </p>
            ) : null}
            {!loading && result ? <AgentResult result={result} /> : null}
            {!loading && !result && !error ? (
              <p className="agent-hint">
                例如 modular、lead、substation。AI 会给出常用中文含义和 2–3
                个包含该词的短句。
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      <button
        type="button"
        className="agent-fab"
        aria-expanded={open}
        aria-label={open ? '收起 AI 词译' : '打开 AI 词译'}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="agent-fab-icon" aria-hidden="true">
          ✦
        </span>
        <span className="agent-fab-text">AI 词译</span>
      </button>
    </div>
  );
}
