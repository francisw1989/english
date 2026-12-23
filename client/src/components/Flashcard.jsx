import React, { useMemo, useRef, useState } from 'react';
import SpeakButton from './SpeakButton';
import { speak, stopSpeaking } from '../speak';
import SpeakableText, {
  pickHiddenIndexes,
  RECITE_LEVELS,
  tokenize,
  cleanWord,
} from './SpeakableText';
import { useWordTip } from '../wordTip';

const RATINGS = [
  { value: 0, label: '忘记', hint: 'Again', className: 'again' },
  { value: 1, label: '困难', hint: 'Hard', className: 'hard' },
  { value: 2, label: '认识', hint: 'Good', className: 'good' },
  { value: 3, label: '简单', hint: 'Easy', className: 'easy' },
];

const MODES = [
  { id: 'look', label: '看', hint: '认词读句' },
  { id: 'recite', label: '背', hint: '遮词背句' },
  { id: 'write', label: '写', hint: '默写整句' },
];

const LOOP_GAP_MS = 900;

function normalizeSentence(text) {
  return String(text || '')
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, ' ');
}

function wordsOnly(text) {
  return tokenize(text)
    .filter((p) => /^[A-Za-z]/.test(p))
    .map((p) => cleanWord(p).toLowerCase())
    .filter(Boolean);
}

function gradeDictation(answer, expected) {
  const aNorm = normalizeSentence(answer);
  const eNorm = normalizeSentence(expected);
  const exact = aNorm === eNorm;
  const aWords = wordsOnly(answer);
  const eWords = wordsOnly(expected);
  const maxLen = Math.max(aWords.length, eWords.length);
  const tokens = [];
  let correct = 0;

  for (let i = 0; i < maxLen; i += 1) {
    const expectedWord = eWords[i] || '';
    const got = aWords[i] || '';
    const ok = Boolean(expectedWord) && got === expectedWord;
    if (ok) correct += 1;
    tokens.push({
      expected: expectedWord || '—',
      got: got || '（缺）',
      ok,
      extra: !expectedWord && Boolean(got),
    });
  }

  return {
    exact,
    tokens,
    score: Math.round((correct / Math.max(eWords.length, 1)) * 100),
    correct,
    total: eWords.length,
  };
}

function stop(e) {
  e.preventDefault();
  e.stopPropagation();
}

