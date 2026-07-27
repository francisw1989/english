import React, { useState } from 'react';
import SpeakButton from './SpeakButton';

const RATINGS = [
  { value: 0, label: '忘记', hint: 'Again', className: 'again' },
  { value: 1, label: '困难', hint: 'Hard', className: 'hard' },
  { value: 2, label: '认识', hint: 'Good', className: 'good' },
  { value: 3, label: '简单', hint: 'Easy', className: 'easy' },
];

export default function Flashcard({ card, onRate, disabled }) {
  const [flipped, setFlipped] = useState(false);

  React.useEffect(() => {
    setFlipped(false);
  }, [card.id]);

  return (
    <div className="card-wrap">
      <div className="pack-tag">
        第 {card.week || '-'} 周 · {card.pack_name}
      </div>
      <div
        className={`flashcard ${flipped ? 'flipped' : ''}`}
        role="button"
        tabIndex={0}
        onClick={() => setFlipped((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setFlipped((v) => !v);
          }
        }}
      >
        {!flipped ? (
          <div className="face front">
            <div className="term-row">
              <h2 className="term">{card.term}</h2>
              <SpeakButton text={card.term} label="读单词" stopPropagation />
            </div>
            {card.phonetic ? <p className="phonetic">{card.phonetic}</p> : null}
            <p className="example">{card.example_en}</p>
            <div className="speak-inline">
              <SpeakButton text={card.example_en} label="读例句" stopPropagation />
            </div>
            <p className="tap-hint">点击卡片查看释义</p>
          </div>
        ) : (
          <div className="face back">
            <div className="term-row">
              <h2 className="term">{card.term}</h2>
              <SpeakButton text={card.term} label="读单词" stopPropagation />
            </div>
            <p className="meaning">{card.meaning_cn}</p>
            <p className="example">{card.example_en}</p>
            <div className="speak-inline">
              <SpeakButton text={card.example_en} label="读例句" stopPropagation />
            </div>
            <p className="example-cn">{card.example_cn}</p>
          </div>
        )}
      </div>

      {flipped ? (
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
      ) : (
        <p className="muted center">先回忆含义，再翻面评分</p>
      )}
    </div>
  );
}
