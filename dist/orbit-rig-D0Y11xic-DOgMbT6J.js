import { p as i, V as m, ae as f, M as n } from "./three-stage-B-6jpz4Z-g6z0G8cy.js";
import { b as r } from "./index-BU_8SUjW.js";
function d(h) {
  const t = h?.split(",").map((o) => o.trim());
  if (!t || t.length !== 3 || t.some((o) => o === "")) return;
  const [e, s, a] = t.map(Number);
  if ([e, s, a].every(Number.isFinite)) return new i(e, s, a);
}
class g {
  constructor(t, e) {
    this.camera = t, this.gestures = e, this.homePosition = t.position.clone(), this.unsubscribe = e.subscribe((s) => this.onGesture(s));
  }
  camera;
  gestures;
  focus = new i();
  homePosition;
  homeTarget = new i();
  rotation = new m();
  pan = new i();
  offset = new i();
  spherical = new f();
  unsubscribe;
  get target() {
    return this.focus;
  }
  setHome(t, e) {
    this.homePosition.copy(t), this.homeTarget.copy(e), this.reset();
  }
  reset() {
    this.rotation.set(0, 0), this.pan.set(0, 0, 0), this.target.copy(this.homeTarget), this.camera.position.copy(this.homePosition), this.camera.lookAt(this.target), this.camera.updateMatrixWorld();
  }
  /** Advance pending drag movement. dt is the elapsed time in seconds. */
  update(t) {
    if (t <= 0 || this.rotation.lengthSq() + this.pan.lengthSq() === 0) return;
    const e = r.dampingFactor ** (t * r.dampingReferenceHz), s = 1 - e;
    this.offset.subVectors(this.camera.position, this.target), this.rotation.lengthSq() > 0 && this.offset.lengthSq() > 0 && (this.spherical.setFromVector3(this.offset), this.spherical.theta += this.rotation.x * s, this.spherical.phi += this.rotation.y * s, this.spherical.makeSafe(), this.offset.setFromSpherical(this.spherical)), this.target.addScaledVector(this.pan, s), this.camera.position.copy(this.target).add(this.offset), this.camera.lookAt(this.target), this.rotation.multiplyScalar(e), this.pan.multiplyScalar(e), this.rotation.lengthSq() < Number.EPSILON ** 2 && this.rotation.set(0, 0), this.pan.lengthSq() < Number.EPSILON ** 2 && this.pan.set(0, 0, 0);
  }
  dispose() {
    this.unsubscribe(), this.rotation.set(0, 0), this.pan.set(0, 0, 0);
  }
  onGesture(t) {
    if (t.kind === "reset")
      this.reset();
    else if (t.kind === "zoom")
      this.zoom(t.factor);
    else if (t.kind === "rotate" || t.kind === "pan") {
      const e = this.gestures.viewportHeight;
      if (e <= 0) return;
      if (t.kind === "rotate") {
        const s = 2 * Math.PI * r.rotateSpeed / e;
        this.rotation.x -= t.dx * s, this.rotation.y -= t.dy * s;
      } else
        this.queuePan(t.dx, t.dy, e);
    }
  }
  zoom(t) {
    if (!Number.isFinite(t) || t <= 0 || t === 1) return;
    this.offset.subVectors(this.camera.position, this.target);
    const e = this.offset.length();
    if (e === 0) return;
    const s = n.clamp(e / t, this.camera.near, this.camera.far);
    this.camera.position.copy(this.target).addScaledVector(this.offset, s / e);
  }
  queuePan(t, e, s) {
    const a = this.camera.position.distanceTo(this.target), o = n.degToRad(this.camera.getEffectiveFOV() / 2), c = 2 * a * Math.tan(o) * r.panSpeed / s, p = new i(-t, e, 0).applyQuaternion(this.camera.quaternion);
    this.pan.addScaledVector(p, c);
  }
}
export {
  d,
  g
};
