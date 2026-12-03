import { newId, validId } from "./profile-store.mjs?v=23";

const heads = "parlance-progress-v1-head-";
const pathFor = (device,slot) => "parlance-progress-v1/" + device + "-" + slot + ".json";

export async function exchangeProgress(sdk, store, device, guard) {
  const owner = store.user().id;
  const list = await sdk.kv.list(heads + "*",true);
  guard();
  if (!Array.isArray(list)) throw Error("Unreadable cloud index");
  const seen = {...store.seen()};
  let ownSlot = 1;
  for (const {key,value} of list) {
    const sender = key.slice(heads.length);
    if (!key.startsWith(heads) || !validId(sender) || value?.owner !== owner || !validId(value.rev) || ![0,1].includes(value.slot)) throw Error("Invalid cloud index");
    if (sender === device) ownSlot = value.slot;
    if (seen[sender] === value.rev) continue;
    const blob = await sdk.fs.read(pathFor(sender,value.slot));
    const snapshot = JSON.parse(await blob.text());
    guard();
    if (snapshot.rev !== value.rev) throw Error("Snapshot changed during download");
    store.apply(snapshot);
    seen[sender] = value.rev;
  }
  const dirty = store.meta("dirty");
  if (dirty) {
    const rev = newId(), slot = 1 - ownSlot;
    const body = JSON.stringify({...store.snapshot(),rev});
    await sdk.fs.write(pathFor(device,slot),body,{createMissingParents:true,overwrite:true,dedupeName:false});
    guard();
    await sdk.kv.set(heads + device,{owner,rev,slot});
    guard();
    seen[device] = rev;
    store.clearDirty(dirty);
  }
  store.rememberSeen(seen);
  store.setMeta("synced",Date.now());
}

export function loadPuter() {
  if (globalThis.puter?.auth) return Promise.resolve(globalThis.puter);
  return new Promise((resolve,reject) => {
    const script = document.createElement("script");
    script.src = "https://js.puter.com/v2/";
    script.async = true;
    const finish = ok => {
      clearTimeout(timeout);
      script.onload = script.onerror = null;
      if (ok && globalThis.puter?.auth) resolve(globalThis.puter);
      else { script.remove(); reject(Error("Sign-in service unavailable")); }
    };
    const timeout = setTimeout(() => finish(false),18000);
    script.onload = () => finish(true);
    script.onerror = () => finish(false);
    document.head.append(script);
  });
}

export function createAccount(store,{load = loadPuter, online = () => globalThis.navigator?.onLine !== false,
  locks = globalThis.navigator?.locks, onChange = () => {}, delay = 6000} = {}) {
  let sdk, loading, running, timer, epoch = 0, verified, pulled, signing = false, localSignout = false, status = "idle";
  const device = locks ? store.writer : newId();
  const signal = value => { status = value; onChange(); };
  function prepare() {
    if (sdk) return Promise.resolve(sdk);
    if (!loading) {
      loading = Promise.resolve().then(load).then(result => { sdk = result; signal("ready"); return sdk; },
        () => { signal("unavailable"); return undefined; }).finally(() => { loading = undefined; });
      signal("loading");
    }
    return loading;
  }
  function schedule() {
    clearTimeout(timer);
    if (store.user()) timer = setTimeout(() => { void sync(); },delay);
  }
  store.subscribe(reason => {
    if (reason === "scope") {
      epoch++; verified = pulled = undefined; localSignout = false; clearTimeout(timer); running = undefined; signal("idle");
    } else if (reason === "write") { schedule(); if (!running) signal("pending"); }
  });
  async function identify(service) {
    if (!service?.auth.isSignedIn()) throw Error("reauth");
    const user = await service.auth.getUser();
    if (!validId(user?.uuid) || typeof user.username !== "string" || user.is_temp) throw Error("reauth");
    return {id:user.uuid,username:user.username};
  }
  function sync() {
    clearTimeout(timer);
    const owner = store.user()?.id;
    if (!owner) return Promise.resolve(false);
    if (!online()) { signal("offline"); return Promise.resolve(false); }
    if (running) return running;
    const token = epoch;
    const guard = () => { if (epoch !== token || store.user()?.id !== owner) throw Error("profile changed"); };
    const work = async () => {
      const service = await prepare();
      guard();
      if (!service) return false;
      signal("syncing");
      const user = await identify(service);
      guard();
      if (user.id !== owner) throw Error("reauth");
      verified = owner;
      await exchangeProgress(service,store,device,guard);
      guard();
      pulled = owner;
      localSignout = false;
      signal(store.meta("dirty") ? "pending" : "saved");
      if (store.meta("dirty")) schedule();
      return true;
    };
    running = Promise.resolve().then(() => locks ? locks.request("parlance-progress-" + owner,work) : work())
      .catch(error => {
        if (token === epoch) {
          if (error.message === "reauth" || [401,403].includes(error.status) || error.code === "token_expired") {
            verified = pulled = undefined; signal("reauth");
          } else signal(online() ? "failed" : "offline");
        }
        return false;
      }).finally(() => { if (token === epoch) running = undefined; });
    return running;
  }
  async function signIn() {
    if (!sdk || signing) return false;
    signing = true;
    const token = epoch;
    signal("signing");
    try {
      await sdk.auth.signIn({request_auth:true,attempt_temp_user_creation:false});
      if (token !== epoch) return false;
      const user = await identify(sdk);
      if (token !== epoch) return false;
      store.setUser(user);
      verified = user.id;
      return await sync();
    } catch { if (token === epoch) signal("signin-failed"); return false; }
    finally { signing = false; onChange(); }
  }
  async function signOut(keepLocal = false) {
    const token = epoch;
    if (!keepLocal && store.user() && store.meta("dirty")) {
      const saved = await sync();
      if (token !== epoch) return false;
      if (!saved || store.meta("dirty")) { localSignout = true; onChange(); return false; }
    }
    try { if (sdk?.auth.isSignedIn()) sdk.auth.signOut(); }
    finally { store.setUser(null); }
    signal(sdk ? "ready" : "idle");
    return true;
  }
  async function importGuest() {
    if (!store.user() || store.user().id !== verified || pulled !== verified || !online()) return false;
    store.importGuest();
    return sync();
  }
  return {prepare,sync,signIn,signOut,importGuest,state:() => ({
    user:store.user(),status,ready:Boolean(sdk),signing,localSignout,dirty:Boolean(store.meta("dirty")),lastSync:store.meta("synced"),
    canImport:Boolean(store.user() && store.user().id === verified && pulled === verified && online() && store.hasGuest() && !store.imported()),
    imported:store.imported(),hasGuest:store.hasGuest()
  })};
}
