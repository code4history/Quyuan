import "./template-engine-C79QZK8W.js";
class H extends HTMLElement {
  _shadowRoot;
  _connected = !1;
  constructor() {
    super(), this._shadowRoot = this.attachShadow({ mode: "open" });
  }
  connectedCallback() {
    this._connected ? this.render() : (this._connected = !0, this.render(), this.firstUpdated());
  }
  disconnectedCallback() {
    this._connected = !1;
  }
  attributeChangedCallback(e, t, r) {
    t !== r && this.render();
  }
  firstUpdated() {
  }
  // Template literal values can be any type that can be converted to string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  html(e, ...t) {
    return e.reduce((r, i, s) => r + i + (t[s] || ""), "");
  }
  // Template literal values can be any type that can be converted to string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  css(e, ...t) {
    return `<style>${e.reduce((r, i, s) => r + i + (t[s] || ""), "")}</style>`;
  }
  updateShadowRoot(e) {
    this._shadowRoot.innerHTML = e;
  }
  query(e) {
    return this._shadowRoot.querySelector(e);
  }
  queryAll(e) {
    return this._shadowRoot.querySelectorAll(e);
  }
  // Custom event detail can be any type
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dispatch(e, t) {
    this.dispatchEvent(new CustomEvent(e, {
      detail: t,
      bubbles: !0,
      composed: !0
    }));
  }
}
const te = ["image", "panorama", "youtube", "video", "3dmodel", "gaussian"];
function ie(n) {
  const e = n.getAttribute("image-type") ?? "", t = {
    url: n.getAttribute("image-url") ?? "",
    type: te.includes(e) ? e : "image",
    thumbnailUrl: n.getAttribute("thumbnail-url") ?? "",
    caption: n.getAttribute("caption") ?? "",
    fitToContainer: n.hasAttribute("fit-to-container"),
    debugMode: n.hasAttribute("debug-mode")
  }, r = n.getAttribute("material-url");
  r !== null && (t.materialUrl = r);
  const i = n.getAttribute("camera-position");
  i !== null && (t.cameraPosition = i);
  const s = n.getAttribute("camera-target");
  return s !== null && (t.cameraTarget = s), n.hasAttribute("show-texture") && (t.showTexture = n.getAttribute("show-texture") === "true"), t;
}
function re(n) {
  return {
    ...n,
    url: n.url ?? "",
    type: te.includes(n.type) ? n.type : "image",
    thumbnailUrl: n.thumbnailUrl ?? "",
    caption: n.caption ?? "",
    fitToContainer: n.fitToContainer ?? !1,
    debugMode: n.debugMode ?? !1
  };
}
function k(n, e, t) {
  return e <= 0 ? 0 : t ? (n % e + e) % e : Math.min(Math.max(n, 0), e - 1);
}
function se(n, e, t, r) {
  return k(n + e, t, r);
}
function q(n, e, t) {
  if (e <= 0) return [];
  const r = [];
  for (let i = 0; i < e; i++) {
    let s = i - n;
    t && e > 1 && (s = (s % e + e) % e, s > e / 2 && (s -= e)), r.push(s);
  }
  return r;
}
const ne = 8, ge = 4, fe = 480;
function V(n) {
  return n > 0 && n < fe ? ge : ne;
}
function oe(n, e, t, r = ne) {
  let i = "none";
  return !t && n > r ? i = "counter" : !t && n > 1 && (i = "dots"), {
    showBar: n > 1 || e !== "",
    caption: e,
    indicator: i
  };
}
function ae(n, e, t, r, i, s) {
  const o = n.getRootNode().activeElement, a = o instanceof HTMLElement && o.classList.contains("cc-bar-dot") && n.contains(o) ? Number(o.dataset.index) : -1;
  if (n.replaceChildren(), !e.showBar) return;
  const l = document.createElement("div");
  l.className = s === "viewer" ? "cc-bar cc-bar--viewer" : "cc-bar cc-bar--slider";
  const h = document.createElement("div");
  h.className = "cc-bar-caption", h.textContent = e.caption, s === "slider" && e.caption && (h.title = e.caption);
  const c = document.createElement("div");
  if (c.className = "cc-bar-indicator", e.indicator === "counter") {
    const d = document.createElement("span");
    d.className = "cc-bar-counter", d.tabIndex = -1, d.textContent = `${t + 1} / ${r}`, c.appendChild(d);
  } else if (e.indicator === "dots")
    for (let d = 0; d < r; d++) {
      const u = document.createElement("button");
      u.type = "button", u.className = "cc-bar-dot", u.dataset.index = String(d), u.setAttribute("aria-label", `Slide ${d + 1}`), d === t && u.setAttribute("aria-current", "true"), u.addEventListener("click", () => i(d)), c.appendChild(u);
    }
  l.append(h, c), n.appendChild(l), a >= 0 && c.querySelector(`.cc-bar-dot[data-index="${a}"]`)?.focus({ preventScroll: !0 });
}
const le = `
.cc-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  box-sizing: border-box;
}
.cc-bar-caption {
  flex: 1 1 auto;
  min-width: 0;
}
.cc-bar--slider .cc-bar-caption {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.cc-bar--viewer .cc-bar-caption {
  white-space: normal;
  overflow-wrap: anywhere;
}
.cc-bar-indicator {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 0;
}
.cc-bar-counter {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
/* 当たり判定は 24px 四方（WCAG 2.5.8）。見た目の点は ::before の 8px */
.cc-bar-dot {
  display: inline-grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  border-radius: 50%;
  /* button の既定の文字色（黒）ではなく、帯の文字色を受け継ぐ。スライダーは自前で主題色を指定する */
  color: inherit;
  background: transparent;
  cursor: pointer;
}
.cc-bar-dot::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.35;
}
.cc-bar-dot[aria-current='true']::before {
  opacity: 1;
}
.cc-bar-dot:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: -2px;
}
`, v = {
  dragThresholdPx: 8,
  swipeCommitRatio: 0.2,
  swipeVelocityPxPerMs: 0.35,
  slideTransitionMs: 250,
  slideAutoplayMs: 5e3,
  dampingFactor: 0.9,
  dampingReferenceHz: 60,
  rotateSpeed: 1,
  panSpeed: 1,
  wheelZoomStep: 15e-4,
  imageMinZoom: 0.25,
  imageMaxZoom: 8,
  panoramaMaxPitchDeg: 85,
  panoramaMinFovDeg: 30,
  panoramaMaxFovDeg: 100,
  doubleTapMs: 300,
  doubleTapSlopPx: 24,
  barHideDelayMs: 3e3
}, j = {
  ja: "1 本指／左ドラッグ：回転／移動　2 本指／右ドラッグ：平行移動　ホイール／ピンチ：拡大縮小　ダブルクリック／ダブルタップ：初期表示に戻す",
  en: "One finger / left drag: rotate / move  Two fingers / right drag: pan  Wheel / pinch: zoom  Double-click / double-tap: reset view"
}, W = {
  ja: {
    pointerImage: [
      "ドラッグ（1 本指・2 本指・左右のボタン）：移動",
      "ホイール／ピンチ：拡大縮小",
      "ダブルクリック／ダブルタップ：画面に合わせる"
    ],
    pointer3d: [
      "1 本指／左ドラッグ：回転",
      "2 本指／右ドラッグ：平行移動",
      "ホイール／ピンチ：近づく・離れる",
      "ダブルクリック／ダブルタップ：初期の視点に戻す"
    ],
    pointerPanorama: [
      "ドラッグ：見回す",
      "ホイール／ピンチ：視野を広げる・狭める",
      "ダブルクリック／ダブルタップ：初期の向きに戻す"
    ],
    keys: ["← →：前・次", "Esc：閉じる", "?：この説明"],
    zoomKeys: ["+ −：拡大・縮小"],
    resetKeysImage: ["0：画面に合わせる"],
    resetKeys3d: ["0：初期の視点に戻す"],
    resetKeysPanorama: ["0：初期の向きに戻す"],
    rotateKeys: ["L R：左・右へ回転"]
  },
  en: {
    pointerImage: [
      "Drag (one or two fingers, left or right button): move",
      "Wheel / pinch: zoom",
      "Double-click / double-tap: fit to screen"
    ],
    pointer3d: [
      "One finger / left drag: rotate",
      "Two fingers / right drag: pan",
      "Wheel / pinch: move closer or farther",
      "Double-click / double-tap: reset camera"
    ],
    pointerPanorama: [
      "Drag: look around",
      "Wheel / pinch: change the field of view",
      "Double-click / double-tap: reset direction"
    ],
    keys: ["← →: previous / next", "Esc: close", "?: this help"],
    zoomKeys: ["+ −: zoom in / out"],
    resetKeysImage: ["0: fit to screen"],
    resetKeys3d: ["0: reset camera"],
    resetKeysPanorama: ["0: reset direction"],
    rotateKeys: ["L R: rotate left / right"]
  }
};
class he extends Error {
  constructor(e, t) {
    const r = t instanceof Error ? t.message : String(t);
    super(`Failed to load the ${e} (${r})`, { cause: t }), this.name = "LazyModuleError";
  }
}
async function S(n, e) {
  try {
    return await n();
  } catch (t) {
    throw new he(e, t);
  }
}
const we = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com"]), xe = /* @__PURE__ */ new Set(["youtube-nocookie.com", "www.youtube-nocookie.com"]), Ee = "youtu.be", Te = /^[A-Za-z0-9_-]+$/;
function ce(n) {
  let e;
  try {
    e = new URL(n);
  } catch {
    return null;
  }
  if (e.protocol !== "http:" && e.protocol !== "https:") return null;
  const t = e.hostname, r = e.pathname.split("/").filter((o) => o !== "");
  let i = null, s = !1;
  return t === Ee ? i = r[0] ?? null : we.has(t) ? e.pathname === "/watch" ? i = e.searchParams.get("v") : ["embed", "shorts", "live"].includes(r[0]) && (i = r[1] ?? null) : xe.has(t) && r[0] === "embed" && (i = r[1] ?? null, s = !0), i === null || !Te.test(i) ? null : { id: i, nocookie: s };
}
function ke(n) {
  const e = ce(n);
  return e ? e.nocookie ? `https://www.youtube-nocookie.com/embed/${e.id}` : `https://www.youtube.com/embed/${e.id}` : null;
}
function Ae(n, e, t, r = "image") {
  t.throwIfAborted();
  const i = n.createElement("img");
  return i.crossOrigin = "anonymous", new Promise((s, o) => {
    const a = () => {
      t.removeEventListener("abort", l), i.onload = null, i.onerror = null;
    }, l = () => {
      a(), i.removeAttribute("src"), o(t.reason);
    };
    i.onload = () => {
      a(), s(i);
    }, i.onerror = () => {
      a(), o(new Error(`Failed to load ${r}: ${e}`));
    }, t.addEventListener("abort", l, { once: !0 }), i.setAttribute("src", e);
  });
}
const _ = 64 * 1024 * 1024, R = /* @__PURE__ */ new WeakMap();
function Se(n, e) {
  R.set(n, e);
}
function Me(n, e) {
  const t = n && R.get(n);
  t && R.set(e, t);
}
function Le(n) {
  R.get(n)?.();
}
class B extends Error {
  constructor() {
    super("Thumbnail source exceeds 64 MiB");
  }
}
async function C(n, e) {
  if (e.throwIfAborted(), !n) throw new Error("No thumbnail source URL provided");
  const t = await fetch(n, { signal: e });
  if (!t.ok || Number(t.headers.get("Content-Length")) > _)
    throw t.body?.cancel().catch(() => {
    }), t.ok ? new B() : new Error(`Failed to load thumbnail source (HTTP ${t.status})`);
  const r = [], i = t.body?.getReader();
  if (i) {
    let s = 0;
    const o = () => {
      i.cancel().catch(() => {
      });
    };
    e.addEventListener("abort", o, { once: !0 });
    try {
      for (e.throwIfAborted(); ; ) {
        const { value: a, done: l } = await i.read();
        if (e.throwIfAborted(), l) break;
        if (Le(e), s += a.byteLength, s > _) throw new B();
        r.push(a);
      }
    } catch (a) {
      throw o(), a;
    } finally {
      e.removeEventListener("abort", o), i.releaseLock();
    }
  }
  return e.throwIfAborted(), new Blob(r, { type: t.headers.get("Content-Type") ?? "" });
}
async function Ce(n, e, t) {
  const r = await C(e, t), i = URL.createObjectURL(r);
  try {
    return await Ae(n, i, t);
  } finally {
    URL.revokeObjectURL(i);
  }
}
function G(n, e) {
  if (!n) return n;
  try {
    return new URL(n, e).href;
  } catch {
    return n;
  }
}
function z(n, e = document.baseURI) {
  return {
    ...n,
    url: G(n.url, e),
    materialUrl: n.materialUrl === void 0 ? void 0 : G(n.materialUrl, e)
  };
}
function U(n) {
  return z(ie(n), n.ownerDocument.baseURI);
}
const Pe = 4, L = 256, Ie = 720;
function qe(n) {
  const e = Math.floor(n ?? L);
  if (!Number.isFinite(e) || e < 1) throw new RangeError("Invalid thumbnail size");
  return e;
}
function N(n, e, t) {
  if (n <= 0 || e <= 0) throw new Error("The media has no drawable dimensions");
  const r = Math.min(1, t / Math.max(n, e));
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(e * r))
  };
}
async function de(n) {
  return n.convertToBlob({ type: "image/webp", quality: 0.85 });
}
function ue(n, e) {
  if (typeof OffscreenCanvas > "u") throw new Error("OffscreenCanvas is unavailable");
  return new OffscreenCanvas(n, e);
}
async function Re(n, e, t) {
  if (typeof createImageBitmap != "function" || typeof OffscreenCanvas > "u")
    throw new Error("Image thumbnail APIs are unavailable");
  const r = await createImageBitmap(await C(n.url, t));
  try {
    t.throwIfAborted();
    const { width: i, height: s } = N(r.width, r.height, e), o = ue(i, s), a = o.getContext("2d");
    if (!a) throw new Error("Could not create a thumbnail canvas");
    return a.drawImage(r, 0, 0, i, s), de(o);
  } finally {
    r.close();
  }
}
function Y(n, e, t) {
  return new Promise((r, i) => {
    const s = () => {
      n.removeEventListener(e, o), n.removeEventListener("error", a), t.removeEventListener("abort", l);
    }, o = () => {
      s(), r();
    }, a = () => {
      s(), i(new Error("Failed to load video"));
    }, l = () => {
      s(), i(t.reason);
    };
    n.addEventListener(e, o, { once: !0 }), n.addEventListener("error", a, { once: !0 }), t.addEventListener("abort", l, { once: !0 });
  });
}
async function De(n, e, t) {
  const r = await C(n.url, t);
  t.throwIfAborted();
  const i = document.createElement("video");
  i.crossOrigin = "anonymous", i.preload = "auto", i.muted = !0;
  const s = URL.createObjectURL(r);
  try {
    const o = Y(i, "loadeddata", t);
    i.setAttribute("src", s), i.load(), await o, t.throwIfAborted();
    const a = Number.isFinite(i.duration) ? Math.max(0, i.duration - 1e-3) : 0.5, l = Math.min(0.5, a);
    if (l > 0) {
      const m = Y(i, "seeked", t);
      i.currentTime = l, await m, t.throwIfAborted();
    }
    const { width: h, height: c } = N(i.videoWidth, i.videoHeight, e), d = ue(h, c), u = d.getContext("2d");
    if (!u) throw new Error("Could not create a thumbnail canvas");
    return u.drawImage(i, 0, 0, h, c), de(d);
  } finally {
    i.pause(), i.removeAttribute("src"), i.load(), URL.revokeObjectURL(s);
  }
}
function pe(n) {
  const e = ce(n);
  return e ? `https://i.ytimg.com/vi/${e.id}/hqdefault.jpg` : null;
}
async function ze(n, e) {
  const t = pe(n.url);
  if (!t) throw new Error("No YouTube video ID provided");
  return C(t, e);
}
const O = () => S(() => import("./three-stage-B-6jpz4Z-g6z0G8cy.js").then((n) => n.aO), "3D stage");
async function Fe(n) {
  if (n === "panorama") {
    const [{ ThreeStage: r }, { preparePanoramaScene: i }] = await Promise.all([
      O(),
      S(() => import("./panorama-renderer-DtSQHPBH-BHDvcvMg.js"), "panorama renderer")
    ]);
    return { Stage: r, prepare: (s, o, a, l) => i(s, o, a, l) };
  }
  if (n === "3dmodel") {
    const [{ ThreeStage: r }, { prepareModelScene: i }] = await Promise.all([
      O(),
      S(() => import("./model-renderer-BCiNaY8J-BM1l2z0u.js"), "3D model renderer")
    ]);
    return {
      Stage: r,
      async prepare(s, o, a) {
        const l = await i(s, o, a, !0);
        if (o.showTexture !== !1 && l.textureLoadFailed)
          throw new Error("Failed to load a required model texture");
      }
    };
  }
  const [{ ThreeStage: e }, { prepareGaussianScene: t }] = await Promise.all([
    O(),
    S(() => import("./gaussian-renderer-C7Ol9QTN-7C1EgqW3.js"), "Gaussian splat renderer")
  ]);
  return {
    Stage: e,
    async prepare(r, i, s) {
      await t(r, i, s, Ie, C);
    }
  };
}
async function Ue(n, e, t) {
  const [r, i] = await Promise.all([
    Fe(n.type),
    n.type === "panorama" ? Ce(document, n.url, t) : void 0
  ]), s = i ? i.naturalWidth / i.naturalHeight : 1;
  if (!Number.isFinite(s) || s <= 0) throw new Error("Invalid panorama dimensions");
  t.throwIfAborted();
  const { width: o, height: a } = N(e * s, e, e), l = document.createElement("div");
  l.style.position = "fixed", l.style.left = "-100000px", l.style.top = "0", l.style.width = `${o}px`, l.style.height = `${a}px`, l.style.visibility = "hidden", l.style.pointerEvents = "none", l.setAttribute("aria-hidden", "true"), document.body.append(l);
  let h;
  const c = () => {
    try {
      h?.dispose();
    } finally {
      h = void 0, l.remove();
    }
  };
  t.addEventListener("abort", c, { once: !0 });
  try {
    const d = new r.Stage(l);
    h = d, await r.prepare(d, n, t, i), t.throwIfAborted();
    const u = await d.capture(e);
    return t.throwIfAborted(), u;
  } finally {
    t.removeEventListener("abort", c), c();
  }
}
async function Oe(n, e = {}) {
  const t = qe(e.maxSize), r = z(re(n)), i = new AbortController(), { signal: s } = i;
  Me(e.signal, s);
  const o = () => i.abort(e.signal?.reason);
  e.signal?.throwIfAborted(), e.signal?.addEventListener("abort", o, { once: !0 });
  try {
    switch (r.type) {
      case "image":
        return await Re(r, t, s);
      case "video":
        return await De(r, t, s);
      case "youtube":
        return await ze(r, s);
      case "panorama":
      case "3dmodel":
      case "gaussian":
        return await Ue(r, t, s);
    }
    throw new Error("Unsupported media type");
  } finally {
    e.signal?.removeEventListener("abort", o), i.abort();
  }
}
const Ve = "chuci-thumbnails", M = "thumbnails", Be = 50 * 1024 * 1024;
function A(n, e, t) {
  const { url: r, materialUrl: i } = z(n, t);
  return JSON.stringify([
    r,
    n.type,
    n.cameraPosition,
    n.cameraTarget,
    i,
    n.showTexture,
    n.fitToContainer,
    e,
    Pe
  ]);
}
class D {
  constructor(e, t) {
    this.db = e, this.limitBytes = t;
  }
  db;
  limitBytes;
  static async open(e = Be) {
    return new Promise((t) => {
      let r = !1;
      const i = () => {
        r || (r = !0, t(new D(void 0, e)));
      };
      try {
        if (typeof indexedDB > "u") {
          i();
          return;
        }
        const s = indexedDB.open(Ve, 1);
        s.onupgradeneeded = () => {
          const o = s.result;
          o.objectStoreNames.contains(M) || o.createObjectStore(M, { keyPath: "key" });
        }, s.onerror = i, s.onblocked = i, s.onsuccess = () => {
          if (r) {
            s.result.close();
            return;
          }
          r = !0, t(new D(s.result, e));
        };
      } catch {
        i();
      }
    });
  }
  get(e) {
    return this.db ? new Promise((t, r) => {
      const i = this.db.transaction(M, "readwrite"), s = i.objectStore(M), o = s.get(e);
      let a;
      o.onsuccess = () => {
        const l = o.result;
        l && (a = l.blob, l.lastUsed = Date.now(), s.put(l));
      }, i.oncomplete = () => t(a), i.onerror = () => r(i.error), i.onabort = () => r(i.error);
    }) : Promise.resolve(void 0);
  }
  put(e, t) {
    return this.db ? new Promise((r, i) => {
      const s = this.db.transaction(M, "readwrite"), o = s.objectStore(M);
      o.put({ key: e, blob: t, size: t.size, lastUsed: Date.now() });
      const a = o.getAll();
      a.onsuccess = () => {
        const l = a.result.sort((c, d) => c.lastUsed - d.lastUsed);
        let h = l.reduce((c, d) => c + d.size, 0);
        for (const c of l) {
          if (h <= this.limitBytes) break;
          o.delete(c.key), h -= c.size;
        }
      }, s.oncomplete = () => r(), s.onerror = () => i(s.error), s.onabort = () => i(s.error);
    }) : Promise.resolve();
  }
}
const He = {
  image: '<path d="M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M8 9h.01"/>',
  panorama: '<ellipse cx="12" cy="12" rx="9" ry="5"/><path d="M12 7c3 3 3 7 0 10M12 7c-3 3-3 7 0 10M3 12h18"/>',
  youtube: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M10 9l5 3-5 3z"/>',
  video: '<rect x="3" y="5" width="14" height="14" rx="2"/><path d="M17 10l4-2v8l-4-2M8 9l5 3-5 3z"/>',
  "3dmodel": '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',
  gaussian: '<circle cx="8" cy="9" r="3"/><circle cx="15" cy="8" r="2.5"/><circle cx="13" cy="15" r="4"/><circle cx="6" cy="16" r="2"/>'
};
function Ne(n) {
  const e = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="3" fill="#e5e7eb"/><g fill="none" stroke="#6b7280" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${He[n]}</g></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`;
}
const $e = 50, Z = 3e4, Ke = 18e4;
class je {
  generate;
  cache;
  maxSize;
  memoryCacheEntries;
  tasks = [];
  byKey = /* @__PURE__ */ new Map();
  blobs = /* @__PURE__ */ new Map();
  failures = /* @__PURE__ */ new Map();
  draining = !1;
  constructor(e = {}) {
    this.generate = e.generate ?? Oe, this.cache = Promise.resolve(e.cache ?? D.open()).catch(() => {
    }), this.maxSize = e.maxSize ?? L, this.memoryCacheEntries = Math.max(
      0,
      Math.floor(e.memoryCacheEntries ?? $e)
    );
  }
  request(e, t, r) {
    if (r?.aborted) return Promise.resolve(null);
    const i = z(e), s = A(i, this.maxSize), o = this.failures.get(s);
    if (o !== void 0) return Promise.resolve(o);
    const a = this.byKey.get(s), l = a ?? {
      item: i,
      key: s,
      priority: t,
      controller: new AbortController(),
      waiters: /* @__PURE__ */ new Set()
    };
    l.priority = Math.min(l.priority, t), a || (this.byKey.set(s, l), this.tasks.push(l));
    const h = new Promise((c) => {
      const d = (m) => {
        r?.removeEventListener("abort", u), l.waiters.delete(d), c(m);
      }, u = () => {
        if (d(null), l.waiters.size !== 0) return;
        this.byKey.delete(s);
        const m = this.tasks.indexOf(l);
        m !== -1 && this.tasks.splice(m, 1), l.controller.abort();
      };
      l.waiters.add(d), r?.addEventListener("abort", u, { once: !0 });
    });
    return this.startDrain(), h;
  }
  readMemoryBlob(e) {
    const t = this.blobs.get(e);
    return t && (this.blobs.delete(e), this.blobs.set(e, t)), t;
  }
  storeMemoryBlob(e, t) {
    for (this.blobs.delete(e), this.blobs.set(e, t); this.blobs.size > this.memoryCacheEntries; ) {
      const r = this.blobs.keys().next().value;
      if (r === void 0) break;
      this.blobs.delete(r);
    }
  }
  getMemoryUrl(e) {
    const t = this.readMemoryBlob(A(e, this.maxSize));
    if (!t) return null;
    try {
      return URL.createObjectURL(t);
    } catch {
      return null;
    }
  }
  /** Restore persistent results without waiting for or starting background generation. */
  async getCachedUrl(e, t) {
    const r = A(e, this.maxSize);
    try {
      const i = await this.cache;
      if (t.aborted) return null;
      const s = await i?.get(r);
      return !s || t.aborted ? null : (this.storeMemoryBlob(r, s), URL.createObjectURL(s));
    } catch {
      return null;
    }
  }
  updatePriority(e, t) {
    const r = this.byKey.get(A(e, this.maxSize));
    r && this.tasks.includes(r) && (r.priority = t);
  }
  startDrain() {
    this.draining || (this.draining = !0, queueMicrotask(() => {
      this.drain();
    }));
  }
  async drain() {
    for (; this.tasks.length > 0; ) {
      this.tasks.sort((t, r) => t.priority - r.priority);
      const e = this.tasks.shift();
      await this.run(e);
    }
    this.draining = !1;
  }
  async run(e) {
    const { signal: t } = e.controller, r = () => e.controller.abort(), i = setTimeout(r, Ke);
    let s = setTimeout(r, Z), o = !1;
    Se(t, () => {
      o || (clearTimeout(s), s = setTimeout(r, Z));
    });
    let a;
    const l = new Promise((d, u) => {
      a = () => u(t.reason), t.addEventListener("abort", a, { once: !0 });
    });
    let h, c = null;
    try {
      h = await Promise.race([this.load(e, t), l]), t.throwIfAborted(), this.storeMemoryBlob(e.key, h);
    } catch (d) {
      h = void 0, d instanceof B || (c = this.failureFallback(e.item)), !t.aborted && !(d instanceof he) && this.failures.set(e.key, c);
    } finally {
      o = !0, clearTimeout(i), clearTimeout(s), t.removeEventListener("abort", a), this.byKey.get(e.key) === e && this.byKey.delete(e.key);
    }
    for (const d of e.waiters)
      try {
        d(h ? URL.createObjectURL(h) : c);
      } catch {
        d(null);
      }
  }
  async load(e, t) {
    const r = await this.cache;
    t.throwIfAborted();
    let i;
    try {
      i = await r?.get(e.key);
    } catch {
    }
    if (t.throwIfAborted(), i ??= this.readMemoryBlob(e.key), i) return i;
    i = await this.generate(e.item, { maxSize: this.maxSize, signal: t }), t.throwIfAborted();
    try {
      await r?.put(e.key, i);
    } catch {
    }
    return i;
  }
  failureFallback(e) {
    return e.type === "youtube" ? pe(e.url) : null;
  }
}
const We = new je();
function _e() {
  return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ge(n) {
  try {
    return n.matches(":focus-visible");
  } catch {
    return !0;
  }
}
class w extends H {
  static activeViewerOwner;
  static handledViewerCloseEvents = /* @__PURE__ */ new WeakSet();
  currentIndex = 0;
  timer;
  observer;
  drag;
  dragFrame;
  panelPositions = /* @__PURE__ */ new WeakMap();
  transitionEnd;
  width = 0;
  pointerHandlers;
  slidesObserver;
  observedSlides = [];
  viewerOpen = !1;
  viewerIndex = 0;
  thumbnailQueue = We;
  thumbnailSources = /* @__PURE__ */ new Map();
  pendingThumbnails = /* @__PURE__ */ new Map();
  thumbnailTargets = /* @__PURE__ */ new WeakMap();
  /** Autoplay stopped by the pause button (until the play button is pressed). */
  autoplayStoppedByUser = !1;
  /** タップした（動かさずに離した）スライド。続く click で開く */
  pendingTapIndex;
  hovered = !1;
  focused = !1;
  static get observedAttributes() {
    return ["has-thumb", "autoplay", "auto-thumbnail"];
  }
  /** `auto-thumbnail="false"` turns off cached and generated thumbnails. */
  get autoThumbnail() {
    return this.getAttribute("auto-thumbnail") !== "false";
  }
  get hasThumb() {
    return this.hasAttribute("has-thumb");
  }
  get autoplay() {
    return this.hasAttribute("autoplay");
  }
  get items() {
    return this.slides.map(ie);
  }
  get slides() {
    return Array.from(this.querySelectorAll("cc-swiper-slide"));
  }
  get index() {
    return k(this.currentIndex, this.items.length, this.loop);
  }
  get loop() {
    return this.items.length >= 2;
  }
  viewerTagName() {
    return "cc-viewer";
  }
  setThumbnailSource(e, t, r, i) {
    if (r && i) {
      for (const a of this.queryAll(".viewer, .gallery-thumb")) {
        const l = this.thumbnailTargets.get(a);
        l?.slide === r && l.key === i && a.setAttribute("src", t);
      }
      return;
    }
    const s = this.query(`[data-thumb-index="${e}"]`);
    s && s.setAttribute("src", t);
    const o = this.query(`.viewer[data-index="${e}"]`);
    o && o.setAttribute("src", t);
  }
  render() {
    if (!this.isConnected) return;
    this.cleanup(), this.hasAttribute("tabindex") || (this.tabIndex = 0), this.hasAttribute("role") || this.setAttribute("role", "region"), this.hasAttribute("aria-roledescription") || this.setAttribute("aria-roledescription", "carousel"), !this.hasAttribute("aria-label") && !this.hasAttribute("aria-labelledby") && this.setAttribute("aria-label", "Media carousel");
    const e = this.css`
      :host { display:block; width:100%; height:100%; --navigation-color:var(--cc-slider-navigation-color,#007aff); }
      #layout { display:flex; flex-direction:column; width:100%; height:100%; background:var(--cc-slider-background,#000); overflow:hidden; }
      #viewport { position:relative; flex:1 1 auto; min-height:0; overflow:hidden; touch-action:pan-y; }
      .cc-slide { position:absolute; inset:0; width:100%; height:100%; background:var(--cc-slider-background,#000); display:flex; align-items:center; justify-content:center; }
      .cc-slide img { width:100%; height:100%; object-fit:contain; user-select:none; -webkit-user-drag:none; cursor:pointer; }
      .nav { position:absolute; z-index:2; top:50%; transform:translateY(-50%); width:44px;height:44px;border:0;padding:0;background:transparent;color:var(--navigation-color);cursor:pointer;font-size:0; }
      .nav::after { content:'';display:block;width:100%;height:100%;background-color:var(--navigation-color);mask-size:contain;mask-repeat:no-repeat;mask-position:center; }
      #previous { left:4px; } #previous::after { mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='black'%3E%3Cpath d='M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z'/%3E%3C/svg%3E"); }
      #next { right:4px; } #next::after { mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='black'%3E%3Cpath d='M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z'/%3E%3C/svg%3E"); }
      #caption { flex:0 0 auto; min-height:0; box-sizing:border-box; padding:5px; color:white; background:#000; font-size:.6rem; font-weight:700; }
      ${le}
      .cc-bar--slider { min-height:1.5rem; }
      .cc-bar-dot { color:white; }
      .cc-bar-dot[aria-current="true"] { color:var(--cc-slider-theme-color,#007aff); }
      #gallery { flex:0 0 90px; display:flex; gap:10px; overflow-x:auto; padding:5px; box-sizing:border-box; }
      #gallery[hidden], #caption[hidden] { display:none; }
      .gallery-thumb { flex:0 0 min(22%,100px);height:100%;object-fit:cover;opacity:.35;cursor:pointer; }
      .gallery-thumb[aria-current="true"] { opacity:1; }
      .gallery-thumb:focus-visible, .cc-slide img:focus-visible { outline:3px solid var(--navigation-color); outline-offset:-3px; opacity:1; }
      :host(:focus-visible) { outline:3px solid var(--navigation-color); outline-offset:-3px; }
      .autoplay-toggle { position:absolute; z-index:2; left:4px; bottom:4px; width:44px; height:44px; border:0; border-radius:50%; padding:0; background:rgba(0,0,0,.5); color:white; font:16px/1 sans-serif; cursor:pointer; }
      .autoplay-toggle[hidden] { display:none; }
      .nav:focus-visible, .autoplay-toggle:focus-visible { outline:3px solid var(--navigation-color); outline-offset:-3px; }
      .sr-only { position:absolute; width:1px; height:1px; margin:-1px; padding:0; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; border:0; }
    `;
    this.updateShadowRoot(
      `${e}<div id="layout"><div id="viewport"><div id="track"></div><button id="previous" class="nav" type="button" aria-label="Previous"></button><button id="next" class="nav" type="button" aria-label="Next"></button><button id="autoplay-toggle" class="autoplay-toggle" type="button" hidden></button></div><div id="status" class="sr-only" aria-live="polite" aria-atomic="true"></div><div id="caption"></div><div id="gallery" hidden></div></div>`
    ), this.buildSlides(), this.bindEvents(), this.observeSlides(), this.observeSize(), this.viewerOpen || this.startAutoplay(), this.updateLayout();
  }
  cleanup() {
    this.cancelDragFrame(), this.drag = void 0, this.cancelTransitionEnd(), this.pointerHandlers?.abort(), this.pointerHandlers = void 0, this.observer?.disconnect(), this.observer = void 0, this.timer !== void 0 && clearInterval(this.timer), this.timer = void 0, this.slidesObserver?.disconnect(), this.slidesObserver = void 0;
  }
  disconnectedCallback() {
    for (const { controller: e } of this.pendingThumbnails.values()) e.abort();
    this.pendingThumbnails.clear(), this.releaseThumbnailSources(), this.cleanup(), w.activeViewerOwner === this && (w.activeViewerOwner = void 0, this.viewerOpen = !1), super.disconnectedCallback();
  }
  buildSlides() {
    const e = this.query("#track"), t = this.query("#gallery");
    !e || !t || (this.resetThumbnailSources(), e.replaceChildren(), t.replaceChildren(), this.slides.forEach((r, i) => {
      const s = U(r), o = A(s, L), a = { slide: r, key: o };
      (this.thumbnailSources.get(r)?.key !== o || s.thumbnailUrl) && this.thumbnailSources.delete(r);
      const l = s.thumbnailUrl || !this.autoThumbnail ? null : this.thumbnailQueue.getMemoryUrl(s);
      l && this.thumbnailSources.set(r, { key: o, src: l });
      const h = s.thumbnailUrl || this.thumbnailSources.get(r)?.src || Ne(s.type), c = document.createElement("div");
      c.className = "cc-slide", c.dataset.index = String(i);
      const d = document.createElement("img");
      if (d.className = "viewer", d.setAttribute("src", h), d.setAttribute("data-image-url", r.getAttribute("image-url") ?? ""), d.setAttribute("data-image-type", s.type), d.setAttribute("data-index", String(i)), d.setAttribute("alt", s.caption), d.setAttribute("role", "button"), d.setAttribute("aria-label", `Open in viewer: ${s.caption || `slide ${i + 1}`}`), d.tabIndex = -1, this.thumbnailTargets.set(d, a), c.append(d), e.append(c), this.hasThumb) {
        const u = document.createElement("img");
        u.className = "gallery-thumb", u.dataset.thumbIndex = String(i), u.setAttribute("src", h), u.setAttribute("alt", s.caption), u.setAttribute("role", "button"), u.setAttribute("aria-label", `Show slide ${i + 1}${s.caption ? `: ${s.caption}` : ""}`), u.tabIndex = 0, this.thumbnailTargets.set(u, a), u.addEventListener("click", () => this.goTo(i)), t.append(u);
      }
    }), t.hidden = !this.hasThumb, this.requestThumbnails(!0));
  }
  resetThumbnailSources() {
    const e = new Set(this.slides);
    for (const [t, { src: r }] of this.thumbnailSources)
      (r.startsWith("blob:") || !e.has(t)) && (this.revokeThumbnailUrl(r), this.thumbnailSources.delete(t));
  }
  releaseThumbnailSources() {
    for (const { src: e } of this.thumbnailSources.values()) this.revokeThumbnailUrl(e);
    this.thumbnailSources.clear();
  }
  revokeThumbnailUrl(e) {
    e?.startsWith("blob:") && typeof URL.revokeObjectURL == "function" && URL.revokeObjectURL(e);
  }
  requestThumbnails(e = !1) {
    if (!this.isConnected || !this.autoThumbnail) return;
    const t = this.slides, r = t.length, i = this.index, s = /* @__PURE__ */ new Map();
    if (r) {
      const h = this.loop;
      for (const c of [0, 1, -1]) {
        const d = k(i + c, r, h);
        s.has(d) || s.set(d, s.size);
      }
    }
    const o = Array.from(s, ([h, c]) => ({ slide: t[h], priority: c }));
    e && t.forEach((h, c) => {
      s.has(c) || o.push({ slide: h, priority: 1 / 0 });
    });
    const a = new Map(this.pendingThumbnails);
    if (!e)
      for (const [h, c] of a)
        c.generate || a.delete(h);
    const l = /* @__PURE__ */ new Map();
    for (const { slide: h, priority: c } of o) {
      const d = U(h), u = A(d, L);
      if (d.thumbnailUrl || this.thumbnailSources.get(h)?.key === u) continue;
      const m = Number.isFinite(c);
      m && !l.has(u) && l.set(u, { item: d, priority: c });
      const f = this.pendingThumbnails.get(h);
      if (a.delete(h), f?.key === u && f.generate === m) continue;
      const p = { key: u, controller: new AbortController(), generate: m };
      this.pendingThumbnails.set(h, p), f?.controller.abort();
      const y = p.controller.signal;
      (m ? this.thumbnailQueue.request(d, c, y) : this.thumbnailQueue.getCachedUrl(d, y)).then((g) => {
        if (this.pendingThumbnails.get(h) !== p) {
          this.revokeThumbnailUrl(g);
          return;
        }
        if (this.pendingThumbnails.delete(h), !g) return;
        const E = this.slides.indexOf(h), b = E >= 0 ? U(h) : void 0;
        if (!this.isConnected || !b || b.thumbnailUrl || A(b, L) !== u) {
          this.revokeThumbnailUrl(g);
          return;
        }
        const x = this.thumbnailSources.get(h)?.src;
        x !== g && this.revokeThumbnailUrl(x ?? null), this.thumbnailSources.set(h, { key: u, src: g }), this.setThumbnailSource(E, g, h, u);
      });
    }
    for (const [h, c] of a)
      this.pendingThumbnails.get(h) === c && this.pendingThumbnails.delete(h), c.controller.abort();
    for (const { item: h, priority: c } of l.values())
      this.thumbnailQueue.updatePriority(h, c);
  }
  bindEvents() {
    const e = this.query("#layout"), t = this.query("#viewport"), r = this.query("#previous"), i = this.query("#next"), s = this.query("#autoplay-toggle");
    if (!t || !e) return;
    const o = new AbortController();
    this.pointerHandlers = o;
    const a = { signal: o.signal }, l = (h) => h.stopPropagation();
    for (const h of ["pointerdown", "pointermove", "pointerup", "pointercancel"])
      e.addEventListener(h, l, a);
    t.addEventListener("wheel", l, a), t.addEventListener("click", this.onViewportClick, a), t.addEventListener(
      "pointerdown",
      (h) => this.onPointerDown(h),
      a
    ), t.addEventListener(
      "pointermove",
      (h) => this.onPointerMove(h),
      a
    ), t.addEventListener(
      "pointerup",
      (h) => this.onPointerUp(h),
      a
    ), t.addEventListener(
      "pointercancel",
      () => {
        this.pendingTapIndex = void 0, this.drag = void 0, this.moveTo(this.index, !0);
      },
      a
    ), r?.addEventListener(
      "click",
      () => this.step(-1),
      a
    ), i?.addEventListener(
      "click",
      () => this.step(1),
      a
    ), s?.addEventListener("click", () => {
      this.autoplayStoppedByUser = !this.autoplayStoppedByUser, this.startAutoplay();
    }, a), this.addEventListener("keydown", this.onKeyDown, a), this.addEventListener("pointerenter", (h) => {
      h.pointerType === "mouse" && (this.hovered = !0, this.startAutoplay());
    }, a), this.addEventListener("pointerleave", () => {
      this.hovered = !1, this.startAutoplay();
    }, a), this.addEventListener("focusin", (h) => {
      const c = h.composedPath()[0];
      !(c instanceof Element) || !Ge(c) || (this.focused = !0, this.startAutoplay());
    }, a), this.addEventListener("focusout", (h) => {
      const c = h.relatedTarget;
      c && (c === this || this.contains(c) || this.shadowRoot?.contains(c)) || (this.focused = !1, this.startAutoplay());
    }, a), document.addEventListener(
      "cc-viewer-index-change",
      this.onViewerIndexChange,
      a
    ), document.addEventListener("cc-viewer-close", this.onViewerClose, a);
  }
  onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.composedPath()[0];
      t instanceof HTMLElement && t.classList.contains("gallery-thumb") ? (e.preventDefault(), this.goTo(Number(t.dataset.thumbIndex))) : (t === this || t instanceof HTMLElement && t.classList.contains("viewer")) && (e.preventDefault(), this.openViewer(this.index));
      return;
    }
    e.key === "ArrowRight" ? (e.preventDefault(), this.step(1)) : e.key === "ArrowLeft" && (e.preventDefault(), this.step(-1));
  };
  onViewerIndexChange = (e) => {
    w.activeViewerOwner === this && (this.viewerIndex = e.detail.index, this.goTo(this.viewerIndex, { animate: !1 }));
  };
  onViewerClose = (e) => {
    w.activeViewerOwner !== this || w.handledViewerCloseEvents.has(e) || (w.handledViewerCloseEvents.add(e), w.activeViewerOwner = void 0, this.viewerOpen = !1, this.index !== this.viewerIndex && this.goTo(this.viewerIndex, { animate: !1 }), this.resumeAutoplay());
  };
  onPointerDown(e) {
    if (this.pendingTapIndex = void 0, e.target.closest("button") || e.button !== 0 && e.pointerType !== "touch") return;
    this.cancelDragFrame(), this.cancelTransitionEnd();
    const t = this.query("#viewport");
    try {
      t?.setPointerCapture(e.pointerId);
    } catch {
    }
    this.drag = {
      pointerId: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      displayPx: 0,
      startedAt: performance.now(),
      moved: !1,
      index: Number(
        e.target.closest("[data-index]")?.getAttribute("data-index") ?? this.index
      )
    };
  }
  onPointerMove(e) {
    const t = this.drag;
    if (!t || e.pointerId !== t.pointerId) return;
    const r = e.clientX - t.x;
    this.beyondTapSlop(r, e.clientY - t.y) && (t.moved = !0), t.displayPx = this.displayDragPx(r), this.dragFrame === void 0 && (this.dragFrame = requestAnimationFrame(() => {
      this.dragFrame = void 0, this.drawDrag(t);
    }));
  }
  cancelDragFrame() {
    this.dragFrame !== void 0 && (cancelAnimationFrame(this.dragFrame), this.dragFrame = void 0);
  }
  onPointerUp(e) {
    const t = this.drag;
    if (!t || e.pointerId !== t.pointerId) return;
    const r = e.clientX - t.x, i = t.moved || this.beyondTapSlop(r, e.clientY - t.y);
    if (this.cancelDragFrame(), this.drag = void 0, !i)
      this.moveTo(this.index, !0), this.pendingTapIndex = t.index;
    else {
      const s = Math.max(1, performance.now() - t.startedAt), o = Math.abs(r) / s > v.swipeVelocityPxPerMs;
      r !== 0 && (Math.abs(r) >= this.width * v.swipeCommitRatio || o) ? this.step(r < 0 ? 1 : -1) : this.moveTo(this.index, !0);
    }
  }
  beyondTapSlop(e, t) {
    return Math.abs(e) > v.dragThresholdPx || Math.abs(t) > v.dragThresholdPx;
  }
  onViewportClick = (e) => {
    const t = this.pendingTapIndex;
    this.pendingTapIndex = void 0;
    const r = e.composedPath()[0];
    r instanceof Element && r.closest("button") || t !== void 0 && this.openViewer(t);
  };
  displayDragPx(e) {
    return !this.loop && (this.index === 0 && e > 0 || this.index === this.items.length - 1 && e < 0) ? e : Math.max(-this.width, Math.min(this.width, e));
  }
  observeSlides() {
    typeof MutationObserver > "u" || (this.observedSlides = this.slides, this.slidesObserver = new MutationObserver(() => {
      const e = this.slides;
      e.length === this.observedSlides.length && e.every((t, r) => t === this.observedSlides[r]) || (this.observedSlides = e, this.drag = void 0, this.currentIndex = k(this.currentIndex, this.items.length, this.loop), this.buildSlides(), this.updateLayout(), this.viewerOpen || this.startAutoplay());
    }), this.slidesObserver.observe(this, { childList: !0, subtree: !0 }));
  }
  observeSize() {
    const e = this.query("#viewport");
    if (!e || typeof ResizeObserver > "u") return;
    this.observer = new ResizeObserver((r) => {
      const i = r[0]?.contentRect.width ?? e.getBoundingClientRect().width;
      i > 0 && i !== this.width && (this.width = i, this.drag && (this.drag.positions = void 0), this.updateLayout());
    }), this.observer.observe(e);
    const t = e.getBoundingClientRect().width;
    t > 0 && (this.width = t);
  }
  updateLayout() {
    this.cancelDragFrame(), this.cancelTransitionEnd();
    const e = this.queryAll(".cc-slide"), t = q(this.index, e.length, this.loop);
    this.width > 0 && e.forEach((r, i) => {
      r.style.transition = "none", this.setPanelPosition(r, t[i]);
    }), this.updateChrome();
  }
  readPanelPositions(e, t) {
    return e.map((r, i) => {
      const s = getComputedStyle(r).transform;
      return typeof DOMMatrixReadOnly == "function" && s && s !== "none" ? new DOMMatrixReadOnly(s).m41 : this.panelPositions.get(r) ?? t[i] * this.width;
    });
  }
  dragStartPositions(e, t) {
    const { width: r, loop: i } = this, s = this.readPanelPositions(e, q(t, e.length, i)), o = s.filter((a) => Math.abs(a) < r - 0.01);
    if (o.length === 0) return s;
    for (const a of [-1, 1]) {
      let l = a === -1 ? Math.min(...o) : Math.max(...o);
      const h = s.map((c, d) => ({ x: c, i: d })).filter(({ x: c }) => a * c >= r - 0.01).sort((c, d) => a * (c.x - d.x));
      for (const { i: c } of h)
        l = a * Math.max(r, a * l + r), s[c] = l;
    }
    return s;
  }
  drawDrag(e) {
    const { width: t } = this;
    if (t <= 0) return;
    const r = this.index, i = Array.from(this.queryAll(".cc-slide")), s = e.positions ??= this.dragStartPositions(i, r), o = s[r] ?? 0, a = this.loop ? Math.max(-t - o, Math.min(t - o, e.displayPx)) : e.displayPx, l = i.length * t;
    i.forEach((h, c) => {
      let d = s[c] / t;
      const u = d * t + a;
      this.loop && u > t && u - l >= -t ? d -= i.length : this.loop && u < -t && u + l <= t && (d += i.length), h.style.transition = "none", this.setPanelPosition(h, d, a);
    });
  }
  setPanelPosition(e, t, r = 0) {
    e.style.transform = `translateX(calc(${t * 100}% + ${r}px))`, this.panelPositions.set(e, t * this.width + r);
  }
  updateChrome() {
    const e = this.slides.length;
    this.queryAll(".nav").forEach((s) => {
      s.hidden = e < 2;
    });
    const t = this.query("#caption");
    if (t) {
      const s = oe(
        this.items.length,
        this.items[this.index]?.caption ?? "",
        this.hasThumb,
        V(this.width)
      );
      ae(
        t,
        s,
        this.index,
        this.items.length,
        (o) => this.goTo(o),
        "slider"
      ), t.hidden = !s.showBar;
    }
    this.queryAll(".gallery-thumb").forEach((s, o) => {
      o === this.index ? s.setAttribute("aria-current", "true") : s.removeAttribute("aria-current");
    });
    const r = this.index;
    this.queryAll(".cc-slide").forEach((s, o) => {
      const a = o === r;
      a ? s.removeAttribute("aria-hidden") : s.setAttribute("aria-hidden", "true");
      const l = s.querySelector(".viewer");
      l && (l.tabIndex = a ? 0 : -1);
    });
    const i = this.query("#status");
    if (i) {
      const s = this.items[r]?.caption ?? "", o = e ? `Slide ${r + 1} of ${e}${s ? `: ${s}` : ""}` : "";
      i.textContent !== o && (i.textContent = o);
    }
    this.updateAutoplayControl();
  }
  updateAutoplayControl() {
    const e = this.query("#autoplay-toggle");
    if (e) {
      e.hidden = !this.autoplay || this.items.length < 2;
      const t = this.autoplayStoppedByUser;
      e.textContent = t ? "▶" : "❚❚", e.setAttribute("aria-label", t ? "Start autoplay" : "Stop autoplay");
    }
    this.query("#status")?.setAttribute(
      "aria-live",
      this.timer === void 0 ? "polite" : "off"
    );
  }
  cancelTransitionEnd() {
    this.transitionEnd?.abort(), this.transitionEnd = void 0;
  }
  moveTo(e, t, r) {
    this.cancelDragFrame(), this.drag = void 0, this.cancelTransitionEnd();
    const i = this.index, s = Array.from(this.queryAll(".cc-slide")), { width: o } = this, a = q(i, s.length, this.loop), l = t && o > 0 ? this.readPanelPositions(s, a) : [];
    if (this.currentIndex = e, !l.length || !s[e]) {
      this.updateLayout();
      return;
    }
    const h = q(e, s.length, this.loop), c = (p) => Math.abs(p) < o - 0.01;
    if (i !== e && !c(l[e])) {
      let p = r ?? Math.sign(a[e]);
      const y = l.filter(c), g = l.find((x, P) => P !== i && c(x)), E = l[i];
      c(E) && g !== void 0 && (p = Math.sign(E - g) || p);
      const b = y.length > 0 ? Math.max(...y.map((x) => p * x)) : 0;
      l[e] = p * Math.max(o, o + b);
    }
    const d = l[e], u = l.map((p, y) => {
      if (y === e || !c(p)) return h[y];
      const g = (p - d) / o;
      return Math.sign(g || h[y]) * Math.max(1, Math.round(Math.abs(g)));
    }), m = this.query("#viewport");
    let f;
    if (s.forEach((p, y) => {
      p.style.transition = "none", this.panelPositions.get(p) !== l[y] && this.setPanelPosition(p, 0, l[y]);
    }), m?.getBoundingClientRect(), s.forEach((p, y) => {
      const g = u[y] * o;
      (c(l[y]) || c(g)) && (p.style.transition = `transform ${v.slideTransitionMs}ms ease`, Math.abs(l[y] - g) > 0.01 && (f = p)), this.setPanelPosition(p, u[y]);
    }), f) {
      const p = new AbortController();
      this.transitionEnd = p, f.addEventListener("transitionend", (y) => {
        y.propertyName === "transform" && this.updateLayout();
      }, { signal: p.signal });
    }
    this.updateChrome();
  }
  step(e) {
    this.selectSlide(se(this.index, e, this.items.length, this.loop), !0, e);
  }
  selectSlide(e, t, r) {
    this.moveTo(e, t, r), this.requestThumbnails(), this.dispatch("cc-swiper-index-change", { index: this.index });
  }
  goTo(e, t = {}) {
    this.selectSlide(k(e, this.items.length, this.loop), t.animate ?? !0);
  }
  pauseAutoplay() {
    this.timer !== void 0 && clearInterval(this.timer), this.timer = void 0, this.query("#status")?.setAttribute("aria-live", "polite");
  }
  resumeAutoplay() {
    this.startAutoplay();
  }
  startAutoplay() {
    this.pauseAutoplay(), this.isConnected && !this.viewerOpen && this.autoplay && this.items.length > 1 && !this.autoplayStoppedByUser && !this.hovered && !this.focused && !_e() && (this.timer = setInterval(() => {
      this.drag || this.step(1);
    }, v.slideAutoplayMs)), this.updateAutoplayControl();
  }
  async openViewer(e) {
    if (!this.isConnected || this.slides.length === 0) return;
    const t = w.activeViewerOwner;
    t && t !== this && (t.viewerOpen = !1, t.resumeAutoplay()), w.activeViewerOwner = this, this.viewerOpen = !0, this.pauseAutoplay();
    const r = this.viewerTagName();
    let i = document.querySelector(r);
    if (i || (i = document.createElement(r), document.body.append(i)), await customElements.whenDefined(r), !this.isConnected || w.activeViewerOwner !== this) return;
    const s = this.items;
    if (s.length === 0) {
      w.activeViewerOwner = void 0, this.viewerOpen = !1, this.resumeAutoplay();
      return;
    }
    const o = k(
      Number.isFinite(e) ? Math.trunc(e) : 0,
      s.length,
      this.loop
    );
    this.viewerIndex = o, i.open(s, o, { loop: this.loop });
  }
}
customElements.get("cc-swiper") || customElements.define("cc-swiper", w);
class me extends H {
  static get observedAttributes() {
    return ["thumbnail-url", "image-url", "image-type", "caption"];
  }
  get thumbnailUrl() {
    return this.getAttribute("thumbnail-url") || "";
  }
  get imageUrl() {
    return this.getAttribute("image-url") || "";
  }
  get imageType() {
    return this.getAttribute("image-type") || "";
  }
  get caption() {
    return this.getAttribute("caption") || "";
  }
  render() {
    const e = this.css`
      :host {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        width: 100%;
        background-size: cover !important;
        background-repeat: no-repeat !important;
        background-position: center !important;
      }
    `;
    this.updateShadowRoot(e);
  }
}
customElements.get("cc-swiper-slide") || customElements.define("cc-swiper-slide", me);
class Ye {
  constructor(e, t = (s, o) => setTimeout(s, o), r = (s) => clearTimeout(s), i = () => !1) {
    this.onChange = e, this.setTimer = t, this.clearTimer = r, this.isHeld = i;
  }
  onChange;
  setTimer;
  clearTimer;
  isHeld;
  visible = !1;
  timer;
  shown() {
    this.showAndSchedule();
  }
  interacted() {
    if (this.isHeld()) {
      this.showAndSchedule();
      return;
    }
    this.clearScheduledHide(), this.setVisible(!1);
  }
  poked() {
    this.showAndSchedule();
  }
  dispose() {
    this.clearScheduledHide();
  }
  showAndSchedule() {
    this.setVisible(!0), this.clearScheduledHide(), this.timer = this.setTimer(() => {
      if (this.timer = void 0, this.isHeld()) {
        this.showAndSchedule();
        return;
      }
      this.setVisible(!1);
    }, v.barHideDelayMs);
  }
  clearScheduledHide() {
    this.timer !== void 0 && (this.clearTimer(this.timer), this.timer = void 0);
  }
  setVisible(e) {
    this.visible !== e && (this.visible = e, this.onChange(e));
  }
}
class be {
  constructor(e, t, r = {}) {
    this.target = e, this.options = r, this.listeners.add(t), r.observeOnly || (this.previousTouchAction = e.style.touchAction, e.style.touchAction = "none"), e.addEventListener("pointerdown", this.onPointerDown), e.addEventListener("pointermove", this.onPointerMove), e.addEventListener("pointerup", this.onPointerUp), e.addEventListener("pointercancel", this.onPointerCancel), e.addEventListener("lostpointercapture", this.onLostPointerCapture), r.observeOnly || (e.addEventListener("wheel", this.onWheel, { passive: !1 }), e.addEventListener("contextmenu", this.onContextMenu));
  }
  target;
  options;
  listeners = /* @__PURE__ */ new Set();
  pointers = /* @__PURE__ */ new Map();
  primaryId;
  primaryStart;
  primaryLast;
  primaryKind = "rotate";
  primaryStarted = !1;
  gestureStarted = !1;
  multiPointer = !1;
  pinchStartDistance = 0;
  pinchStartCenter;
  pinchLastDistance = 0;
  pinchLastCenter;
  pinchStarted = !1;
  pinchFrameId;
  lastTap = Number.NEGATIVE_INFINITY;
  lastTapPosition;
  previousTouchAction;
  wheelTimer;
  get viewportHeight() {
    return this.target.getBoundingClientRect().height;
  }
  subscribe(e) {
    return this.listeners.add(e), () => {
      this.listeners.delete(e);
    };
  }
  onGesture(e) {
    for (const t of this.listeners) t(e);
  }
  dispose() {
    this.previousTouchAction !== void 0 && (this.target.style.touchAction = this.previousTouchAction, this.previousTouchAction = void 0), this.target.removeEventListener("pointerdown", this.onPointerDown), this.target.removeEventListener("pointermove", this.onPointerMove), this.target.removeEventListener("pointerup", this.onPointerUp), this.target.removeEventListener("pointercancel", this.onPointerCancel), this.target.removeEventListener("lostpointercapture", this.onLostPointerCapture), this.target.removeEventListener("wheel", this.onWheel), this.target.removeEventListener("contextmenu", this.onContextMenu), this.wheelTimer !== void 0 && clearTimeout(this.wheelTimer), this.wheelTimer = void 0, this.cancelPinchFrame(), this.pointers.clear(), this.resetPointerState(), this.listeners.clear();
  }
  onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0 && e.button !== 2) return;
    const t = this.position(e);
    if (this.pointers.set(e.pointerId, {
      ...t,
      pointerType: e.pointerType,
      button: e.button
    }), !this.options.observeOnly && typeof this.target.setPointerCapture == "function" && this.target.setPointerCapture(e.pointerId), this.pointers.size === 1) {
      this.primaryId = e.pointerId, this.primaryStart = t, this.primaryLast = t, this.primaryKind = e.button === 2 ? "pan" : "rotate", this.primaryStarted = !1, this.gestureStarted = !1, this.multiPointer = !1;
      return;
    }
    this.multiPointer = !0, this.pointers.size === 2 && (this.syncPinchAnchor(), this.pinchStarted = !1);
  };
  onPointerMove = (e) => {
    if (!this.pointers.has(e.pointerId)) return;
    const t = this.position(e), r = this.pointers.get(e.pointerId);
    if (this.pointers.set(e.pointerId, { ...r, ...t }), this.pointers.size >= 2) {
      this.schedulePinchFrame();
      return;
    }
    if (e.pointerId !== this.primaryId || !this.primaryStart || !this.primaryLast) return;
    const i = t.x - this.primaryStart.x, s = t.y - this.primaryStart.y;
    if (!this.primaryStarted && Math.hypot(i, s) < v.dragThresholdPx) {
      this.primaryLast = t;
      return;
    }
    this.primaryStarted ? this.onGesture({
      kind: this.primaryKind,
      dx: t.x - this.primaryLast.x,
      dy: t.y - this.primaryLast.y
    }) : (this.primaryStarted = !0, this.emitStartOnce(), this.onGesture({ kind: this.primaryKind, dx: i, dy: s })), this.primaryLast = t;
  };
  onPointerUp = (e) => {
    this.finishPointer(e, !1);
  };
  onPointerCancel = (e) => {
    this.finishPointer(e, !0);
  };
  onLostPointerCapture = (e) => {
    this.finishPointer(e, !0);
  };
  finishPointer(e, t) {
    const r = this.pointers.get(e.pointerId);
    if (r)
      if (this.flushPinchFrame(), this.pointers.delete(e.pointerId), this.pointers.size === 0)
        !t && !this.multiPointer && !this.primaryStarted && r.button !== 2 && this.handleTap(r), this.resetPointerState();
      else if (this.pointers.size === 1) {
        const [i, s] = [...this.pointers.entries()][0];
        this.primaryId = i, this.primaryStart = s, this.primaryLast = s, this.primaryStarted = this.primaryStarted || this.pinchStarted, this.multiPointer = !0, this.pinchStarted = !1;
      } else this.pointers.size === 2 && this.syncPinchAnchor();
  }
  onWheel = (e) => {
    e.preventDefault(), this.wheelTimer === void 0 ? this.onGesture({ kind: "start" }) : clearTimeout(this.wheelTimer), this.wheelTimer = setTimeout(() => {
      this.wheelTimer = void 0;
    }, v.doubleTapMs);
    const t = this.target.getBoundingClientRect();
    this.onGesture({
      kind: "zoom",
      factor: Math.exp(-e.deltaY * v.wheelZoomStep),
      cx: e.clientX - t.left,
      cy: e.clientY - t.top
    });
  };
  onContextMenu = (e) => {
    e.preventDefault();
  };
  schedulePinchFrame() {
    this.pinchFrameId === void 0 && (this.pinchFrameId = requestAnimationFrame(() => {
      this.pinchFrameId = void 0, this.moveMultiplePointers();
    }));
  }
  flushPinchFrame() {
    this.pinchFrameId !== void 0 && (this.cancelPinchFrame(), this.moveMultiplePointers());
  }
  cancelPinchFrame() {
    this.pinchFrameId !== void 0 && (cancelAnimationFrame(this.pinchFrameId), this.pinchFrameId = void 0);
  }
  syncPinchAnchor() {
    const [e, t] = [...this.pointers.values()];
    this.pinchLastCenter = this.center(e, t), this.pinchLastDistance = this.distance(e, t), this.pinchStartCenter = this.pinchLastCenter, this.pinchStartDistance = this.pinchLastDistance;
  }
  emitStartOnce() {
    this.gestureStarted || (this.gestureStarted = !0, this.onGesture({ kind: "start" }));
  }
  moveMultiplePointers() {
    if (this.pointers.size < 2) return;
    const [e, t] = [...this.pointers.values()].slice(0, 2), r = this.center(e, t), i = this.distance(e, t), s = this.pinchStarted ? this.pinchLastCenter : this.pinchStartCenter, o = this.pinchStarted ? this.pinchLastDistance : this.pinchStartDistance, a = s ? { dx: r.x - s.x, dy: r.y - s.y } : { dx: 0, dy: 0 }, l = Math.abs(i - o);
    !this.pinchStarted && Math.hypot(a.dx, a.dy) < v.dragThresholdPx && l < v.dragThresholdPx || (this.pinchStarted || (this.pinchStarted = !0, this.emitStartOnce()), (a.dx !== 0 || a.dy !== 0) && this.onGesture({ kind: "pan", dx: a.dx, dy: a.dy }), o > 0 && Math.abs(i - o) > 1e-9 * o && this.onGesture({
      kind: "zoom",
      factor: i / o,
      cx: r.x,
      cy: r.y
    }), this.pinchLastCenter = r, this.pinchLastDistance = i);
  }
  handleTap(e) {
    const t = Date.now(), r = this.lastTapPosition;
    r !== void 0 && t - this.lastTap <= v.doubleTapMs && r.pointerType === e.pointerType && Math.hypot(e.x - r.x, e.y - r.y) <= v.doubleTapSlopPx ? (this.lastTap = Number.NEGATIVE_INFINITY, this.lastTapPosition = void 0, this.onGesture({ kind: "reset" })) : (this.lastTap = t, this.lastTapPosition = e, this.onGesture({ kind: "tap" }));
  }
  resetPointerState() {
    this.cancelPinchFrame(), this.primaryId = void 0, this.primaryStart = void 0, this.primaryLast = void 0, this.primaryStarted = !1, this.gestureStarted = !1, this.multiPointer = !1, this.pinchLastCenter = void 0, this.pinchLastDistance = 0, this.pinchStartCenter = void 0, this.pinchStartDistance = 0, this.pinchStarted = !1;
  }
  position(e) {
    const t = this.target.getBoundingClientRect();
    return { x: e.clientX - t.left, y: e.clientY - t.top, pointerType: e.pointerType, button: e.button };
  }
  center(e, t) {
    return { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2, pointerType: "touch", button: 0 };
  }
  distance(e, t) {
    return Math.hypot(t.x - e.x, t.y - e.y);
  }
}
function ve(n, e, t) {
  return n / t <= e ? { width: n, height: n / t } : { width: e * t, height: e };
}
function ye(n, e, t, r) {
  const i = () => {
    const o = n.getBoundingClientRect(), a = r ? Math.min(o.width, r.width) : o.width, l = r ? Math.min(o.height, r.height) : o.height, h = ve(a, l, t);
    e.style.width = `${h.width}px`, e.style.height = `${h.height}px`;
  };
  i();
  const s = new ResizeObserver(i);
  return s.observe(n), () => s.disconnect();
}
function Q(n, e, t, r, i) {
  const s = Math.min(i.max, Math.max(i.min, n.scale * e)), o = s / n.scale;
  return {
    scale: s,
    x: t - (t - n.x) * o,
    y: r - (r - n.y) * o
  };
}
const X = 1.25, J = "fit";
function Ze(n) {
  const e = "http://www.w3.org/2000/svg", t = n.createElementNS(e, "svg");
  t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("width", "22"), t.setAttribute("height", "22"), t.setAttribute("aria-hidden", "true");
  for (const [r, i] of [
    ["M2.5 4.5h19v15h-19z", "1.5"],
    // 画面の枠
    ["M9.5 9h5v6h-5z", "1.5"],
    // 枠に合わせる絵
    ["M4 12h4M6.5 10.5 8 12l-1.5 1.5M20 12h-4M17.5 10.5 16 12l1.5 1.5", "1.5"]
    // 左右から絵へ向かう矢印
  ]) {
    const s = n.createElementNS(e, "path");
    s.setAttribute("d", r), s.setAttribute("fill", "none"), s.setAttribute("stroke", "currentColor"), s.setAttribute("stroke-width", i), s.setAttribute("stroke-linejoin", "round"), t.append(s);
  }
  return t;
}
class Qe {
  dispose;
  view = { scale: 1, x: 0, y: 0 };
  rotation = 0;
  image;
  refit;
  controls = [];
  mount(e, t, r) {
    if (r.signal.aborted) return Promise.reject(r.signal.reason);
    if (!t.url) return Promise.reject(new Error("No image URL provided"));
    const i = e.ownerDocument.createElement("img");
    return i.alt = "", i.draggable = !1, i.style.display = "block", i.style.maxWidth = "none", i.style.maxHeight = "none", i.style.userSelect = "none", i.style.touchAction = "none", i.style.transformOrigin = "center center", i.style.willChange = "transform", i.style.cursor = "grab", this.image = i, this.view = { scale: 1, x: 0, y: 0 }, this.rotation = 0, this.controls = this.createControls(e.ownerDocument), new Promise((s, o) => {
      const a = new AbortController(), l = { signal: a.signal };
      let h = !1, c = !1, d;
      const u = (b) => {
        c || (c = !0, o(b));
      }, m = () => {
        if (!i.naturalWidth || !i.naturalHeight) return;
        const b = e.getBoundingClientRect(), x = Math.abs(this.rotation / 90) % 2 === 1, P = i.naturalWidth / i.naturalHeight, I = ve(b.width, b.height, x ? 1 / P : P), $ = x ? I.height : I.width, K = x ? I.width : I.height;
        i.style.width = `${$}px`, i.style.height = `${K}px`, i.style.position = "absolute", i.style.left = `calc(50% - ${$ / 2}px)`, i.style.top = `calc(50% - ${K / 2}px)`, this.resetView();
      };
      this.refit = m;
      const f = () => {
        if (!i.naturalWidth || !i.naturalHeight) {
          p();
          return;
        }
        h = !0, c = !0, m(), d = new ResizeObserver(m), d.observe(e), s();
      }, p = () => {
        const b = new Error(`Failed to load image: ${t.url}`);
        if (h) {
          r.reportError(b);
          return;
        }
        u(b);
      }, y = (b) => {
        if (b.kind === "start")
          r.reportInteraction();
        else if (b.kind === "rotate" || b.kind === "pan")
          this.view = {
            ...this.view,
            x: this.view.x + b.dx * v.panSpeed,
            y: this.view.y + b.dy * v.panSpeed
          }, this.renderView();
        else if (b.kind === "zoom") {
          const x = e.getBoundingClientRect();
          this.view = Q(
            this.view,
            b.factor,
            b.cx - x.width / 2,
            b.cy - x.height / 2,
            { min: v.imageMinZoom, max: v.imageMaxZoom }
          ), this.renderView();
        } else b.kind === "reset" && this.resetView();
      }, g = new be(e, y), E = () => {
        this.dispose === E && (this.dispose = void 0), a.abort(), g.dispose(), d?.disconnect(), i.removeAttribute("src"), i.remove(), this.image = void 0, this.refit = void 0, this.controls = [], u(new DOMException("Image load aborted", "AbortError"));
      };
      this.dispose = E, i.addEventListener("load", f, { ...l, once: !0 }), i.addEventListener("error", p, l), r.signal.addEventListener("abort", E, { ...l, once: !0 }), e.append(i), i.setAttribute("src", t.url);
    });
  }
  unmount() {
    this.dispose?.();
  }
  /** Return to the fitted size and position. The rotation is kept. */
  resetView() {
    this.view = { scale: 1, x: 0, y: 0 }, this.renderView();
  }
  zoomBy(e) {
    this.image && (this.view = Q(this.view, e, 0, 0, {
      min: v.imageMinZoom,
      max: v.imageMaxZoom
    }), this.renderView());
  }
  /**
   * Rotate around the view center. In the fitted view (zoom 1, no pan) the rotated image is
   * fitted again so the whole picture stays visible. Otherwise the image point at the center
   * stays there and the apparent size is kept even though the fitted size changes (within the
   * zoom limits).
   */
  rotateBy(e) {
    const t = this.image;
    if (!t) return;
    if (this.view.scale === 1 && this.view.x === 0 && this.view.y === 0) {
      this.rotation = ((this.rotation + e) % 360 + 360) % 360, this.refit ? this.refit() : this.renderView();
      return;
    }
    const r = () => t.naturalWidth ? parseFloat(t.style.width) / t.naturalWidth : 1, i = r();
    this.rotation = ((this.rotation + e) % 360 + 360) % 360;
    const { scale: s, x: o, y: a } = this.view;
    this.refit?.();
    const l = r(), h = Math.min(
      v.imageMaxZoom,
      Math.max(v.imageMinZoom, i > 0 && l > 0 ? s * i / l : s)
    ), c = i > 0 ? h * l / (s * i) : 1, d = e * Math.PI / 180, u = Math.round(Math.cos(d)), m = Math.round(Math.sin(d));
    this.view = {
      scale: h,
      x: (o * u - a * m) * c + 0,
      y: (o * m + a * u) * c + 0
    }, this.renderView();
  }
  mediaControls() {
    return this.controls;
  }
  createControls(e) {
    return [
      { className: "zoom-in", label: "Zoom in", text: "+", keys: "+", shortcut: "+", run: () => this.zoomBy(X) },
      { className: "zoom-out", label: "Zoom out", text: "−", keys: "-", shortcut: "-", run: () => this.zoomBy(1 / X) },
      { className: "zoom-reset", label: "Fit to screen", text: J, keys: "0", shortcut: "0", run: () => this.resetView() },
      { className: "rotate-left", label: "Rotate left", text: "↺", keys: "L", shortcut: "l", run: () => this.rotateBy(-90) },
      { className: "rotate-right", label: "Rotate right", text: "↻", keys: "R", shortcut: "r", run: () => this.rotateBy(90) }
    ].map(({ className: t, label: r, text: i, keys: s, shortcut: o, run: a }) => {
      const l = e.createElement("button");
      return l.type = "button", l.className = `image-control image-${t}`, i === J ? l.append(Ze(e)) : l.textContent = i, l.setAttribute("aria-label", r), l.setAttribute("aria-keyshortcuts", o), l.title = `${r} (${s})`, l.addEventListener("click", a), l;
    });
  }
  renderView() {
    this.image && (this.image.style.transform = `translate3d(${this.view.x}px, ${this.view.y}px, 0) rotate(${this.rotation}deg) scale(${this.view.scale})`);
  }
}
class Xe {
  reservesBottomBar = !0;
  dispose;
  mount(e, t, r) {
    if (r.signal.aborted) return Promise.reject(r.signal.reason);
    if (!t.url) return Promise.reject(new Error("No video URL provided"));
    const i = e.ownerDocument.createElement("video");
    return i.controls = !0, i.setAttribute("controlslist", "nodownload"), i.preload = "auto", i.style.objectFit = "contain", i.textContent = "Your browser does not support the video tag.", new Promise((s, o) => {
      const a = new AbortController(), l = { signal: a.signal };
      let h, c = !1;
      const d = () => {
        !i.videoWidth || !i.videoHeight || (h = ye(
          e,
          i,
          i.videoWidth / i.videoHeight,
          t.fitToContainer ? void 0 : { width: i.videoWidth, height: i.videoHeight }
        ));
      }, u = () => {
        c = !0, s();
      }, m = () => {
        const p = new Error(`Failed to load video: ${t.url}`);
        if (c) {
          r.reportError(p);
          return;
        }
        i.removeEventListener("loadeddata", u), o(p);
      }, f = () => {
        this.dispose = void 0, a.abort(), h?.(), o(new DOMException("Video load aborted", "AbortError")), i.paused || i.pause(), i.removeAttribute("src"), i.networkState !== i.NETWORK_EMPTY && i.load(), i.remove();
      };
      this.dispose = f, i.addEventListener("loadedmetadata", d, { ...l, once: !0 }), i.addEventListener("loadeddata", u, { ...l, once: !0 }), i.addEventListener("error", m, l), i.addEventListener("play", r.reportInteraction, l), r.signal.addEventListener("abort", f, { ...l, once: !0 }), i.setAttribute("src", t.url), e.append(i);
    });
  }
  unmount() {
    this.dispose?.();
  }
}
const Je = 16 / 9;
class et {
  reservesBottomBar = !0;
  dispose;
  mount(e, t, r) {
    if (r.signal.aborted) return Promise.reject(r.signal.reason);
    const i = e.ownerDocument.createElement("iframe");
    i.title = "YouTube video", i.setAttribute("allowfullscreen", ""), i.setAttribute(
      "allow",
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
    ), i.setAttribute("referrerpolicy", "strict-origin-when-cross-origin"), i.style.border = "0";
    const s = ke(t.url);
    return s === null ? (i.hidden = !0, this.dispose = () => {
      i.remove(), this.dispose = void 0;
    }, e.append(i), Promise.reject(new Error("Invalid YouTube URL"))) : new Promise((o, a) => {
      const l = new AbortController(), h = { signal: l.signal }, c = ye(e, i, Je), d = () => {
        i.removeEventListener("error", u), o();
      }, u = () => {
        i.removeEventListener("load", d), a(new Error("Failed to load YouTube iframe"));
      }, m = () => {
        i.getRootNode().activeElement === i && r.reportInteraction();
      }, f = () => {
        this.dispose = void 0, l.abort(), c(), a(new DOMException("YouTube load aborted", "AbortError")), i.remove();
      };
      this.dispose = f, i.addEventListener("load", d, { ...h, once: !0 }), i.addEventListener("error", u, { ...h, once: !0 }), e.ownerDocument.defaultView?.addEventListener("blur", m, h), r.signal.addEventListener("abort", f, { ...h, once: !0 }), i.setAttribute("src", s), e.append(i);
    });
  }
  unmount() {
    this.dispose?.();
  }
}
class tt {
  constructor(e) {
    this.type = e;
  }
  type;
  async mount() {
    throw new Error(`Unsupported media type: ${this.type}`);
  }
  unmount() {
  }
}
async function it(n) {
  switch (n) {
    case "image":
      return new Qe();
    // Everything that draws with three.js is loaded on first use, so a page of images, videos and
    // YouTube links never fetches it.
    case "panorama": {
      const { PanoramaRenderer: e } = await S(() => import("./panorama-renderer-DtSQHPBH-BHDvcvMg.js"), "panorama renderer");
      return new e();
    }
    case "video":
      return new Xe();
    case "youtube":
      return new et();
    case "3dmodel": {
      const { ModelRenderer: e } = await S(() => import("./model-renderer-BCiNaY8J-BM1l2z0u.js"), "3D model renderer");
      return new e();
    }
    case "gaussian": {
      const { GaussianRenderer: e } = await S(() => import("./gaussian-renderer-C7Ol9QTN-7C1EgqW3.js"), "Gaussian splat renderer");
      return new e();
    }
    default:
      return new tt(n);
  }
}
const rt = 250, ee = 1.25, st = 'button, [href], iframe, video[controls], input, select, textarea, [tabindex]:not([tabindex="-1"])';
function nt(n) {
  let e = n.activeElement;
  for (; e?.shadowRoot?.activeElement; ) e = e.shadowRoot.activeElement;
  return e;
}
const T = { count: 0, html: "", body: "" };
class F extends H {
  items = [];
  currentIndex = 0;
  loop = !1;
  activeMount;
  barVisibility;
  gestures;
  debugTimer;
  previousFocus;
  scrollLocked = !1;
  /** `?` キーで説明を開く前のフォーカス（Esc で説明を閉じたらそこへ戻す） */
  helpReturnFocus;
  pendingControlFocus;
  captionThreshold = 0;
  get index() {
    return this.currentIndex;
  }
  open(e, t = 0, r) {
    if (!Array.isArray(e))
      throw new TypeError(
        'cc-viewer.open(items, index, opts) expects an array of media items. The 1.x form open(url, type, attributes) was removed in 2.0; see "Migrating to 2.0" in the @c4h/chuci API documentation.'
      );
    if (e.length === 0) {
      this.close();
      return;
    }
    this.render();
    const i = this.query(".backdrop"), s = !this.activeMount;
    if (s) {
      const o = nt(this.ownerDocument);
      o instanceof HTMLElement && (this.previousFocus = o), this.gestures = new be(
        this.query(".content"),
        (a) => {
          a.kind === "tap" && this.barVisibility?.poked();
        },
        { observeOnly: !0 }
      ), this.ownerDocument.defaultView?.addEventListener(
        "keydown",
        this.onKeyDown,
        !0
      ), this.ownerDocument.addEventListener("focusin", this.onFocusIn, !0), this.ownerDocument.defaultView?.addEventListener("resize", this.onResize), this.lockScroll(), i.hidden = !1;
    }
    this.items = e.map(re), this.loop = r?.loop ?? !1, this.showItem(
      k(
        Number.isFinite(t) ? Math.trunc(t) : 0,
        e.length,
        this.loop
      )
    ), s && this.query(".nav-close").focus();
  }
  close() {
    if (!this.activeMount) return;
    this.gestures?.dispose(), this.gestures = void 0, this.ownerDocument.defaultView?.removeEventListener(
      "keydown",
      this.onKeyDown,
      !0
    ), this.ownerDocument.removeEventListener("focusin", this.onFocusIn, !0), this.ownerDocument.defaultView?.removeEventListener("resize", this.onResize), this.clearRenderer(), this.items = [], this.query(".backdrop").hidden = !0, this.query(".caption").replaceChildren(), this.setHelpOpen(!1), this.unlockScroll();
    const e = this.previousFocus;
    this.previousFocus = void 0, e?.isConnected && e.focus(), this.dispatch("cc-viewer-close");
  }
  /**
   * Keep the page behind the modal viewer from scrolling (wheel, PageDown, Space, ...).
   * The page's own values are saved by the first viewer to open and restored by the last to close.
   */
  lockScroll() {
    if (this.scrollLocked) return;
    this.scrollLocked = !0;
    const { documentElement: e, body: t } = this.ownerDocument;
    T.count++ === 0 && (T.html = e.style.overflow, T.body = t?.style.overflow ?? ""), e.style.overflow = "hidden", t && (t.style.overflow = "hidden");
  }
  unlockScroll() {
    if (!this.scrollLocked || (this.scrollLocked = !1, --T.count > 0)) return;
    T.count = 0;
    const { documentElement: e, body: t } = this.ownerDocument;
    e.style.overflow = T.html, t && (t.style.overflow = T.body);
  }
  /**
   * 帯（キャプションと点）の中にキーボードのフォーカス（:focus-visible）があるか、説明を
   * 開いている間は帯を隠さない。マウスやタッチで点を押しただけなら、ふだんどおり隠す
   */
  barHeld = () => {
    const e = this.shadowRoot?.activeElement;
    if (e instanceof HTMLElement && e.closest(".caption"))
      try {
        if (e.matches(":focus-visible")) return !0;
      } catch {
        return !0;
      }
    return this.query(".help-panel")?.hidden === !1;
  };
  tabbables() {
    return Array.from(this.queryAll(st)).filter(
      (e) => !e.closest("[hidden]") && !e.disabled
    );
  }
  /** Keep Tab and Shift+Tab inside the viewer while it is open. */
  trapTab(e) {
    const t = this.tabbables(), r = this.shadowRoot?.activeElement, i = r ? t.indexOf(r) : -1, s = t.length - 1;
    let o;
    if (t.length === 0) o = void 0;
    else if (e.shiftKey && i <= 0) o = t[s];
    else if (!e.shiftKey && (i === -1 || i === s)) o = t[0];
    else return;
    e.preventDefault(), o?.focus();
  }
  /** Bring focus back if it escapes the modal viewer (e.g. leaving an embedded iframe). */
  onFocusIn = (e) => {
    const t = e.target;
    if (t === this) {
      this.barVisibility?.poked();
      return;
    }
    !t || this.contains(t) || t instanceof F || this.query(".nav-close")?.focus();
  };
  setHelpOpen(e) {
    const t = this.query(".nav-help"), r = this.query(".help-panel");
    if (!(!t || !r)) {
      if (e && r.hidden) {
        const i = this.shadowRoot?.activeElement;
        this.helpReturnFocus = i instanceof HTMLElement ? i : void 0;
      }
      t.setAttribute("aria-expanded", String(e)), r.hidden = !e, e ? this.renderHelp() : r.replaceChildren();
    }
  }
  /** Esc で説明を閉じ、開く前のフォーカスへ戻す（なければ「?」へ） */
  closeHelpRestoringFocus() {
    const e = this.helpReturnFocus;
    this.helpReturnFocus = void 0, this.setHelpOpen(!1), e?.isConnected && !e.closest("[hidden]") ? e.focus() : this.query(".nav-help")?.focus();
  }
  /** 画面の幅が変わったら、点と「n / N」の切り替えをやり直す */
  onResize = () => {
    if (!this.activeMount) return;
    const e = this.ownerDocument.defaultView?.innerWidth ?? 0;
    V(e) !== this.captionThreshold && this.renderCaption();
  };
  renderCaption() {
    const e = this.items[this.currentIndex];
    if (!e) return;
    const t = this.items.length, r = this.ownerDocument.defaultView?.innerWidth ?? 0;
    this.captionThreshold = V(r);
    const i = this.query(".caption"), s = this.shadowRoot?.activeElement, o = s instanceof HTMLElement && i.contains(s);
    ae(
      i,
      oe(t, e.caption, !1, this.captionThreshold),
      this.currentIndex,
      t,
      (l) => this.goTo(l),
      "viewer"
    );
    const a = this.shadowRoot?.activeElement;
    o && !(a instanceof HTMLElement && i.contains(a)) && (i.querySelector(".cc-bar-counter") ?? this.query(".content"))?.focus({ preventScroll: !0 });
  }
  /** 今のメディアで使える操作だけを、1 行 1 項目のリストで出す */
  renderHelp() {
    const e = this.query(".help-panel");
    if (!e || e.hidden) return;
    const t = (this.ownerDocument.defaultView?.navigator.language ?? "").startsWith("ja") ? W.ja : W.en, r = this.items[this.currentIndex], i = this.activeMount?.renderer, s = r?.type === "image" ? t.resetKeysImage : r?.type === "panorama" ? t.resetKeysPanorama : t.resetKeys3d, o = [
      ...r?.type === "image" ? t.pointerImage : r?.type === "panorama" ? t.pointerPanorama : r?.type === "3dmodel" || r?.type === "gaussian" ? t.pointer3d : [],
      ...t.keys,
      ...i?.zoomBy ? t.zoomKeys : [],
      ...i?.resetView ? s : [],
      ...i?.rotateBy ? t.rotateKeys : []
    ], a = this.ownerDocument.createElement("ul");
    for (const l of o) {
      const h = this.ownerDocument.createElement("li");
      h.textContent = l, a.append(h);
    }
    e.replaceChildren(a);
  }
  disconnectedCallback() {
    this.close(), super.disconnectedCallback();
  }
  firstUpdated() {
    this.dispatch("load");
  }
  render() {
    if (this.query(".backdrop")) return;
    this.updateShadowRoot(`
      <style>
        .backdrop {
          position: fixed;
          inset: 0;
          background: #000;
          color: #fff;
          z-index: var(--cc-viewer-z-index, 1000);
        }
        .viewport {
          position: absolute;
          inset: env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px)
            env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px);
          isolation: isolate;
        }
        .content, .renderer-host {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        .content { z-index: 0; }
        .renderer-host {
          display: grid;
          place-items: center;
        }
        .caption, .nav-button, .top-area {
          position: absolute;
          z-index: 2;
        }
        .caption {
          bottom: 0;
          left: 0;
          right: 0;
          padding: 8px 12px;
          max-height: 30vh;
          overflow: auto;
          background: rgba(0, 0, 0, .75);
        }
        .reserve-bottom-bar {
          display: grid;
          grid-template-rows: minmax(0, 1fr) auto;
        }
        .reserve-bottom-bar .content {
          position: relative;
          inset: auto;
          grid-row: 1;
        }
        .reserve-bottom-bar .caption {
          position: static;
          grid-row: 2;
        }
        /* 帯を確保するときは、前後ボタンを帯を除いた描画領域の中央に置く（再生ボタンと重ねない） */
        .reserve-bottom-bar .nav-prev,
        .reserve-bottom-bar .nav-next {
          grid-row: 1 / 2;
          grid-column: 1 / 2;
        }
        .nav-button {
          display: grid;
          place-items: center;
          min-width: 44px;
          min-height: 44px;
          padding: 0 8px;
          border: 1px solid rgba(255, 255, 255, .45);
          border-radius: 4px;
          color: inherit;
          background: rgba(0, 0, 0, .75);
          font: 26px/1 sans-serif;
          cursor: pointer;
        }
        .bar-hidden .nav-button { opacity: .6; }
        .nav-button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; opacity: 1; }
        .content:focus { outline: none; }
        /* 上の帯：右寄せのボタン列（狭い幅では折り返す）と、その下に説明・デバッグ欄を積む */
        .top-area {
          top: 12px;
          left: 12px;
          right: 12px;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
          pointer-events: none;
          /* 開いた説明が前後ボタンの下に潜らないよう、上の帯を前面に置く */
          z-index: 3;
        }
        .toolbar, .media-controls {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-end;
          gap: 8px;
        }
        .toolbar > *, .help-panel { pointer-events: auto; }
        .toolbar .nav-button { position: static; }
        .nav-prev, .nav-next { top: 50%; transform: translateY(-50%); }
        .nav-prev { left: 12px; }
        .nav-next { right: 12px; }
        .media-controls > .nav-button { font: 20px/1 sans-serif; }
        /* 説明は「?」の真下に右寄せで出す。左右の 52px（前後ボタンの列）には入れず、前後ボタンを塞がない */
        .help-panel {
          align-self: flex-end;
          margin: 0 52px;
          max-width: calc(100% - 104px);
        }
        .debug-panel { align-self: flex-start; }
        .toolbar-end { display: flex; flex-wrap: nowrap; gap: 8px; }
        .help-panel ul { margin: 0; padding-left: 1.2em; }
        .help-panel {
          box-sizing: border-box;
          padding: 8px 12px;
          background: rgba(0, 0, 0, .85);
          border: 1px solid rgba(255, 255, 255, .45);
          border-radius: 4px;
          font: 14px/1.5 sans-serif;
        }
        .debug-panel {
          max-width: 100%;
          box-sizing: border-box;
          padding: 8px;
          background: rgba(0, 0, 0, .75);
          font: 12px/1.4 monospace;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
          pointer-events: none;
        }
        .spinner, .viewer-error {
          position: absolute;
          top: 50%;
          left: 50%;
          z-index: 1;
          translate: -50% -50%;
          pointer-events: none;
        }
        .spinner {
          width: 32px;
          height: 32px;
          border: 3px solid rgba(255, 255, 255, .35);
          border-top-color: #fff;
          border-radius: 50%;
          animation: cc-viewer-spin .8s linear infinite;
        }
        .viewer-error {
          max-width: 80%;
          padding: 8px 12px;
          background: rgba(0, 0, 0, .85);
          text-align: center;
          overflow-wrap: anywhere;
        }
        @keyframes cc-viewer-spin { to { transform: rotate(1turn); } }
        @media (prefers-reduced-motion: reduce) { .spinner { animation: none; } }
        ${le}
        [hidden] { display: none; }
      </style>
      <div class="backdrop" role="dialog" aria-modal="true" aria-label="Media viewer" hidden>
        <div class="viewport">
          <div class="content" tabindex="-1"></div>
          <div class="spinner" role="status" aria-label="Loading" hidden></div>
          <div class="viewer-error" role="alert" hidden></div>
          <div class="top-area">
            <div class="toolbar">
              <div class="media-controls"></div>
              <div class="toolbar-end">
                <button class="nav-button nav-help" type="button" aria-label="Controls help" title="Controls help (?)" aria-keyshortcuts="?" aria-expanded="false" aria-controls="cc-viewer-help">?</button>
                <button class="nav-button nav-close" type="button" aria-label="Close" title="Close (Esc)" aria-keyshortcuts="Escape">×</button>
              </div>
            </div>
            <div class="help-panel" id="cc-viewer-help" role="note" hidden></div>
            <div class="debug-panel" hidden></div>
          </div>
          <button class="nav-button nav-prev" type="button" aria-label="Previous" title="Previous (←)" aria-keyshortcuts="ArrowLeft" hidden>‹</button>
          <button class="nav-button nav-next" type="button" aria-label="Next" title="Next (→)" aria-keyshortcuts="ArrowRight" hidden>›</button>
          <div class="caption" hidden></div>
        </div>
      </div>
    `), this.query(".nav-prev").addEventListener("click", () => this.step(-1)), this.query(".nav-next").addEventListener("click", () => this.step(1)), this.query(".nav-close").addEventListener("click", () => this.close());
    const e = this.query(".content");
    e.addEventListener("pointerdown", () => {
      const t = this.shadowRoot?.activeElement;
      (!t || !e.contains(t)) && e.focus({ preventScroll: !0 });
    }), this.query(".nav-help").addEventListener(
      "click",
      () => this.setHelpOpen(this.query(".help-panel").hidden === !0)
    ), this.query(".backdrop").addEventListener("pointermove", (t) => {
      t.pointerType === "mouse" && t.buttons === 0 && this.barVisibility?.poked();
    });
  }
  onKeyDown = (e) => {
    if (this.barVisibility?.poked(), e.key === "Tab") {
      this.trapTab(e);
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const t = this.activeMount?.renderer;
    switch (e.key) {
      case "ArrowLeft":
        this.step(-1);
        break;
      case "ArrowRight":
        this.step(1);
        break;
      case "Escape":
        this.query(".help-panel").hidden === !1 ? this.closeHelpRestoringFocus() : this.close();
        break;
      case "?":
        this.setHelpOpen(this.query(".help-panel").hidden === !0);
        break;
      case "+":
      case "=":
        if (!t?.zoomBy) return;
        t.zoomBy(ee);
        break;
      case "-":
      case "_":
        if (!t?.zoomBy) return;
        t.zoomBy(1 / ee);
        break;
      case "0":
        if (!t?.resetView) return;
        t.resetView();
        break;
      case "r":
      case "R":
      case "l":
      case "L":
        if (!t?.rotateBy) return;
        t.rotateBy(e.key.toLowerCase() === "r" ? 90 : -90);
        break;
      default:
        return;
    }
    e.preventDefault(), e.stopPropagation();
  };
  step(e) {
    this.goTo(se(this.index, e, this.items.length, this.loop));
  }
  goTo(e) {
    !this.activeMount || e === this.index || (this.showItem(e), this.dispatch("cc-viewer-index-change", { index: e }));
  }
  /** 中のフォーカスを失う前に、ビューアの描画面（.content）へ逃がす。BODY へ落とさない */
  rescueFocus(e) {
    const t = this.shadowRoot?.activeElement;
    t instanceof HTMLElement && e.contains(t) && this.query(".content")?.focus({ preventScroll: !0 });
  }
  restoreControlFocus(e) {
    const t = this.pendingControlFocus;
    this.pendingControlFocus = void 0, !(!t || this.shadowRoot?.activeElement !== this.query(".content")) && e.find((r) => r.className === t)?.focus({ preventScroll: !0 });
  }
  setBarVisible = (e) => {
    const t = this.query(".caption");
    e || this.rescueFocus(t), t.hidden = !e || !t.firstElementChild, this.query(".backdrop").classList.toggle("bar-hidden", !e);
  };
  showItem(e) {
    const t = this.query(".media-controls"), r = this.shadowRoot?.activeElement;
    this.pendingControlFocus = r instanceof HTMLElement && t.contains(r) ? r.className : void 0, this.rescueFocus(t), this.clearRenderer(), this.currentIndex = e;
    const i = this.items[e], s = this.items.length;
    this.renderCaption(), this.setBarVisible(!0), this.query(".nav-prev").hidden = s <= 1 || !this.loop && e === 0, this.query(".nav-next").hidden = s <= 1 || !this.loop && e === s - 1;
    const o = this.ownerDocument.createElement("div");
    o.className = "renderer-host", this.query(".content").append(o);
    const a = { host: o, controller: new AbortController() };
    this.activeMount = a, this.query(".spinner").hidden = !1, i.debugMode && (this.refreshDebug(a), this.debugTimer = setInterval(
      () => this.refreshDebug(a),
      rt
    )), this.mountRenderer(a, i), this.renderHelp();
  }
  async mountRenderer(e, t) {
    try {
      const r = await it(t.type);
      if (this.activeMount !== e) {
        r.unmount();
        return;
      }
      if (e.renderer = r, this.renderHelp(), r.reservesBottomBar ? this.query(".viewport").classList.add("reserve-bottom-bar") : (this.barVisibility = new Ye(
        this.setBarVisible,
        void 0,
        void 0,
        this.barHeld
      ), this.barVisibility.shown()), await r.mount(e.host, t, {
        signal: e.controller.signal,
        reportInteraction: () => {
          this.activeMount === e && this.barVisibility?.interacted();
        },
        reportError: (s) => this.reportRendererError(e, s),
        requestDebugRefresh: () => {
          t.debugMode && this.activeMount === e && this.refreshDebug(e);
        }
      }), this.activeMount !== e) return;
      const i = r.mediaControls?.() ?? [];
      for (const s of i) s.classList.add("nav-button");
      this.query(".media-controls").replaceChildren(...i), this.restoreControlFocus(i), this.renderHelp(), t.debugMode && this.refreshDebug(e);
    } catch (r) {
      this.reportRendererError(e, r);
    } finally {
      this.activeMount === e && (this.query(".spinner").hidden = !0);
    }
  }
  reportRendererError(e, t) {
    if (this.activeMount !== e) return;
    const r = this.query(".viewer-error");
    r.textContent = t instanceof Error ? t.message : String(t), r.hidden = !1;
  }
  refreshDebug(e) {
    const t = this.query(".debug-panel"), r = e.renderer?.debugEntries?.() ?? [], i = (this.ownerDocument.defaultView?.navigator.language ?? "").startsWith("ja") ? j.ja : j.en, s = r.map(({ label: o, value: a }) => `${o}: ${a}`);
    t.replaceChildren(
      ...[...s, i].map((o) => {
        const a = this.ownerDocument.createElement("div");
        return a.textContent = o, a;
      })
    ), t.hidden = !1;
  }
  clearRenderer() {
    const e = this.activeMount;
    this.activeMount = void 0, this.barVisibility?.dispose(), this.barVisibility = void 0, this.query(".viewport").classList.remove("reserve-bottom-bar"), e && (e.controller.abort(), e.renderer?.unmount(), e.host.remove()), clearInterval(this.debugTimer), this.debugTimer = void 0;
    const t = this.query(".debug-panel");
    t.hidden = !0, t.replaceChildren(), this.query(".media-controls").replaceChildren(), this.query(".spinner").hidden = !0;
    const r = this.query(".viewer-error");
    r.hidden = !0, r.textContent = "";
  }
}
customElements.get("cc-viewer") || customElements.define("cc-viewer", F);
class ot extends w {
  get slides() {
    return Array.from(this.querySelectorAll("qy-swiper-slide"));
  }
  viewerTagName() {
    return "qy-viewer";
  }
}
class at extends me {
}
customElements.get("qy-swiper") || customElements.define("qy-swiper", ot);
customElements.get("qy-swiper-slide") || customElements.define("qy-swiper-slide", at);
class lt extends HTMLElement {
  _shadowRoot;
  _connected = !1;
  constructor() {
    super(), this._shadowRoot = this.attachShadow({ mode: "open" });
  }
  connectedCallback() {
    this._connected ? this.render() : (this._connected = !0, this.render(), this.firstUpdated());
  }
  disconnectedCallback() {
    this._connected = !1;
  }
  attributeChangedCallback(e, t, r) {
    t !== r && this.render();
  }
  firstUpdated() {
  }
  // Template literal values can be any type that can be converted to string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  html(e, ...t) {
    return e.reduce((r, i, s) => r + i + (t[s] || ""), "");
  }
  // Template literal values can be any type that can be converted to string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  css(e, ...t) {
    return `<style>${e.reduce((i, s, o) => i + s + (t[o] || ""), "")}</style>`;
  }
  updateShadowRoot(e) {
    this._shadowRoot.innerHTML = e;
  }
  query(e) {
    return this._shadowRoot.querySelector(e);
  }
  queryAll(e) {
    return this._shadowRoot.querySelectorAll(e);
  }
  // Custom event detail can be any type
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dispatch(e, t) {
    this.dispatchEvent(new CustomEvent(e, {
      detail: t,
      bubbles: !0,
      composed: !0
    }));
  }
}
class ht extends F {
}
customElements.get("qy-viewer-inner") || customElements.define("qy-viewer-inner", ht);
class ct extends lt {
  _currentSlideIndex = 0;
  _currentType = "";
  ccViewer;
  items = [];
  static get observedAttributes() {
    return ["currentslideindex", "currenttype"];
  }
  get currentSlideIndex() {
    return this._currentSlideIndex;
  }
  set currentSlideIndex(e) {
    const t = e ?? 0;
    this._currentSlideIndex !== t && (this._currentSlideIndex = t, this.setAttribute("currentslideindex", String(t)));
  }
  get currentType() {
    return this._currentType;
  }
  set currentType(e) {
    const t = e ?? "";
    this._currentType !== t && (this._currentType = t, t ? this.setAttribute("currenttype", t) : this.removeAttribute("currenttype"));
  }
  attributeChangedCallback(e, t, r) {
    t !== r && (e === "currentslideindex" ? this._currentSlideIndex = r ? Number(r) : 0 : e === "currenttype" && (this._currentType = r || "")), super.attributeChangedCallback(e, t, r);
  }
  /**
   * Open the viewer. Each item needs `url` and `type`; other fields are optional.
   * The 1.x form `open(url, type, attributes)` rejects with a `TypeError` (this method is async).
   */
  async open(e, t, r) {
    this.render();
    const i = this.ccViewer;
    this.items = Array.isArray(e) ? e.slice() : [], i.style.display = "block", i.open(e, t, r), this.currentSlideIndex = i.index, this.currentType = this.items[i.index]?.type ?? "";
  }
  close() {
    this.currentType = "", this.ccViewer?.close();
  }
  firstUpdated() {
    this.dispatchEvent(new CustomEvent("load"));
  }
  render() {
    this.ccViewer || (this.updateShadowRoot(this.html`
      <style>
        :host {
          --qy-viewer-z-index: 1000;
        }

        qy-viewer-inner {
          --cc-viewer-z-index: var(--qy-viewer-z-index);
        }
      </style>
      <qy-viewer-inner></qy-viewer-inner>
    `), this.ccViewer = this.query("qy-viewer-inner"), this.ccViewer.addEventListener("cc-viewer-index-change", (e) => {
      const { index: t } = e.detail;
      this.currentSlideIndex = t, this.currentType = this.items[t]?.type ?? "";
    }), this.ccViewer.addEventListener("cc-viewer-close", () => {
      this.items = [], this.currentType = "";
    }));
  }
}
customElements.define("qy-viewer", ct);
export {
  Ae as A,
  B,
  C,
  ot as Q,
  at as a,
  v as b,
  ct as c,
  Ce as k,
  be as m
};
