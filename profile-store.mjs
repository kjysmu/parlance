const guestPrefix = "parlance.v1.";
const marker = "parlance.account.v1";
// Earlier releases can read this saved-record namespace alongside their bookmarks.
export const studyListPrefix = "saved.study-list.";
const legacyListPrefix = "@phrasebookStudyList.";
export const newId = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
export const validId = id => typeof id === "string" && /^[a-zA-Z0-9_-]{1,128}$/.test(id);
const profilePrefix = owner => owner ? "parlance.user." + owner + "." : guestPrefix;
const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
const isSession = key => key.startsWith("attempt.") || key.startsWith("flash.");
const deckKey = key => key.startsWith("attempt.") ? "deck." + key.slice(8) : "flashdeck." + key.slice(6);
const isRecordKey = key => typeof key === "string" && key.length <= 500 &&
  (/^(attempt|flash|saved|coach)\.[\w.+-]+$/.test(key) || ["preferences","activity.practice","activity.library","dialogueCue","library.beforeTone"].includes(key));

function validRecord(record) {
  if (!record || !isRecordKey(record.key) || !Number.isSafeInteger(record.t) || record.t < 0 || typeof record.w !== "string") return false;
  const {key,value,deck} = record;
  if (key.startsWith("saved.") || key === "dialogueCue") return typeof value === "boolean";
  if (key.startsWith("coach.")) return value===null || (isObject(value) && Number.isFinite(value.time) &&
    typeof value.original==="string" && typeof value.revision==="string" && typeof value.reason==="string");
  if (key === "preferences") return isObject(value);
  if (key === "library.beforeTone") return Array.isArray(value);
  if (key.startsWith("activity.")) return ["quiz","cards","speaking"].includes(value);
  if (!isObject(value) || value.id !== key.slice(key.indexOf(".") + 1) || !Number.isFinite(value.started)) return false;
  if (key.startsWith("flash.")) {
    const cards = value.cards || deck;
    return Array.isArray(cards) && cards.length > 0 && cards.every(id => typeof id === "string") &&
      Array.isArray(value.ratings) && value.ratings.length <= cards.length && value.ratings.every(Number.isFinite);
  }
  const count = value.deck?.length ?? deck?.cards?.length;
  if (!count || !Array.isArray(value.answers) || value.answers.length > count || !value.answers.every(Number.isInteger) ||
      !Number.isInteger(value.index) || value.index < 0 || value.index >= count || (value.finished && value.answers.length !== count)) return false;
  if (Array.isArray(value.deck)) return value.deck.every(item => item && typeof item.id === "string" && Array.isArray(item.order));
  return Array.isArray(deck?.cards) && Array.isArray(deck.ids) && deck.ids.every(id => typeof id === "string") &&
    deck.cards.every(card => Array.isArray(card) && typeof deck.ids[card[0]] === "string" && Array.isArray(card[1]) &&
      (!card[2] || (Array.isArray(card[4]) && card[4].every(i => typeof deck.ids[i] === "string"))));
}

function wins(next, old) {
  if (!old) return true;
  if (isSession(next.key)) {
    const progress = r => [Number(Boolean(r.finished)), (r.answers || r.ratings).length, r.index ?? 0];
    const a = progress(next.value), b = progress(old.value);
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] > b[i];
  }
  return next.t > old.t || (next.t === old.t && next.w > old.w);
}

