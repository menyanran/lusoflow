/* =========================================================
   Web Speech API helper for Portuguese pronunciation
   Supports pt-BR and pt-PT, normal (0.95) and slow (0.68)
   ========================================================= */
(function (global) {
  const LusoFlow = (global.LusoFlow = global.LusoFlow || {});

  let voicesCache = [];
  function loadVoices() {
    if (!("speechSynthesis" in global)) return [];
    voicesCache = global.speechSynthesis.getVoices() || [];
    return voicesCache;
  }

  if ("speechSynthesis" in global) {
    loadVoices();
    global.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function pickPortugueseVoice(variant) {
    const voices = voicesCache.length ? voicesCache : loadVoices();
    const target = (variant || "pt-BR").toLowerCase();
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase() === target) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(target.split("-")[0])) ||
      null
    );
  }

  LusoFlow.Speech = {
    isSupported() {
      return "speechSynthesis" in global;
    },
    stop() {
      if ("speechSynthesis" in global) {
        global.speechSynthesis.cancel();
      }
    },
    speak(text, { variant = "pt-BR", slow = false, onStart, onEnd } = {}) {
      if (!("speechSynthesis" in global)) {
        if (onEnd) onEnd();
        return false;
      }
      global.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = variant;
      utter.rate = slow ? 0.68 : 0.94;
      const voice = pickPortugueseVoice(variant);
      if (voice) utter.voice = voice;
      utter.onstart = () => onStart && onStart();
      utter.onend = () => onEnd && onEnd();
      utter.onerror = () => onEnd && onEnd();
      global.speechSynthesis.speak(utter);
      return true;
    },
  };
})(window);
