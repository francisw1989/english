import React from 'react';
import { speak } from '../speak';

export default function SpeakButton({
  text,
  label = '朗读',
  className = '',
  stopPropagation = false,
  onSpeak = null,
}) {
  function handleClick(e) {
    if (stopPropagation) {
      e.preventDefault();
      e.stopPropagation();
    }
    onSpeak?.();
    const ok = speak(text);
    if (!ok) {
      // eslint-disable-next-line no-alert
      alert('当前浏览器不支持语音朗读，请换 Chrome / Edge / Safari 再试。');
    }
  }

  return (
    <button
      type="button"
      className={`speak-btn ${className}`.trim()}
      onClick={handleClick}
      aria-label={`朗读 ${text || ''}`}
      title="朗读"
    >
      <span>{label}</span>
      <span className="speak-icon" aria-hidden="true">
        ♪
      </span>
    </button>
  );
}
