// Keep just the current prompt's recording. A late microphone grant must not
// start recording after the learner has moved to a different question.
export function createRecorder(platform,onChange) {
  const supported = Boolean(platform.isSecureContext && platform.navigator?.mediaDevices?.getUserMedia &&
    platform.MediaRecorder && platform.URL?.createObjectURL);
  let key, phase = "idle", url = "", generation = 0, stream, media, timer;
  const state = () => ({supported,key,phase,url});
  function release() {
    platform.clearTimeout(timer);
    timer = undefined;
    if (media) {
      media.ondataavailable = media.onstop = media.onerror = null;
      if (media.state !== "inactive") { try { media.stop(); } catch { /* Already stopping. */ } }
    }
    media = undefined;
    for (const track of stream?.getTracks() || []) track.stop();
    stream = undefined;
  }
  function clear() {
    generation++;
    release();
    if (url) platform.URL.revokeObjectURL(url);
    key = undefined;
    phase = "idle";
    url = "";
    onChange();
  }
  function fail() {
    generation++;
    release();
    phase = "unavailable";
    onChange();
  }
  function stop() {
    if (phase !== "recording") return;
    phase = "stopping";
    onChange();
    try { media.stop(); } catch { fail(); }
  }
  async function start(prompt) {
    if (!supported || ["requesting","recording","stopping"].includes(phase)) return;
    clear();
    const token = generation;
    key = prompt;
    phase = "requesting";
    onChange();
    try {
      const incoming = await platform.navigator.mediaDevices.getUserMedia({audio:true});
      if (token !== generation) { incoming.getTracks().forEach(track => track.stop()); return; }
      stream = incoming;
      media = new platform.MediaRecorder(stream);
      const pieces = [];
      media.ondataavailable = e => { if (e.data?.size > 0) pieces.push(e.data); };
      media.onerror = () => { if (token === generation) fail(); };
      media.onstop = () => {
        if (token !== generation) return;
        const type = media.mimeType || pieces[0]?.type;
        release();
        if (!pieces.length) { fail(); return; }
        try {
          const clip = new platform.Blob(pieces,{type});
          url = platform.URL.createObjectURL(clip);
          phase = "ready";
          onChange();
        } catch { fail(); }
      };
      media.start();
      phase = "recording";
      timer = platform.setTimeout(stop,60000);
      onChange();
    } catch { if (token === generation) fail(); }
  }
  function finishCapture() {
    if (phase === "requesting") clear();
    else if (phase === "recording") stop();
  }
  return {state,start,stop,clear,finishCapture};
}