export function createProfileStore(storage) {
  const memory = new Map(), listeners = new Set(), seenByOwner = new Map();
  function put(key, value, volatile = false) {
    const json = JSON.stringify(value);
    if (storage && !volatile) {
      try { storage.setItem(key,json); memory.delete(key); return; } catch { /* Keep using this browser session. */ }
    }
    memory.set(key,json);
  }
  function get(key) {
    try {
      const raw = memory.get(key) ?? storage?.getItem(key);
      if (raw != null) return JSON.parse(raw);
    } catch { /* A damaged browser entry has no usable value. */ }
  }
  function keys(prefix) {
    const names = new Set(memory.keys());
    try { for (const key of Object.keys(storage || {})) names.add(key); } catch { /* In-memory keys remain available. */ }
    return [...names].filter(key => key.startsWith(prefix)).map(key => key.slice(prefix.length));
  }
  const identity = value => validId(value?.id) && typeof value.username === "string" ? {id:value.id,username:value.username} : null;
  let user = identity(get(marker)), writer = get("parlance.device.v1"), clock = 0;
  if (!validId(writer)) { writer = newId(); put("parlance.device.v1",writer); }
  const tab = newId();
  const prefix = () => profilePrefix(user?.id);
  const notify = type => { for (const listener of listeners) listener(type); };
  function migrateStudyList(owner) {
    const base = profilePrefix(owner), legacy = base + legacyListPrefix;
    let changed = false;
    for (const id of keys(legacy)) {
      const key = studyListPrefix + id;
      if (!id || !isRecordKey(key) || get(legacy + id) !== true || get(base + key) !== undefined) continue;
      // Any explicit account edit takes precedence over a migrated selection.
      put(base + key,owner ? {value:true,t:0,w:""} : true);
      changed = true;
    }
    if (changed) put(base + (owner ? "@dirty" : "@revision"),newId());
  }
  migrateStudyList(null);
  if (user) migrateStudyList(user.id);
  function setUser(value) {
    const next = identity(value);
    put(marker,next);
    const changed = user?.id !== next?.id;
    user = next;
    if (changed) {
      migrateStudyList(user?.id);
      notify("scope");
    }
  }
  function record(key, owner) {
    const base = profilePrefix(owner), raw = get(base + key);
    if (raw === undefined) return;
    const entry = owner ? {key,...raw} : {key,value:raw,t:0,w:"guest"};
    if (isSession(key) && !entry.value?.deck && !entry.value?.cards) {
      const storedDeck = get(base + deckKey(key));
      entry.deck = owner ? storedDeck?.value : storedDeck;
    }
    return validRecord(entry) ? entry : undefined;
  }
  const records = owner => keys(profilePrefix(owner)).filter(isRecordKey).map(key => record(key,owner)).filter(Boolean);
  function setDirty() { if (user) put(prefix() + "@dirty",newId()); }
  function write(key,value,volatile = false) {
    if (!user) {
      put(guestPrefix + key,value,volatile);
      put(guestPrefix + "@revision",newId());
      return;
    }
    const t = clock = Math.max(Date.now(),clock + 1,(get(prefix() + key)?.t || 0) + 1);
    put(prefix() + key,{t,w:tab,value},volatile);
    setDirty();
    notify("write");
  }
  function merge(incoming) {
    const base = prefix();
    let changed = false;
    for (const next of incoming) {
      if (!wins(next,record(next.key,user.id))) continue;
      const {key,value,t,w,deck} = next;
      if (deck !== undefined) put(base + deckKey(key),{t,w,value:deck});
      put(base + key,{t,w,value},deck !== undefined && memory.has(base + deckKey(key)));
      changed = true;
    }
    if (changed) notify("merge");
    return changed;
  }
  function apply(snapshot) {
    if (!user || snapshot?.version !== 1 || snapshot.owner !== user.id || !Array.isArray(snapshot.records) || !snapshot.records.every(validRecord)) throw Error("Invalid progress snapshot");
    return merge(snapshot.records);
  }
  return {
    user:() => user, writer, setUser,
    read:key => user ? get(prefix() + key)?.value : get(prefix() + key), write,
    keys:group => keys(prefix() + group).map(suffix => group + suffix),
    volatile:key => memory.has(prefix() + key),
    available:() => Boolean(storage) && ![...memory.keys()].some(key => key.startsWith(prefix()) || key === marker),
    subscribe:fn => { listeners.add(fn); return () => listeners.delete(fn); },
    onStorage(key) {
      if (key === marker || key === null) {
        const next = identity(get(marker));
        if (user?.id !== next?.id) {
          user = next;
          migrateStudyList(user?.id);
          notify("scope");
          return;
        }
      }
      if (key === null || (key.startsWith(prefix()) && !key.slice(prefix().length).startsWith("@"))) notify("external");
    },
    snapshot:() => ({version:1,owner:user?.id,records:records(user?.id)}), apply,
    hasGuest:() => keys(guestPrefix).some(isRecordKey),
    imported:() => Boolean(user && get(prefix() + "@imported") === (get(guestPrefix + "@revision") || "legacy")),
    importGuest() {
      if (!user) return false;
      migrateStudyList(null);
      const selections = records(null).filter(record => !record.key.startsWith(studyListPrefix) || record.value === true);
      const changed = merge(selections);
      put(prefix() + "@imported",get(guestPrefix + "@revision") || "legacy");
      if (changed) { setDirty(); notify("write"); }
      return changed;
    },
    // Recheck every device on a fresh visit in case browser quota kept a downloaded record in memory.
    seen:() => seenByOwner.get(user?.id) || {}, rememberSeen:heads => seenByOwner.set(user.id,heads),
    meta:key => get(prefix() + "@" + key), setMeta:(key,value) => put(prefix() + "@" + key,value),
    clearDirty(rev) { if (get(prefix() + "@dirty") === rev) put(prefix() + "@dirty",null); }
  };
}