export default function Flashcard({
  card,
  onRate,
  disabled,
  onSave,
  saving,
  onPrev,
  canPrev,
}) {
  const [mode, setMode] = useState('look');
  const [reciteLevel, setReciteLevel] = useState(1);
  const [blankAnswers, setBlankAnswers] = useState({});
  const [blankStatuses, setBlankStatuses] = useState({});
  const [showFullSentence, setShowFullSentence] = useState(false);
  const [showExampleCn, setShowExampleCn] = useState(false);
  const [dictationDraft, setDictationDraft] = useState('');
  const [dictationResult, setDictationResult] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    meaning_cn: '',
    example_en: '',
    example_cn: '',
    phonetic: '',
  });
  const [editError, setEditError] = useState('');
  const [showMeaning, setShowMeaning] = useState(false);
  const [looping, setLooping] = useState(false);
  const loopRef = useRef({ active: false, gen: 0, timer: null, watchdog: null });
  const { showWord } = useWordTip();

  function clearLoopTimers() {
    const st = loopRef.current;
    st.active = false;
    st.gen += 1;
    if (st.timer) {
      clearTimeout(st.timer);
      st.timer = null;
    }
    if (st.watchdog) {
      clearTimeout(st.watchdog);
      st.watchdog = null;
    }
  }

  function stopLoop() {
    if (!loopRef.current.active) return;
    clearLoopTimers();
    setLooping(false);
    stopSpeaking();
  }

  function startLoop() {
    const st = loopRef.current;
    if (st.active) return;
    st.active = true;
    st.gen += 1;
    const gen = st.gen;
    setLooping(true);

    const scheduleNext = () => {
      if (!st.active || gen !== st.gen) return;
      if (st.timer) clearTimeout(st.timer);
      st.timer = setTimeout(run, LOOP_GAP_MS);
    };

    const run = () => {
      if (!st.active || gen !== st.gen) return;
      let advanced = false;
      const advance = () => {
        if (advanced) return;
        advanced = true;
        if (st.watchdog) {
          clearTimeout(st.watchdog);
          st.watchdog = null;
        }
        scheduleNext();
      };
      const ok = speak(card.example_en, {
        rate: 0.92,
        onEnd: advance,
        onError: advance,
      });
      if (!ok) {
        // eslint-disable-next-line no-alert
        alert('当前浏览器不支持语音朗读，请换 Chrome / Edge / Safari 再试。');
        stopLoop();
        return;
      }
      // 兜底：部分浏览器不触发 onend，按句长估算后继续下一轮
      const est = Math.max(2500, String(card.example_en || '').length * 110 + 2500);
      st.watchdog = setTimeout(advance, est);
    };

    run();
  }

  React.useEffect(
    () => () => {
      clearLoopTimers();
      stopSpeaking();
    },
    []
  );

  // 空格键切换循环播放（输入框聚焦、编辑状态时不触发）
  React.useEffect(() => {
    function onKeyDown(e) {
      if (e.key !== ' ' && e.code !== 'Space') return;
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (editing || disabled) return;
      const t = e.target;
      const tag = t && t.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        (t && t.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      if (looping) stopLoop();
      else startLoop();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editing, disabled, looping, card.id, card.example_en]);

  React.useEffect(() => {
    clearLoopTimers();
    setLooping(false);
    setMode('look');
    setReciteLevel(1);
    setBlankAnswers({});
    setBlankStatuses({});
    setShowFullSentence(false);
    setShowExampleCn(false);
    setShowMeaning(false);
    setDictationDraft('');
    setDictationResult(null);
    setShowAnswer(false);
    setEditing(false);
    setEditError('');
    setEditForm({
      meaning_cn: card.meaning_cn || '',
      example_en: card.example_en || '',
      example_cn: card.example_cn || '',
      phonetic: card.phonetic || '',
    });
  }, [card.id, card.example_en, card.meaning_cn, card.example_cn, card.phonetic]);

  function startEdit(e) {
    stop(e);
    setEditForm({
      meaning_cn: card.meaning_cn || '',
      example_en: card.example_en || '',
      example_cn: card.example_cn || '',
      phonetic: card.phonetic || '',
    });
    setEditError('');
    setEditing(true);
  }

  function cancelEdit(e) {
    stop(e);
    setEditing(false);
    setEditError('');
  }

  async function saveEdit(e) {
    stop(e);
    if (!onSave || saving) return;
    const payload = {
      meaning_cn: editForm.meaning_cn.trim(),
      example_en: editForm.example_en.trim(),
      example_cn: editForm.example_cn.trim(),
      phonetic: editForm.phonetic.trim(),
    };
    if (!payload.meaning_cn) {
      setEditError('请填写中文释义');
      return;
    }
    if (!payload.example_en) {
      setEditError('请填写英文例句');
      return;
    }
    setEditError('');
    try {
      await onSave(payload);
      setEditing(false);
    } catch (err) {
      setEditError(err.message || '保存失败');
    }
  }

  const localHints = useMemo(() => {
    const hint = {
      term: card.term,
      meaning_cn: card.meaning_cn,
      pack_name: card.pack_name || '',
    };
    const map = { [card.term.toLowerCase()]: hint };
    card.term
      .toLowerCase()
      .split(/\s+/)
      .forEach((part) => {
        if (part) map[part] = hint;
      });
    return map;
  }, [card.term, card.meaning_cn, card.pack_name]);

  const activeReciteLevel = mode === 'recite' ? reciteLevel : 0;
  const hiddenIndexes = useMemo(
    () =>
      pickHiddenIndexes(card.example_en, activeReciteLevel, String(card.id)),
    [card.example_en, card.id, activeReciteLevel]
  );

  function onTermContextMenu(e) {
    stop(e);
    showWord(e, card.term, {
      term: card.term,
      meaning_cn: card.meaning_cn,
      pack_name: card.pack_name || '',
    });
  }

  function switchMode(next) {
    setMode(next);
    setBlankAnswers({});
    setBlankStatuses({});
    setShowFullSentence(false);
    setDictationResult(null);
    setShowAnswer(false);
    if (next === 'recite') {
      setReciteLevel(1);
      setShowExampleCn(false);
    } else if (next === 'write') {
      setShowExampleCn(false);
      setDictationDraft('');
    } else {
      setShowExampleCn(false);
    }
  }

  function onBlankChange(index, value) {
    setBlankAnswers((prev) => ({ ...prev, [index]: value }));
    setBlankStatuses((prev) => {
      if (!(index in prev)) return prev;
      const next = { ...prev };
      delete next[index];
      return next;
    });
  }

  function checkBlanks() {
    const parts = tokenize(card.example_en);
    const next = {};
    hiddenIndexes.forEach((index) => {
      const expected = cleanWord(parts[index] || '').toLowerCase();
      const got = cleanWord(blankAnswers[index] || '').toLowerCase();
      next[index] = expected && got === expected ? 'ok' : 'bad';
    });
    setBlankStatuses(next);
  }

  function resetReciteBlanks() {
    setBlankAnswers({});
    setBlankStatuses({});
  }

  return (
    <div className="card-wrap">
      <div className={`study-card flashcard mode-${mode}`}>
        <div className="study-card-top">
          <div className="study-card-heading">
            <h2
              className={`term speakable-word ${card.term.length > 42 ? 'is-phrase' : ''}`}
              title="右键查看释义并朗读"
              onContextMenu={onTermContextMenu}
            >
              {card.term}
            </h2>
            {!editing && card.meaning_cn ? (
              <div className="study-card-sub">
                {showMeaning ? (
                  <span className="study-card-meaning-inline">{card.meaning_cn}</span>
                ) : null}
                <button
                  type="button"
                  className={`meaning-toggle ${showMeaning ? 'is-on' : ''}`}
                  aria-label={showMeaning ? '隐藏释义' : '显示释义'}
                  title={showMeaning ? '隐藏释义' : '显示释义'}
                  onClick={(e) => {
                    stop(e);
                    setShowMeaning((v) => !v);
                  }}
                >
                  <span className="meaning-toggle-icon" aria-hidden="true" />
                </button>
              </div>
            ) : null}
            {!editing && card.phonetic ? (
              <p className="phonetic">{card.phonetic}</p>
            ) : null}
          </div>
          <div className="term-row-actions">
            {onPrev ? (
              <button
                type="button"
                className="btn outline"
                disabled={disabled || !canPrev || editing}
                onClick={(e) => {
                  stop(e);
                  onPrev();
                }}
                title="查看上一个背过的词"
              >
                上一个
              </button>
            ) : null}
            <SpeakButton
              text={card.term}
              label={card.term.length > 42 ? '朗读' : '读词'}
              stopPropagation
              onSpeak={stopLoop}
            />
            {onSave && !editing ? (
              <button
                type="button"
                className="btn outline"
                disabled={disabled || saving}
                onClick={startEdit}
              >
                编辑
              </button>
            ) : null}
          </div>
        </div>

        {editing ? (
          <div
            className="card-edit-form"
            onClick={stop}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <label>
              音标
              <input
                value={editForm.phonetic}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, phonetic: e.target.value }))
                }
                placeholder="可选"
              />
            </label>
            <label>
              中文释义 *
              <input
                value={editForm.meaning_cn}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, meaning_cn: e.target.value }))
                }
                placeholder="中文释义"
              />
            </label>
            <label>
              英文例句 *
              <textarea
                rows={3}
                value={editForm.example_en}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, example_en: e.target.value }))
                }
                placeholder="英文例句"
              />
            </label>
            <label>
              中文例句
              <textarea
                rows={2}
                value={editForm.example_cn}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, example_cn: e.target.value }))
                }
                placeholder="中文翻译"
              />
            </label>
            {editError ? <p className="error">{editError}</p> : null}
            <div className="cta-row">
              <button
                type="button"
                className="btn primary"
                disabled={saving}
                onClick={saveEdit}
              >
                {saving ? '保存中…' : '保存'}
              </button>
              <button
                type="button"
                className="btn outline"
                disabled={saving}
                onClick={cancelEdit}
              >
                取消
              </button>
            </div>
          </div>
        ) : (
          <>
            <section className="study-card-body sentence-practice">
              <div className="practice-head">
                <span className="practice-label">例句练习</span>
                <div className="mode-switch" role="tablist" aria-label="例句练习方式">
                  {MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      role="tab"
                      aria-selected={mode === m.id}
                      className={`mode-chip ${mode === m.id ? 'active' : ''}`}
                      onClick={(e) => {
                        stop(e);
                        switchMode(m.id);
                      }}
                      title={m.hint}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="practice-content">
                {mode === 'look' ? (
                  <SpeakableText
                    text={card.example_en}
                    className="example"
                    localHints={localHints}
                  />
                ) : null}

                {mode === 'recite' ? (
                  <>
                    <SpeakableText
                      text={card.example_en}
                      className="example is-reciting"
                      localHints={localHints}
                      hiddenIndexes={hiddenIndexes}
                      editableBlanks
                      blankValues={blankAnswers}
                      blankStatuses={blankStatuses}
                      onBlankChange={onBlankChange}
                    />
                    {showFullSentence ? (
                      <SpeakableText
                        text={card.example_en}
                        className="example recite-full-sentence"
                        localHints={localHints}
                      />
                    ) : null}
                    <p className="practice-meta">
                      遮挡 {reciteLevel}/{RECITE_LEVELS} · 双击空格可看提示
                    </p>
                  </>
                ) : null}

                {mode === 'write' ? (
                  <div className="dictation-panel">
                    <textarea
                      className="dictation-input"
                      rows={3}
                      value={dictationDraft}
                      placeholder="在此默写英文整句…"
                      onChange={(e) => {
                        setDictationDraft(e.target.value);
                        setDictationResult(null);
                      }}
                      onClick={stop}
                    />
                    {dictationResult ? (
                      <div
                        className={`dictation-result ${
                          dictationResult.exact ? 'ok' : 'partial'
                        }`}
                      >
                        <p className="dictation-score">
                          {dictationResult.exact
                            ? '完全正确'
                            : `正确率 ${dictationResult.score}%（${dictationResult.correct}/${dictationResult.total}）`}
                        </p>
                        <div className="dictation-tokens">
                          {dictationResult.tokens.map((t, i) => (
                            <span
                              key={`${i}-${t.expected}`}
                              className={`dictation-token ${
                                t.ok ? 'ok' : t.extra ? 'extra' : 'bad'
                              }`}
                              title={
                                t.ok
                                  ? t.expected
                                  : `你写：${t.got} · 应为：${t.expected}`
                              }
                            >
                              {t.ok ? t.expected : t.got}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : null}
                    {showAnswer ? (
                      <SpeakableText
                        text={card.example_en}
                        className="example dictation-answer"
                        localHints={localHints}
                      />
                    ) : null}
                  </div>
                ) : null}

                {showExampleCn && card.example_cn ? (
                  <p className="example-cn">{card.example_cn}</p>
                ) : null}
              </div>

              <div className="practice-toolbar" aria-label="练习操作">
                <div className="practice-toolbar-main">
                  {mode === 'recite' ? (
                    <>
                      <button
                        type="button"
                        className="btn outline"
                        onClick={(e) => {
                          stop(e);
                          checkBlanks();
                        }}
                      >
                        检查填空
                      </button>
                      <button
                        type="button"
                        className="btn outline"
                        onClick={(e) => {
                          stop(e);
                          resetReciteBlanks();
                          setShowFullSentence(false);
                          setReciteLevel((lv) =>
                            lv >= RECITE_LEVELS ? 1 : lv + 1
                          );
                        }}
                      >
                        {reciteLevel >= RECITE_LEVELS ? '从头再背' : '再遮一点'}
                      </button>
                      <button
                        type="button"
                        className={`btn outline ${showFullSentence ? 'active-soft' : ''}`}
                        onClick={(e) => {
                          stop(e);
                          setShowFullSentence((v) => !v);
                        }}
                      >
                        {showFullSentence ? '收起全文' : '看全文'}
                      </button>
                    </>
                  ) : null}

                  {mode === 'write' ? (
                    <>
                      <button
                        type="button"
                        className="btn primary"
                        disabled={!dictationDraft.trim()}
                        onClick={(e) => {
                          stop(e);
                          setDictationResult(
                            gradeDictation(dictationDraft, card.example_en)
                          );
                          setShowAnswer(false);
                        }}
                      >
                        检查
                      </button>
                      <button
                        type="button"
                        className="btn outline"
                        onClick={(e) => {
                          stop(e);
                          setDictationDraft('');
                          setDictationResult(null);
                          setShowAnswer(false);
                        }}
                      >
                        重写
                      </button>
                      <button
                        type="button"
                        className="btn outline"
                        onClick={(e) => {
                          stop(e);
                          setShowAnswer((v) => !v);
                        }}
                      >
                        {showAnswer ? '藏答案' : '看答案'}
                      </button>
                    </>
                  ) : null}
                </div>

                <div className="practice-toolbar-side">
                  <button
                    type="button"
                    className={`btn soft-loop ${looping ? 'is-on' : ''}`}
                    aria-pressed={looping}
                    title={
                      looping
                        ? '停止循环播放（空格键）'
                        : '循环播放例句（空格键）'
                    }
                    onClick={(e) => {
                      stop(e);
                      if (looping) stopLoop();
                      else startLoop();
                    }}
                  >
                    <span className="loop-icon" aria-hidden="true">
                      ↻
                    </span>
                    <span>{looping ? '停止循环' : '循环播放'}</span>
                    <kbd className="loop-kbd">空格</kbd>
                  </button>
                  <SpeakButton
                    text={card.example_en}
                    label="听句子"
                    className="soft-mint"
                    stopPropagation
                    onSpeak={stopLoop}
                  />
                  {card.example_cn ? (
                    <button
                      type="button"
                      className={`btn soft-peach ${showExampleCn ? 'is-on' : ''}`}
                      onClick={(e) => {
                        stop(e);
                        setShowExampleCn((v) => !v);
                      }}
                    >
                      {showExampleCn ? '收起中文' : '句子中文'}
                    </button>
                  ) : null}
                </div>
              </div>
            </section>
          </>
        )}
      </div>

      {editing ? null : (
        <div className="rating-row">
          {RATINGS.map((r) => (
            <button
              key={r.value}
              type="button"
              className={`rate ${r.className}`}
              disabled={disabled}
              onClick={() => onRate(r.value)}
            >
              <span>{r.label}</span>
              <small>{r.hint}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
