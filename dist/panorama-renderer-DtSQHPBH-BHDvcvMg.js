import { T as b, a as w, S as D, b as v, c as S, d as y, B as x, V as M, M as n } from "./three-stage-B-6jpz4Z-g6z0G8cy.js";
import { m as R, A as I, b as h } from "./index-BU_8SUjW.js";
const l = { yawDeg: -90, pitchDeg: 0, fovDeg: 80 }, u = n.degToRad(h.panoramaMaxPitchDeg);
function f(o) {
  o.position.set(0, 0, 0), o.rotation.set(
    n.degToRad(l.pitchDeg),
    -n.degToRad(l.yawDeg),
    0,
    "YXZ"
  ), o.fov = l.fovDeg, o.updateProjectionMatrix(), o.updateMatrixWorld();
}
class L {
  constructor(e, t) {
    this.camera = e, this.gestures = t, this.reset(), this.unsubscribe = t.subscribe((a) => this.onGesture(a));
  }
  camera;
  gestures;
  rotation = new M();
  unsubscribe;
  get yawDeg() {
    return -n.radToDeg(this.camera.rotation.y);
  }
  get pitchDeg() {
    return n.radToDeg(this.camera.rotation.x);
  }
  get fovDeg() {
    return this.camera.fov;
  }
  reset() {
    this.rotation.set(0, 0), f(this.camera);
  }
  /** Advance pending drag rotation. dt is the elapsed time in seconds. */
  update(e) {
    if (e <= 0 || this.rotation.lengthSq() === 0) return;
    const t = h.dampingFactor ** (e * h.dampingReferenceHz), a = 1 - t, { x: r, y: s } = this.camera.rotation;
    this.camera.rotation.set(
      n.clamp(r + this.rotation.y * a, -u, u),
      s + this.rotation.x * a,
      0
    ), this.rotation.multiplyScalar(t), this.rotation.lengthSq() < Number.EPSILON ** 2 && this.rotation.set(0, 0);
  }
  dispose() {
    this.unsubscribe(), this.rotation.set(0, 0);
  }
  onGesture(e) {
    if (e.kind === "reset")
      this.reset();
    else if (e.kind === "zoom") {
      const { factor: t } = e;
      if (!Number.isFinite(t) || t <= 0 || t === 1) return;
      this.camera.fov = n.clamp(this.fovDeg / t, h.panoramaMinFovDeg, h.panoramaMaxFovDeg), this.camera.updateProjectionMatrix();
    } else if (e.kind === "rotate") {
      const t = this.gestures.viewportHeight;
      if (t <= 0) return;
      const a = 2 * Math.PI * h.rotateSpeed / t;
      this.rotation.x += e.dx * a;
      const r = this.camera.rotation.x, s = r + this.rotation.y + e.dy * a;
      this.rotation.y = n.clamp(s, -u, u) - r;
    }
  }
}
async function A(o, e, t, a) {
  if (t.throwIfAborted(), !e.url) throw new Error("No panorama URL provided");
  const r = a ?? await I(o.renderer.domElement.ownerDocument, e.url, t, "panorama");
  t.throwIfAborted();
  const s = new w(r);
  s.colorSpace = D, s.needsUpdate = !0;
  const i = new v(
    new S(500, 64, 32),
    new y({ map: s, side: x, toneMapped: !1 })
  );
  i.scale.x = -1, f(o.camera), o.scene.add(i);
}
class P {
  rig;
  cleanup;
  loadState = "Idle";
  async mount(e, t, a) {
    this.unmount(), a.signal.throwIfAborted();
    const r = new AbortController(), { signal: s } = r;
    let i, g, m;
    const c = () => {
      this.cleanup === c && (this.cleanup = void 0, a.signal.removeEventListener("abort", c), r.abort(a.signal.reason), m?.dispose(), g?.dispose(), this.rig = void 0, this.loadState = "Idle", i?.dispose());
    };
    this.cleanup = c, a.signal.addEventListener("abort", c, { once: !0 });
    try {
      this.loadState = "Loading", i = new b(e), a.requestDebugRefresh(), await A(i, t, s), s.throwIfAborted(), g = new R(e, (p) => {
        p.kind === "start" && a.reportInteraction();
      });
      const d = new L(i.camera, g);
      m = this.rig = d, i.onFrame((p) => d.update(p)), this.loadState = "Ready", a.requestDebugRefresh();
    } catch (d) {
      throw this.cleanup === c && (c(), this.loadState = "Error", a.requestDebugRefresh()), d;
    }
  }
  unmount() {
    this.cleanup?.();
  }
  resetView() {
    this.rig?.reset();
  }
  debugEntries() {
    const e = [];
    if (this.rig || this.loadState === "Loading") {
      const { yawDeg: t, pitchDeg: a, fovDeg: r } = this.rig ?? l;
      e.push(
        { label: "Camera Orientation", value: [t, a].join(",") },
        { label: "Field of View", value: String(r) }
      );
    }
    return [...e, { label: "Load State", value: this.loadState }];
  }
}
export {
  P as PanoramaRenderer,
  A as preparePanoramaScene
};
