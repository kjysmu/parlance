
// One player owns both the included dialogue recordings and device speech. Late
// media callbacks must never unlock an answer after the learner changes prompts.
function createListeningPlayer(platform,onChange = () => {}) {
  let synth;
  try { synth = platform.speechSynthesis; } catch { /* Bundled recordings and transcripts still work. */ }
  const canSpeak = Boolean(synth && platform.SpeechSynthesisUtterance);
  const canPlay = src => Boolean((src && platform.Audio) || canSpeak);
  let generation = 0, timer, media, utterance, active;
  let view = {phase:"idle"};
  const state = () => ({...view});
  function notify(phase) { view = {...view,phase}; onChange(state()); }
  function clearTimer() { platform.clearTimeout(timer); timer = undefined; }
  function clearMedia() {
    if (!media) return;
    media.onplaying = media.onended = media.onerror = null;
    media.pause(); media = undefined;
  }
  function stop() {
    generation++; clearTimer(); clearMedia();
    if (utterance) {
      utterance.onstart = utterance.onend = utterance.onerror = null;
      utterance = undefined; synth.cancel();
    }
    const old = active;
    active = undefined; view = {phase:"idle"};
    old?.onStop?.();
    onChange(state());
  }
  function play(options) {
    stop();
    const {key,lines,src,slow,onStart,onError,onStop} = options;
    const current = generation;
    const live = () => generation === current;
    let started = false;
    active = options; view = {key,slow:Boolean(slow),phase:"loading"}; onChange(state());
    function began() {
      if (!live()) return;
      clearTimer();
      if (!started) { started = true; onStart?.(); }
      if (live()) notify("playing");
    }
    function done() {
      if (!live()) return;
      if (!started) began();
      if (!live()) return;
      generation++; clearTimer(); clearMedia(); utterance = undefined; active = undefined;
      view = {key,phase:"ended",slow:Boolean(slow)}; onStop?.(); onChange(state());
    }
    function fail() {
      if (!live()) return;
      stop();
      view = {key,phase:"error",slow:Boolean(slow)}; onChange(state()); onError?.();
    }
    function watchdog(onTimeout) { clearTimer(); timer = platform.setTimeout(onTimeout,6500); }
    function speakLine(index) {
      if (!live()) return;
      if (!canSpeak || !lines?.[index]) { fail(); return; }
      try {
        const voices = synth.getVoices().filter(v => /^en(?:[-_]|$)/i.test(v.lang));
        const first = voices.find(v => /^en[-_]US/i.test(v.lang)) || voices[0];
        const voice = index % 2 ? voices.find(v => v !== first) || first : first;
        const msg = new platform.SpeechSynthesisUtterance(lines[index]);
        utterance = msg;
        if (voice) msg.voice = voice;
        msg.lang = voice?.lang || "en-US"; msg.rate = slow ? .76 : .98;
        msg.onstart = () => { if (utterance === msg) began(); };
        msg.onend = () => {
          if (!live() || utterance !== msg) return;
          began();
          if (index + 1 < lines.length) speakLine(index + 1); else done();
        };
        msg.onerror = () => { if (utterance === msg) fail(); };
        watchdog(fail);
        synth.speak(msg);
      } catch { fail(); }
    }
    if (!src || !platform.Audio) { speakLine(0); return; }
    let switched = false;
    function useSpeech() {
      if (!live() || switched) return;
      switched = true; clearTimer(); clearMedia(); speakLine(0);
    }
    try {
      const clip = new platform.Audio(src);
      media = clip;
      clip.playbackRate = slow ? .78 : 1;
      clip.preservesPitch = true;
      clip.onplaying = () => { if (media === clip) began(); };
      clip.onended = () => { if (media === clip) done(); };
      clip.onerror = useSpeech;
      watchdog(useSpeech);
      clip.play()?.catch(useSpeech);
    } catch { useSpeech(); }
  }
  return {state,play,stop,canPlay,canSpeak};
}

export { createListeningPlayer };
