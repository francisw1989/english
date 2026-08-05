import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';

const SCOPES = [
  { id: 'learned', label: '已学词汇', desc: '检测真正学过的词' },
  { id: 'week', label: '指定阶段', desc: '按计划阶段抽题' },
  { id: 'pack', label: '指定词包', desc: '按商务/电力场景' },
  { id: 'all', label: '全词库', desc: '难度最高，含未学词' },
];

const COUNTS = [10, 20, 30];

const TYPE_OPTIONS = [
  { id: 'en2cn', label: '英选中' },
  { id: 'cn2en', label: '中选英' },
  { id: 'fill_blank', label: '填空题' },
  { id: 'write_word', label: '默写单词' },
  { id: 'write_sentence', label: '默写句子' },
];

const TYPE_LABEL = {
  en2cn: '英选中',
  cn2en: '中选英',
  fill_blank: '填空题',
  write_word: '默写单词',
  write_sentence: '默写句子',
};

export default function ExamPage() {
  const [step, setStep] = useState('setup'); // setup | taking | result
  const [meta, setMeta] = useState(null);
  const [history, setHistory] = useState([]);
  const [scope, setScope] = useState('learned');
  const [week, setWeek] = useState(1);
  const [pack, setPack] = useState('biz_comms');
  const [count, setCount] = useState(10);
  const [types, setTypes] = useState([
    'en2cn',
    'cn2en',
    'fill_blank',
    'write_word',
  ]);
  const [examId, setExamId] = useState('');
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [showWrongOnly, setShowWrongOnly] = useState(false);

  useEffect(() => {
    Promise.all([api('/exam/meta'), api('/exam/history')])
      .then(([m, h]) => {
        setMeta(m);
        setHistory(h.items || []);
        if (m.packs?.length) setPack(m.packs[0].code);
      })
      .catch((err) => setError(err.message));
  }, []);

  const current = questions[index];
  const answeredCount = useMemo(
    () =>
      questions.filter((q) => String(answers[q.id] || '').trim().length > 0)
        .length,
    [questions, answers]
  );
  const currentAnswered = Boolean(String(answers[current?.id] || '').trim());

  async function startExam() {
    setBusy(true);
    setError('');
    try {
      const data = await api('/exam/start', {
        method: 'POST',
        body: JSON.stringify({ scope, week, pack, count, types }),
      });
      setExamId(data.examId);
      setQuestions(data.questions || []);
      setAnswers({});
      setIndex(0);
      setResult(null);
      setShowWrongOnly(false);
      setStep('taking');
    } catch (err) {
      setError(err.message || '出题失败');
    } finally {
      setBusy(false);
    }
  }

  function choose(option) {
    if (!current) return;
    setAnswers((prev) => ({ ...prev, [current.id]: option }));
  }

  async function submitExam() {
    if (answeredCount < questions.length) {
      const ok = window.confirm(
        `还有 ${questions.length - answeredCount} 题未答，确认交卷？`
      );
      if (!ok) return;
    }
    setBusy(true);
    setError('');
    try {
      const data = await api(`/exam/${examId}/submit`, {
        method: 'POST',
        body: JSON.stringify({ answers }),
      });
      setResult(data);
      setStep('result');
      const h = await api('/exam/history');
      setHistory(h.items || []);
    } catch (err) {
      setError(err.message || '交卷失败');
    } finally {
      setBusy(false);
    }
  }

  function toggleType(t) {
    setTypes((prev) => {
      if (prev.includes(t)) {
        if (prev.length === 1) return prev;
        return prev.filter((x) => x !== t);
      }
      return [...prev, t];
    });
  }

  function restart() {
    setStep('setup');
    setExamId('');
    setQuestions([]);
    setAnswers({});
    setResult(null);
    setError('');
  }

  if (step === 'setup') {
    return (
      <div className="page exam-page">
        <header className="page-head">
          <h1>考试检测</h1>
          <p className="page-head-sub">
            用选择题检验学习成果。建议先学再考；默认从「已学词汇」抽题。
            {meta ? ` 已学 ${meta.learned} / 词库 ${meta.total}` : ''}
          </p>
        </header>

        {error ? <p className="error">{error}</p> : null}

        <section className="exam-setup">
          <h2>抽题范围</h2>
          <div className="exam-scope-grid">
            {SCOPES.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`exam-scope-card ${scope === s.id ? 'active' : ''}`}
                onClick={() => setScope(s.id)}
              >
                <strong>{s.label}</strong>
                <span>{s.desc}</span>
              </button>
            ))}
          </div>

          {scope === 'week' ? (
            <label className="exam-field">
              阶段
              <select value={week} onChange={(e) => setWeek(Number(e.target.value))}>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((w) => (
                  <option key={w} value={w}>
                    第 {w} 阶段
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          {scope === 'pack' ? (
            <label className="exam-field">
              词包
              <select value={pack} onChange={(e) => setPack(e.target.value)}>
                {(meta?.packs || []).map((p) => (
                  <option key={p.code} value={p.code}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          <h2>题量</h2>
          <div className="exam-chip-row">
            {COUNTS.map((c) => (
              <button
                key={c}
                type="button"
                className={`mode-chip ${count === c ? 'active' : ''}`}
                onClick={() => setCount(c)}
              >
                {c} 题
              </button>
            ))}
          </div>

          <h2>题型</h2>
          <div className="exam-chip-row">
            {TYPE_OPTIONS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`mode-chip ${types.includes(t.id) ? 'active' : ''}`}
                onClick={() => toggleType(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <p className="muted exam-type-hint">
            英选中 / 中选英：四选一；填空：例句挖空；默写单词 / 句子：看中文写英文。可多选混合。
          </p>

          <div className="cta-row" style={{ marginTop: 20 }}>
            <button
              type="button"
              className="btn primary"
              disabled={busy}
              onClick={startExam}
            >
              {busy ? '出题中…' : '开始考试'}
            </button>
            <Link className="btn outline" to="/learn">
              先去学新词
            </Link>
          </div>
        </section>

        {history.length ? (
          <section className="exam-history">
            <h2>最近成绩</h2>
            <div className="exam-history-list">
              {history.map((h) => (
                <article key={h.id} className="exam-history-item">
                  <strong>
                    {h.score}/{h.total}（{h.percent}%）
                  </strong>
                  <span className="muted">
                    {h.config?.scope || 'learned'} · {h.submitted_at}
                  </span>
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    );
  }

  if (step === 'taking' && current) {
    return (
      <div className="page exam-page">
        <header className="page-head">
          <h1>答题中</h1>
          <p className="page-head-sub">
            第 {index + 1} / {questions.length} 题 · 已答 {answeredCount} 题
          </p>
        </header>

        <div className="cta-row exam-top-actions">
          <button
            type="button"
            className="btn outline"
            onClick={submitExam}
            disabled={busy}
          >
            {busy ? '交卷中…' : '提前交卷'}
          </button>
          <button type="button" className="btn outline" onClick={restart}>
            放弃重开
          </button>
        </div>

        {error ? <p className="error">{error}</p> : null}

        <div className="exam-progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${Math.round(((index + 1) / questions.length) * 100)}%`,
            }}
          />
        </div>

        <article className="exam-question-card">
          <p className="exam-q-type">
            {TYPE_LABEL[current.type] || current.type} · {current.promptLabel}
          </p>
          <div className="exam-prompt-row">
            <h2
              className={`exam-prompt ${
                current.type === 'fill_blank' ? 'is-cloze' : ''
              }`}
            >
              {current.prompt}
            </h2>
          </div>
          {current.hint ? (
            <p className="exam-hint">提示：{current.hint}</p>
          ) : null}

          {current.input === 'choice' ||
          current.type === 'en2cn' ||
          current.type === 'cn2en' ? (
            <div className="exam-options">
              {(current.options || []).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`exam-option ${
                    answers[current.id] === opt ? 'selected' : ''
                  }`}
                  onClick={() => choose(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            <div className="exam-write-box">
              {current.input === 'textarea' ? (
                <textarea
                  className="exam-write-input"
                  rows={4}
                  value={answers[current.id] || ''}
                  placeholder={current.placeholder || '请输入答案'}
                  onChange={(e) => choose(e.target.value)}
                />
              ) : (
                <input
                  className="exam-write-input"
                  type="text"
                  value={answers[current.id] || ''}
                  placeholder={current.placeholder || '请输入答案'}
                  onChange={(e) => choose(e.target.value)}
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
              )}
              <p className="muted exam-write-tip">
                {current.type === 'write_sentence'
                  ? '尽量写出完整句子；标点与大小写不影响判分，接近正确也可得分。'
                  : current.type === 'fill_blank'
                    ? '根据空缺处语境填入英文词；可参考上方中文提示。'
                    : '请写出英文词条；不区分大小写。'}
              </p>
            </div>
          )}
        </article>

        <div className="cta-row exam-nav-row">
          <button
            type="button"
            className="btn outline"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
          >
            上一题
          </button>
          {index < questions.length - 1 ? (
            <button
              type="button"
              className="btn primary"
              disabled={!currentAnswered}
              onClick={() => setIndex((i) => i + 1)}
            >
              下一题
            </button>
          ) : (
            <button
              type="button"
              className="btn primary"
              disabled={busy}
              onClick={submitExam}
            >
              {busy ? '交卷中…' : '交卷'}
            </button>
          )}
        </div>
      </div>
    );
  }

  if (step === 'result' && result) {
    const items = showWrongOnly
      ? result.result?.wrong || []
      : result.result?.items || [];
    return (
      <div className="page exam-page">
        <header className="page-head">
          <h1>考试结果</h1>
          <p className="page-head-sub">对照错题巩固，再回到学习队列继续刷。</p>
        </header>

        <section className="exam-score-panel">
          <div className="exam-score-main">
            <strong>
              {result.score}/{result.total}
            </strong>
            <span>正确率 {result.percent}%</span>
          </div>
          <p className="muted">
            {result.percent >= 90
              ? '很扎实，可以挑战更大范围或更多题量。'
              : result.percent >= 70
                ? '整体不错，优先消化错题。'
                : '先回学新词/复习，再考一轮。'}
          </p>
        </section>

        <div className="cta-row" style={{ marginBottom: 16 }}>
          <button type="button" className="btn primary" onClick={restart}>
            再考一次
          </button>
          <Link className="btn outline" to="/review">
            去复习
          </Link>
          <Link className="btn outline" to="/learn">
            学新词
          </Link>
          <button
            type="button"
            className={`btn outline ${showWrongOnly ? 'active-soft' : ''}`}
            onClick={() => setShowWrongOnly((v) => !v)}
          >
            {showWrongOnly ? '看全部题' : '只看错题'}
          </button>
        </div>

        <div className="exam-review-list">
          {items.map((item) => (
            <article
              key={item.id}
              className={`exam-review-item ${
                item.correct ? 'ok' : item.partial ? 'partial' : 'bad'
              }`}
            >
              <div className="exam-review-top">
                <span>
                  {item.correct
                    ? '正确'
                    : item.partial
                      ? '部分正确'
                      : '错误'}
                  {' · '}
                  {TYPE_LABEL[item.type] || item.type}
                </span>
                <span className="muted">
                  第 {item.week} 阶段 · {item.pack_name}
                </span>
              </div>
              <p>
                <strong>{item.prompt}</strong>
              </p>
              <p className="muted">
                你的答案：{item.given || '（未作答）'}
              </p>
              {!item.correct ? (
                <p>
                  正确答案：<strong>{item.answer}</strong>
                </p>
              ) : null}
              <p className="exam-review-pair">
                {item.term} · {item.meaning_cn}
              </p>
            </article>
          ))}
          {!items.length ? (
            <p className="muted">没有错题，全部正确。</p>
          ) : null}
        </div>
      </div>
    );
  }

  return <p className="muted">加载中…</p>;
}
