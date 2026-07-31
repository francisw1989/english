import React, { useEffect, useRef, useState } from 'react';
import { useWordTip } from '../wordTip';

/** Split English text into word / non-word tokens for per-word right-click speech. */
export function tokenize(text) {
  return String(text || '')
    .split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/g)
    .filter((t) => t !== '');
}

export function cleanWord(token) {
  return token.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '');
}

const STOP_WORDS = new Set(
  [
    'a',
    'an',
    'the',
    'and',
    'or',
    'but',
    'if',
    'of',
    'to',
    'in',
    'on',
    'at',
    'for',
    'from',
    'by',
    'with',
    'as',
    'is',
    'are',
    'was',
    'were',
    'be',
    'been',
    'being',
    'am',
    'do',
    'does',
    'did',
    'have',
    'has',
    'had',
    'will',
    'would',
    'can',
    'could',
    'should',
    'may',
    'might',
    'must',
    'shall',
    'i',
    'you',
    'he',
    'she',
    'it',
    'we',
    'they',
    'me',
    'him',
    'her',
    'us',
    'them',
    'my',
    'your',
    'his',
    'its',
    'our',
    'their',
    'this',
    'that',
    'these',
    'those',
    'while',
    'when',
    'where',
    'which',
    'who',
    'whom',
    'what',
    'how',
    'not',
    'no',
    'so',
    'than',
    'too',
    'very',
    'just',
    'also',
    'into',
    'over',
    'after',
    'before',
    'about',
    'up',
    'out',
    'off',
  ].map((w) => w.toLowerCase())
);

function hashSeed(str) {
  let h = 2166136261;
  const s = String(str || '');
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffle(items, seed) {
  const arr = [...items];
  let s = seed || 1;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Recite levels: 0 = show all; 1..4 hide more content words. */
export const RECITE_LEVELS = 4;
const HIDE_RATIOS = [0, 0.28, 0.5, 0.72, 0.9];

/**
 * Pick which word-token indexes to hide at a recite level.
 * Prefer content words; keep function words as scaffolding.
 */
export function pickHiddenIndexes(text, level, seedKey = '') {
  const lv = Math.max(0, Math.min(RECITE_LEVELS, Number(level) || 0));
  if (lv === 0) return new Set();

  const parts = tokenize(text);
  const wordIndexes = [];
  parts.forEach((part, i) => {
    if (!/^[A-Za-z]/.test(part)) return;
    const w = cleanWord(part);
    if (!w) return;
    wordIndexes.push({
      index: i,
      word: w,
      content: !STOP_WORDS.has(w.toLowerCase()),
    });
  });

  let candidates = wordIndexes.filter((w) => w.content);
  if (candidates.length < 2) candidates = wordIndexes;
  if (!candidates.length) return new Set();

  const shuffled = seededShuffle(candidates, hashSeed(`${seedKey}|${text}`));
  const ratio = HIDE_RATIOS[lv];
  const count = Math.max(1, Math.round(candidates.length * ratio));
  return new Set(shuffled.slice(0, Math.min(count, shuffled.length)).map((w) => w.index));
}

function blankStatusClass(status) {
  if (status === 'ok') return 'is-ok';
  if (status === 'bad') return 'is-bad';
  return '';
}

const PEEK_MS = 1800;

export default function SpeakableText({
  text,
  as: Tag = 'p',
  className = '',
  title = '右键查看释义并朗读',
  localHints = null,
  hiddenIndexes = null,
  revealedIndexes = null,
  onBlankClick = null,
  blankValues = null,
  blankStatuses = null,
  onBlankChange = null,
  editableBlanks = false,
}) {
  const { showWord } = useWordTip();
  const parts = tokenize(text);
  const hidden = hiddenIndexes || new Set();
  const revealed = revealedIndexes || new Set();
  const values = blankValues || {};
  const statuses = blankStatuses || {};
  const [peekIndex, setPeekIndex] = useState(null);
  const peekTimer = useRef(null);

  useEffect(() => {
    setPeekIndex(null);
    if (peekTimer.current) clearTimeout(peekTimer.current);
  }, [text, hiddenIndexes]);

  useEffect(
    () => () => {
      if (peekTimer.current) clearTimeout(peekTimer.current);
    },
    []
  );

  function showPeek(index) {
    if (peekTimer.current) clearTimeout(peekTimer.current);
    setPeekIndex(index);
    peekTimer.current = setTimeout(() => {
      setPeekIndex(null);
      peekTimer.current = null;
    }, PEEK_MS);
  }

  function resolveHint(word) {
    if (!localHints) return null;
    const lower = word.toLowerCase();
    if (localHints[lower]) return localHints[lower];
    for (const key of Object.keys(localHints)) {
      if (key.split(/\s+/).includes(lower)) return localHints[key];
    }
    return null;
  }

  function onWordContextMenu(e, word) {
    e.preventDefault();
    e.stopPropagation();
    if (!word) return;
    showWord(e, word, resolveHint(word));
  }

  return (
    <Tag className={`speakable-text ${className}`.trim()} title={title}>
      {parts.map((part, i) => {
        const isWord = /^[A-Za-z]/.test(part);
        if (!isWord) {
          return <React.Fragment key={`${i}-${part}`}>{part}</React.Fragment>;
        }
        const word = cleanWord(part);
        const isHidden = hidden.has(i) && !revealed.has(i);
        if (isHidden) {
          if (editableBlanks) {
            const widthCh = Math.max(3, Math.min(14, part.length + 1));
            return (
              <span key={`${i}-blank`} className="recite-blank-wrap">
                <input
                  type="text"
                  className={`recite-blank-input ${blankStatusClass(statuses[i])}`.trim()}
                  value={values[i] ?? ''}
                  size={widthCh}
                  style={{ width: `${widthCh}ch` }}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  aria-label={`填空：约 ${part.length} 个字母`}
                  title="输入单词；双击弹出提示"
                  onClick={(e) => e.stopPropagation()}
                  onDoubleClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    showPeek(i);
                  }}
                  onChange={(e) => {
                    onBlankChange?.(i, e.target.value);
                  }}
                  onKeyDown={(e) => {
                    e.stopPropagation();
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      e.currentTarget.blur();
                    }
                  }}
                />
                {peekIndex === i ? (
                  <span className="recite-peek-bubble" role="status">
                    {part}
                  </span>
                ) : null}
              </span>
            );
          }
          return (
            <button
              key={`${i}-blank`}
              type="button"
              className="recite-blank"
              title="点击暂时显示"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onBlankClick?.(i);
              }}
            >
              {'_'.repeat(Math.max(3, Math.min(10, part.length)))}
            </button>
          );
        }
        return (
          <span
            key={`${i}-${part}`}
            className="speakable-word"
            onContextMenu={(e) => onWordContextMenu(e, word)}
          >
            {part}
          </span>
        );
      })}
    </Tag>
  );
}
