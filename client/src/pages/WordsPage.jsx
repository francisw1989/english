import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api';
import { speak } from '../speak';
import { useWordTip } from '../wordTip';
import SpeakButton from '../components/SpeakButton';

const STATUS_LABEL = {
  new: '未学',
  learning: '学习中',
  review: '复习中',
};

const EMPTY_FORM = {
  term: '',
  meaning_cn: '',
  pack: 'biz_comms',
  week: 1,
  phonetic: '',
  example_en: '',
  example_cn: '',
};

const FALLBACK_PACKS = [
  { code: 'biz_comms', name: '商务沟通' },
  { code: 'biz_quote', name: '报价交付' },
  { code: 'power_basics', name: '电力系统基础' },
  { code: 'power_products', name: '电力产品' },
  { code: 'power_project', name: '项目交付' },
  { code: 'english_ii_core', name: '英语二核心词' },
];

export default function WordsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const packFromUrl = searchParams.get('pack') || '';
  const qFromUrl = searchParams.get('q') || '';
  const [items, setItems] = useState([]);
  const [packs, setPacks] = useState([]);
  const [activeTheme, setActiveThemeState] = useState(null);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState(qFromUrl);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    ...EMPTY_FORM,
    pack: packFromUrl || EMPTY_FORM.pack,
  });
  const [saving, setSaving] = useState(false);
  const [formMsg, setFormMsg] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [autofilling, setAutofilling] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({
    meaning_cn: '',
    example_en: '',
    example_cn: '',
    phonetic: '',
  });
  const [editSaving, setEditSaving] = useState(false);
  const { showWord } = useWordTip();

  async function fetchWords({ pageNum = 1, qVal = q } = {}) {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      params.set('page', String(pageNum));
      params.set('limit', '50');
      if (qVal.trim()) params.set('q', qVal.trim());
      const data = await api(`/words?${params.toString()}`);
      setItems(data.items || []);
      setTotal(data.total || 0);
      setPages(data.pages || 1);
      setPage(data.page || pageNum);
      if (data.packs?.length) setPacks(data.packs);
      if (data.activeTheme) setActiveThemeState(data.activeTheme);
    } catch (err) {
      setError(err.message || '加载失败');
    } finally {
      setLoading(false);
    }
  }

  function syncSearchToUrl(nextQ = q) {
    const next = new URLSearchParams();
    if (nextQ.trim()) next.set('q', nextQ.trim());
    setSearchParams(next, { replace: true });
  }

  useEffect(() => {
    setQ(qFromUrl);
    setForm((prev) => ({
      ...prev,
      pack: packFromUrl || prev.pack || EMPTY_FORM.pack,
    }));
    fetchWords({
      pageNum: 1,
      qVal: qFromUrl,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qFromUrl, packFromUrl]);

  async function onAdd(e) {
    e.preventDefault();
    setSaving(true);
    setFormMsg('');
    setError('');
    try {
      await api('/words', {
        method: 'POST',
        body: JSON.stringify({
          term: form.term.trim(),
          meaning_cn: form.meaning_cn.trim(),
          pack: form.pack,
          week: Number(form.week) || 1,
          phonetic: form.phonetic.trim(),
          example_en: form.example_en.trim(),
          example_cn: form.example_cn.trim(),
        }),
      });
      setFormMsg('已加入词库，会出现在「学新词」队列中。');
      setForm({ ...EMPTY_FORM, pack: form.pack, week: form.week });
      await fetchWords({ pageNum: 1 });
    } catch (err) {
      setFormMsg(err.message || '添加失败');
    } finally {
      setSaving(false);
    }
  }

  async function autofillFromNet({ force = false } = {}) {
    const term = form.term.trim();
    if (!term) {
      setFormMsg('请先填写英文词条');
      return;
    }
    setAutofilling(true);
    setFormMsg('');
    try {
      const data = await api(
        `/words/autofill?term=${encodeURIComponent(term)}`
      );
      const s = data.suggestion || {};
      setForm((prev) => ({
        ...prev,
        phonetic: force || !prev.phonetic.trim() ? s.phonetic || prev.phonetic : prev.phonetic,
        meaning_cn:
          force || !prev.meaning_cn.trim()
            ? s.meaning_cn || prev.meaning_cn
            : prev.meaning_cn,
        example_en:
          force || !prev.example_en.trim()
            ? s.example_en || prev.example_en
            : prev.example_en,
        example_cn:
          force || !prev.example_cn.trim()
            ? s.example_cn || prev.example_cn
            : prev.example_cn,
      }));
      if (data.alreadyInCatalog) {
        setFormMsg(
          `词库已有「${s.term}」，已填入现有释义/例句（可改词包后另存，或直接取消）。`
        );
      } else {
        setFormMsg('已联网填写释义与例句，可微调后保存。');
      }
    } catch (err) {
      setFormMsg(err.message || '联网查询失败，请手动填写');
    } finally {
      setAutofilling(false);
    }
  }

  async function onDelete(item) {
    const ok = window.confirm(
      `确定从词库删除「${item.term}」？\n学习进度与相关生词本收藏也会一并清除。`
    );
    if (!ok) return;
    setDeletingId(item.id);
    setError('');
    try {
      await api(`/words/${item.id}`, { method: 'DELETE' });
      const nextItems = items.filter((x) => x.id !== item.id);
      setItems(nextItems);
      setTotal((t) => Math.max(0, t - 1));
      if (editingId === item.id) setEditingId(null);
      if (nextItems.length === 0 && page > 1) {
        await fetchWords({ pageNum: page - 1 });
      } else if (nextItems.length === 0) {
        await fetchWords({ pageNum: page });
      }
    } catch (err) {
      setError(err.message || '删除失败');
    } finally {
      setDeletingId(null);
    }
  }

  function startEdit(item) {
    setEditingId(item.id);
    setEditDraft({
      meaning_cn: item.meaning_cn || '',
      example_en: item.example_en || '',
      example_cn: item.example_cn || '',
      phonetic: item.phonetic || '',
    });
    setError('');
  }

  async function saveEdit(item) {
    setEditSaving(true);
    setError('');
    try {
      const data = await api(`/words/${item.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          meaning_cn: editDraft.meaning_cn.trim(),
          example_en: editDraft.example_en.trim(),
          example_cn: editDraft.example_cn.trim(),
          phonetic: editDraft.phonetic.trim(),
        }),
      });
      setItems((prev) =>
        prev.map((x) =>
          x.id === item.id
            ? {
                ...x,
                meaning_cn: data.word.meaning_cn,
                example_en: data.word.example_en,
                example_cn: data.word.example_cn,
                phonetic: data.word.phonetic,
              }
            : x
        )
      );
      setEditingId(null);
    } catch (err) {
      setError(err.message || '保存失败');
    } finally {
      setEditSaving(false);
    }
  }

  const packOptions = packs.length ? packs : FALLBACK_PACKS;

  return (
    <div className="page words-page">
      <header className="page-head">
        <h1>词库</h1>
        <p className="page-head-sub">
          与生词本统一的词条总库。共 {total} 条
          {activeTheme?.name ? ` · 主题：${activeTheme.name}` : ''}
          。可搜索、手动添加或删除。
        </p>
      </header>

      <div className="cta-row" style={{ marginBottom: 16 }}>
        <button
          type="button"
          className="btn primary"
          onClick={() => setShowForm((v) => !v)}
        >
          {showForm ? '收起添加' : '手动添加生词'}
        </button>
      </div>

      {showForm ? (
        <form className="word-add-form" onSubmit={onAdd}>
          <h2>添加生词</h2>
          <p className="muted exam-type-hint" style={{ marginTop: -6 }}>
            填好英文后点「联网填写」，或离开词条框自动查询；释义/例句也可保存时由服务端补全。
          </p>
          <div className="word-add-grid">
            <label>
              英文词条 *
              <input
                required
                value={form.term}
                onChange={(e) => setForm({ ...form, term: e.target.value })}
                onBlur={() => {
                  if (
                    form.term.trim() &&
                    !form.meaning_cn.trim() &&
                    !form.example_en.trim() &&
                    !autofilling
                  ) {
                    autofillFromNet();
                  }
                }}
                placeholder="e.g. plant"
              />
            </label>
            <label>
              中文释义
              <input
                value={form.meaning_cn}
                onChange={(e) => setForm({ ...form, meaning_cn: e.target.value })}
                placeholder="可留空，联网自动填写"
              />
            </label>
            <label>
              词包
              <select
                value={form.pack}
                onChange={(e) => setForm({ ...form, pack: e.target.value })}
              >
                {packOptions.map((p) => (
                  <option key={p.code} value={p.code}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              阶段
              <select
                value={form.week}
                onChange={(e) =>
                  setForm({ ...form, week: Number(e.target.value) })
                }
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((w) => (
                  <option key={w} value={w}>
                    第 {w} 阶段
                  </option>
                ))}
              </select>
            </label>
            <label>
              音标（可选）
              <input
                value={form.phonetic}
                onChange={(e) => setForm({ ...form, phonetic: e.target.value })}
                placeholder="联网可自动填写"
              />
            </label>
            <label className="span-2">
              英文例句（可选）
              <input
                value={form.example_en}
                onChange={(e) =>
                  setForm({ ...form, example_en: e.target.value })
                }
                placeholder="留空则联网自动填写"
              />
            </label>
            <label className="span-2">
              中文例句（可选）
              <input
                value={form.example_cn}
                onChange={(e) =>
                  setForm({ ...form, example_cn: e.target.value })
                }
                placeholder="留空则联网自动填写"
              />
            </label>
          </div>
          <div className="cta-row">
            <button
              type="button"
              className="btn outline"
              disabled={autofilling || saving || !form.term.trim()}
              onClick={() => autofillFromNet({ force: true })}
            >
              {autofilling ? '查询中…' : '联网填写'}
            </button>
            <button
              type="submit"
              className="btn primary"
              disabled={saving || autofilling}
            >
              {saving ? '保存中…' : '加入词库'}
            </button>
          </div>
          {formMsg ? <p className="stat-hint">{formMsg}</p> : null}
        </form>
      ) : null}

      <form
        className="notebook-search words-search"
        onSubmit={(e) => {
          e.preventDefault();
          syncSearchToUrl(q);
          fetchWords({ pageNum: 1 });
        }}
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="搜索英文 / 中文 / 例句，回车搜索"
        />
      </form>

      {error ? <p className="error">{error}</p> : null}
      {loading ? <p className="muted">加载中…</p> : null}

      {!loading && items.length === 0 ? (
        <div className="done-panel">
          <h2>没有匹配的词条</h2>
          <p className="muted">试试换个关键词，或手动添加生词。</p>
        </div>
      ) : null}

      <div className="words-list">
        {items.map((item) => (
          <article key={item.id} className="words-item">
            <div className="words-item-main">
              <div className="words-item-top">
                <button
                  type="button"
                  className="notebook-term speakable-word"
                  title="点击朗读，右键查看释义"
                  onClick={() => speak(item.term)}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    showWord(e, item.term, {
                      term: item.term,
                      meaning_cn: item.meaning_cn,
                      pack_name: item.pack_name || '',
                    });
                  }}
                >
                  {item.term}
                </button>
                <div className="words-item-actions">
                  <SpeakButton text={item.term} label="朗读" />
                  <button
                    type="button"
                    className="speak-btn"
                    disabled={editSaving || deletingId === item.id}
                    onClick={() =>
                      editingId === item.id
                        ? setEditingId(null)
                        : startEdit(item)
                    }
                  >
                    {editingId === item.id ? '收起' : '编辑'}
                  </button>
                  <button
                    type="button"
                    className="speak-btn danger-text"
                    disabled={deletingId === item.id || editSaving}
                    onClick={() => onDelete(item)}
                  >
                    {deletingId === item.id ? '删除中…' : '删除'}
                  </button>
                </div>
              </div>
              {editingId === item.id ? (
                <div className="card-edit-form words-inline-edit">
                  <label>
                    音标
                    <input
                      value={editDraft.phonetic}
                      onChange={(e) =>
                        setEditDraft((d) => ({
                          ...d,
                          phonetic: e.target.value,
                        }))
                      }
                    />
                  </label>
                  <label>
                    中文释义 *
                    <input
                      value={editDraft.meaning_cn}
                      onChange={(e) =>
                        setEditDraft((d) => ({
                          ...d,
                          meaning_cn: e.target.value,
                        }))
                      }
                    />
                  </label>
                  <label>
                    英文例句 *
                    <textarea
                      rows={3}
                      value={editDraft.example_en}
                      onChange={(e) =>
                        setEditDraft((d) => ({
                          ...d,
                          example_en: e.target.value,
                        }))
                      }
                    />
                  </label>
                  <label>
                    中文例句
                    <textarea
                      rows={2}
                      value={editDraft.example_cn}
                      onChange={(e) =>
                        setEditDraft((d) => ({
                          ...d,
                          example_cn: e.target.value,
                        }))
                      }
                    />
                  </label>
                  <div className="cta-row">
                    <button
                      type="button"
                      className="btn primary"
                      disabled={editSaving}
                      onClick={() => saveEdit(item)}
                    >
                      {editSaving ? '保存中…' : '保存'}
                    </button>
                    <button
                      type="button"
                      className="btn outline"
                      disabled={editSaving}
                      onClick={() => setEditingId(null)}
                    >
                      取消
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="notebook-meaning">{item.meaning_cn}</p>
                  {item.example_en ? (
                    <p className="words-example">{item.example_en}</p>
                  ) : null}
                </>
              )}
              <div className="notebook-meta">
                <span>第 {item.week} 阶段</span>
                <span>{item.pack_name}</span>
                <span
                  className={`status-pill ${
                    item.status === 'new'
                      ? 'not_started'
                      : item.status === 'review'
                        ? 'completed'
                        : 'in_progress'
                  }`}
                >
                  {STATUS_LABEL[item.status] || item.status}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {pages > 1 ? (
        <div className="words-pager cta-row">
          <button
            type="button"
            className="btn outline"
            disabled={page <= 1 || loading}
            onClick={() => fetchWords({ pageNum: page - 1 })}
          >
            上一页
          </button>
          <span className="muted">
            第 {page} / {pages} 页
          </span>
          <button
            type="button"
            className="btn outline"
            disabled={page >= pages || loading}
            onClick={() => fetchWords({ pageNum: page + 1 })}
          >
            下一页
          </button>
        </div>
      ) : null}
    </div>
  );
}
