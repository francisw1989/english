import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { speak } from '../speak';
import { useWordTip } from '../wordTip';

export default function NotebookPage() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const { showWord } = useWordTip();

  async function load(keyword = q) {
    setLoading(true);
    setError('');
    try {
      const path = keyword.trim()
        ? `/notebook?q=${encodeURIComponent(keyword.trim())}`
        : '/notebook';
      const data = await api(path);
      setItems(data.items || []);
    } catch (err) {
      setError(err.message || '加载失败');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function removeItem(id) {
    try {
      await api(`/notebook/${id}`, { method: 'DELETE' });
      setItems((prev) => prev.filter((x) => x.id !== id));
    } catch (err) {
      setError(err.message || '删除失败');
    }
  }

  function onSearch(e) {
    e.preventDefault();
    load(q);
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>生词本</h1>
        <p className="page-head-sub">
          与词库统一的个人收藏。右键单词气泡可加入；切换学习主题不影响收藏列表。
        </p>
      </header>

      <form className="notebook-search" onSubmit={onSearch}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="搜索英文词或中文释义"
        />
        <button type="submit" className="btn primary">
          搜索
        </button>
        {q ? (
          <button
            type="button"
            className="btn outline"
            onClick={() => {
              setQ('');
              load('');
            }}
          >
            清空
          </button>
        ) : null}
      </form>

      {error ? <p className="error">{error}</p> : null}
      {loading ? <p className="muted">加载中…</p> : null}

      {!loading && items.length === 0 ? (
        <div className="done-panel">
          <h2>生词本还是空的</h2>
          <p className="muted">在学新词/复习时右键单词，点「加入生词本」即可收集。</p>
        </div>
      ) : null}

      <div className="notebook-list">
        {items.map((item) => (
          <article key={item.id} className="notebook-item">
            <div className="notebook-item-main">
              <button
                type="button"
                className="notebook-term speakable-word"
                title="右键查看释义，点击朗读"
                onClick={() => speak(item.term)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  showWord(e, item.term, {
                    term: item.term,
                    meaning_cn: item.meaning_cn,
                    pack_name: item.pack_name,
                  });
                }}
              >
                {item.term}
              </button>
              <p className="notebook-meaning">{item.meaning_cn || '（暂无释义）'}</p>
              <div className="notebook-meta">
                {item.pack_name ? <span>{item.pack_name}</span> : null}
                <span>{formatTime(item.created_at)}</span>
              </div>
            </div>
            <div className="notebook-item-actions">
              <button type="button" className="speak-btn" onClick={() => speak(item.term)}>
                <span className="speak-icon" aria-hidden="true">
                  ♪
                </span>
                <span>朗读</span>
              </button>
              <button
                type="button"
                className="speak-btn danger-text"
                onClick={() => removeItem(item.id)}
              >
                移除
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function formatTime(value) {
  if (!value) return '';
  const d = new Date(value.includes('T') ? value : value.replace(' ', 'T') + 'Z');
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString('zh-CN', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
