/* JanSeva AI — voice layer
   ------------------------------------------------------------------
   Browser ki built-in Web Speech API use hoti hai:
     - speak()  : SpeechSynthesis — app Hindi me bolti hai
     - listen() : SpeechRecognition — user ki Hindi awaaz sunti hai
   Koi API key nahi, koi server nahi, koi paisa nahi.
   Chrome me sabse accha chalta hai. Mic fail ho toh app button
   mode me chalti rehti hai (app.js me fallback hai).
*/

const Voice = (() => {
  const synth = window.speechSynthesis || null;
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  /* Hindi voice dhoondho; na mile toh default voice chalegi */
  function hindiVoice() {
    if (!synth) return null;
    const voices = synth.getVoices();
    return voices.find(v => v.lang && v.lang.toLowerCase().startsWith('hi')) || null;
  }
  if (synth) synth.onvoiceschanged = () => hindiVoice();

  function speak(text) {
    if (!synth) return;
    synth.cancel(); // pehle wali awaaz band karo
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'hi-IN';
    utter.rate = 0.95; // thoda dheere, buzurgon ke liye saaf
    const v = hindiVoice();
    if (v) utter.voice = v;
    synth.speak(utter);
  }

  function stopSpeaking() { if (synth) synth.cancel(); }

  /* Ek baar suno. onResult(text) ya onError() call hoga. */
  function listen(onResult, onError) {
    if (!Recognition) { onError('unsupported'); return null; }
    const rec = new Recognition();
    rec.lang = 'hi-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 3;
    let done = false;

    rec.onresult = event => {
      if (done) return; done = true;
      const texts = [];
      for (let i = 0; i < event.results[0].length; i++) {
        texts.push(event.results[0][i].transcript);
      }
      onResult(texts);
    };
    rec.onerror = event => {
      if (done) return; done = true;
      onError(event.error || 'error');
    };
    rec.onend = () => {
      if (!done) { done = true; onError('no-speech'); }
    };

    try { rec.start(); } catch (e) { onError('error'); return null; }
    return rec;
  }

  return {
    speak,
    stopSpeaking,
    listen,
    canListen: !!Recognition,
    canSpeak: !!synth
  };
})();
