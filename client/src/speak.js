let preferredVoice = null;

function pickEnglishVoice() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  // 1.优先 Samantha (Mac高质量女声)
  let preferredVoice = voices.find(v => v.name.includes('Samantha'));

  // 2.其次 en‑US / en‑GB / en‑AU
  if (!preferredVoice) {
    preferredVoice = voices.find(v => /^en[-_](US|UK|GB|AU)/i.test(v.lang));
  }

  // 3.任意英文语音
  if (!preferredVoice) {
    preferredVoice = voices.find(v => /^en/i.test(v.lang));
  }

  // 4.兜底第一条语音
  if (!preferredVoice) {
    preferredVoice = voices[0];
  }

  console.log('preferredVoice', preferredVoice);
  return preferredVoice;
}


if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    preferredVoice = null;
    pickEnglishVoice();
  };
}

export function speak(
  text,
  { lang = 'en-US', rate = 0.92, onEnd, onError } = {}
) {
  if (!text || typeof window === 'undefined' || !window.speechSynthesis) {
    return false;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(String(text));
  utter.lang = lang;
  utter.rate = rate;
  if (onEnd) utter.onend = onEnd;
  if (onError) utter.onerror = onError;
  const voice = preferredVoice || pickEnglishVoice();
  console.log('voice', voice);
  if (voice) utter.voice = voice;
  window.speechSynthesis.speak(utter);
  return true;
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}
