import { T as ae, q as te, p as x, r as ne, M as ie, b as R, a as B, s as _, t as le, h as $, u as ce, L as se, e as ue, F as re, g as V, S as T, G as he, j as G, k as M, l as E, m as N, P as C, n as q, o as z, v as pe, A as de, f as me, R as fe, C as U, V as W, D as ge, i as be } from "./three-stage-B-6jpz4Z-g6z0G8cy.js";
import { m as we, C as oe, B as ye, k as xe } from "./index-BU_8SUjW.js";
import { g as ve, d as J } from "./orbit-rig-D0Y11xic-DOgMbT6J.js";
class je extends se {
  constructor(t) {
    super(t);
  }
  /**
   * Starts loading from the given URL and passes the loaded MTL asset
   * to the `onLoad()` callback.
   *
   * @param {string} url - The path/URL of the file to be loaded. This can also be a data URI.
   * @param {function(MaterialCreator)} onLoad - Executed when the loading process has been finished.
   * @param {onProgressCallback} onProgress - Executed while the loading is in progress.
   * @param {onErrorCallback} onError - Executed when errors occur.
   */
  load(t, e, o, s) {
    const r = this, n = this.path === "" ? ue.extractUrlBase(t) : this.path, c = new re(this.manager);
    c.setPath(this.path), c.setRequestHeader(this.requestHeader), c.setWithCredentials(this.withCredentials), c.load(t, function(a) {
      try {
        e(r.parse(a, n));
      } catch (i) {
        s ? s(i) : console.error(i), r.manager.itemError(t);
      }
    }, o, s);
  }
  /**
   * Sets the material options.
   *
   * @param {MTLLoader~MaterialOptions} value - The material options.
   * @return {MTLLoader} A reference to this loader.
   */
  setMaterialOptions(t) {
    return this.materialOptions = t, this;
  }
  /**
   * Parses the given MTL data and returns the resulting material creator.
   *
   * @param {string} text - The raw MTL data as a string.
   * @param {string} path - The URL base path.
   * @return {MaterialCreator} The material creator.
   */
  parse(t, e) {
    const o = t.split(`
`);
    let s = {};
    const r = /\s+/, n = {};
    for (let a = 0; a < o.length; a++) {
      let i = o[a];
      if (i = i.trim(), i.length === 0 || i.charAt(0) === "#")
        continue;
      const l = i.indexOf(" ");
      let h = l >= 0 ? i.substring(0, l) : i;
      h = h.toLowerCase();
      let d = l >= 0 ? i.substring(l + 1) : "";
      if (d = d.trim(), h === "newmtl")
        s = { name: d }, n[d] = s;
      else if (h === "ka" || h === "kd" || h === "ks" || h === "ke") {
        const p = d.split(r, 3);
        s[h] = [parseFloat(p[0]), parseFloat(p[1]), parseFloat(p[2])];
      } else
        s[h] = d;
    }
    const c = new Ae(this.resourcePath || e, this.materialOptions);
    return c.setCrossOrigin(this.crossOrigin), c.setManager(this.manager), c.setMaterials(n), c;
  }
}
class Ae {
  constructor(t = "", e = {}) {
    this.baseUrl = t, this.options = e, this.materialsInfo = {}, this.materials = {}, this.materialsArray = [], this.nameLookup = {}, this.crossOrigin = "anonymous", this.side = this.options.side !== void 0 ? this.options.side : me, this.wrap = this.options.wrap !== void 0 ? this.options.wrap : fe;
  }
  setCrossOrigin(t) {
    return this.crossOrigin = t, this;
  }
  setManager(t) {
    this.manager = t;
  }
  setMaterials(t) {
    this.materialsInfo = this.convert(t), this.materials = {}, this.materialsArray = [], this.nameLookup = {};
  }
  convert(t) {
    if (!this.options) return t;
    const e = {};
    for (const o in t) {
      const s = t[o], r = {};
      e[o] = r;
      for (const n in s) {
        let c = !0, a = s[n];
        const i = n.toLowerCase();
        switch (i) {
          case "kd":
          case "ka":
          case "ks":
            this.options && this.options.normalizeRGB && (a = [a[0] / 255, a[1] / 255, a[2] / 255]), this.options && this.options.ignoreZeroRGBs && a[0] === 0 && a[1] === 0 && a[2] === 0 && (c = !1);
            break;
        }
        c && (r[i] = a);
      }
    }
    return e;
  }
  preload() {
    for (const t in this.materialsInfo)
      this.create(t);
  }
  getIndex(t) {
    return this.nameLookup[t];
  }
  getAsArray() {
    let t = 0;
    for (const e in this.materialsInfo)
      this.materialsArray[t] = this.create(e), this.nameLookup[e] = t, t++;
    return this.materialsArray;
  }
  create(t) {
    return this.materials[t] === void 0 && this.createMaterial_(t), this.materials[t];
  }
  createMaterial_(t) {
    const e = this, o = this.materialsInfo[t], s = {
      name: t,
      side: this.side
    };
    function r(c, a) {
      return typeof a != "string" || a === "" ? "" : /^https?:\/\//i.test(a) ? a : c + a;
    }
    function n(c, a) {
      if (s[c]) return;
      const i = e.getTextureParams(a, s), l = e.loadTexture(r(e.baseUrl, i.url));
      l.repeat.copy(i.scale), l.offset.copy(i.offset), l.wrapS = e.wrap, l.wrapT = e.wrap, (c === "map" || c === "emissiveMap") && (l.colorSpace = T), s[c] = l;
    }
    for (const c in o) {
      const a = o[c];
      let i;
      if (a !== "")
        switch (c.toLowerCase()) {
          // Ns is material specular exponent
          case "kd":
            s.color = U.colorSpaceToWorking(new V().fromArray(a), T);
            break;
          case "ks":
            s.specular = U.colorSpaceToWorking(new V().fromArray(a), T);
            break;
          case "ke":
            s.emissive = U.colorSpaceToWorking(new V().fromArray(a), T);
            break;
          case "map_kd":
            n("map", a);
            break;
          case "map_ks":
            n("specularMap", a);
            break;
          case "map_ke":
            n("emissiveMap", a);
            break;
          case "norm":
            n("normalMap", a);
            break;
          case "map_bump":
          case "bump":
            n("bumpMap", a);
            break;
          case "disp":
            n("displacementMap", a);
            break;
          case "map_d":
            n("alphaMap", a), s.transparent = !0;
            break;
          case "ns":
            s.shininess = parseFloat(a);
            break;
          case "d":
            i = parseFloat(a), i < 1 && (s.opacity = i, s.transparent = !0);
            break;
          case "tr":
            i = parseFloat(a), this.options && this.options.invertTrProperty && (i = 1 - i), i > 0 && (s.opacity = 1 - i, s.transparent = !0);
            break;
        }
    }
    return this.materials[t] = new $(s), this.materials[t];
  }
  getTextureParams(t, e) {
    const o = {
      scale: new W(1, 1),
      offset: new W(0, 0)
    }, s = t.split(/\s+/);
    let r;
    return r = s.indexOf("-bm"), r >= 0 && (e.bumpScale = parseFloat(s[r + 1]), s.splice(r, 2)), r = s.indexOf("-mm"), r >= 0 && (e.displacementBias = parseFloat(s[r + 1]), e.displacementScale = parseFloat(s[r + 2]), s.splice(r, 3)), r = s.indexOf("-s"), r >= 0 && (o.scale.set(parseFloat(s[r + 1]), parseFloat(s[r + 2])), s.splice(r, 4)), r = s.indexOf("-o"), r >= 0 && (o.offset.set(parseFloat(s[r + 1]), parseFloat(s[r + 2])), s.splice(r, 4)), o.url = s.join(" ").trim(), o;
  }
  loadTexture(t, e, o, s, r) {
    const n = this.manager !== void 0 ? this.manager : ge;
    let c = n.getHandler(t);
    c === null && (c = new be(n)), c.setCrossOrigin && c.setCrossOrigin(this.crossOrigin);
    const a = c.load(t, o, s, r);
    return e !== void 0 && (a.mapping = e), a;
  }
}
const Ie = /^[og]\s*(.+)?/, ke = /^mtllib /, Le = /^usemtl /, Me = /^usemap /, Y = /\s+/, Z = new x(), P = new x(), K = new x(), Q = new x(), A = new x(), O = new V();
function Fe() {
  const u = {
    objects: [],
    object: {},
    vertices: [],
    normals: [],
    colors: [],
    uvs: [],
    materials: {},
    materialLibraries: [],
    startObject: function(t, e) {
      if (this.object && this.object.fromDeclaration === !1) {
        this.object.name = t, this.object.fromDeclaration = e !== !1;
        return;
      }
      const o = this.object && typeof this.object.currentMaterial == "function" ? this.object.currentMaterial() : void 0;
      if (this.object && typeof this.object._finalize == "function" && this.object._finalize(!0), this.object = {
        name: t || "",
        fromDeclaration: e !== !1,
        geometry: {
          vertices: [],
          normals: [],
          colors: [],
          uvs: [],
          hasUVIndices: !1
        },
        materials: [],
        smooth: !0,
        startMaterial: function(s, r) {
          const n = this._finalize(!1);
          n && (n.inherited || n.groupCount <= 0) && this.materials.splice(n.index, 1);
          const c = {
            index: this.materials.length,
            name: s || "",
            mtllib: Array.isArray(r) && r.length > 0 ? r[r.length - 1] : "",
            smooth: n !== void 0 ? n.smooth : this.smooth,
            groupStart: n !== void 0 ? n.groupEnd : 0,
            groupEnd: -1,
            groupCount: -1,
            inherited: !1,
            clone: function(a) {
              const i = {
                index: typeof a == "number" ? a : this.index,
                name: this.name,
                mtllib: this.mtllib,
                smooth: this.smooth,
                groupStart: 0,
                groupEnd: -1,
                groupCount: -1,
                inherited: !1
              };
              return i.clone = this.clone.bind(i), i;
            }
          };
          return this.materials.push(c), c;
        },
        currentMaterial: function() {
          if (this.materials.length > 0)
            return this.materials[this.materials.length - 1];
        },
        _finalize: function(s) {
          const r = this.currentMaterial();
          if (r && r.groupEnd === -1 && (r.groupEnd = this.geometry.vertices.length / 3, r.groupCount = r.groupEnd - r.groupStart, r.inherited = !1), s && this.materials.length > 1)
            for (let n = this.materials.length - 1; n >= 0; n--)
              this.materials[n].groupCount <= 0 && this.materials.splice(n, 1);
          return s && this.materials.length === 0 && this.materials.push({
            name: "",
            smooth: this.smooth
          }), r;
        }
      }, o && o.name && typeof o.clone == "function") {
        const s = o.clone(0);
        s.inherited = !0, this.object.materials.push(s);
      }
      this.objects.push(this.object);
    },
    finalize: function() {
      this.object && typeof this.object._finalize == "function" && this.object._finalize(!0);
    },
    parseVertexIndex: function(t, e) {
      const o = parseInt(t, 10);
      return (o >= 0 ? o - 1 : o + e / 3) * 3;
    },
    parseNormalIndex: function(t, e) {
      const o = parseInt(t, 10);
      return (o >= 0 ? o - 1 : o + e / 3) * 3;
    },
    parseUVIndex: function(t, e) {
      const o = parseInt(t, 10);
      return (o >= 0 ? o - 1 : o + e / 2) * 2;
    },
    addVertex: function(t, e, o) {
      const s = this.vertices, r = this.object.geometry.vertices;
      r.push(s[t + 0], s[t + 1], s[t + 2]), r.push(s[e + 0], s[e + 1], s[e + 2]), r.push(s[o + 0], s[o + 1], s[o + 2]);
    },
    addVertexPoint: function(t) {
      const e = this.vertices;
      this.object.geometry.vertices.push(e[t + 0], e[t + 1], e[t + 2]);
    },
    addVertexLine: function(t) {
      const e = this.vertices;
      this.object.geometry.vertices.push(e[t + 0], e[t + 1], e[t + 2]);
    },
    addNormal: function(t, e, o) {
      const s = this.normals, r = this.object.geometry.normals;
      r.push(s[t + 0], s[t + 1], s[t + 2]), r.push(s[e + 0], s[e + 1], s[e + 2]), r.push(s[o + 0], s[o + 1], s[o + 2]);
    },
    addFaceNormal: function(t, e, o) {
      const s = this.vertices, r = this.object.geometry.normals;
      Z.fromArray(s, t), P.fromArray(s, e), K.fromArray(s, o), A.subVectors(K, P), Q.subVectors(Z, P), A.cross(Q), A.normalize(), r.push(A.x, A.y, A.z), r.push(A.x, A.y, A.z), r.push(A.x, A.y, A.z);
    },
    addColor: function(t, e, o) {
      const s = this.colors, r = this.object.geometry.colors;
      s[t] !== void 0 && r.push(s[t + 0], s[t + 1], s[t + 2]), s[e] !== void 0 && r.push(s[e + 0], s[e + 1], s[e + 2]), s[o] !== void 0 && r.push(s[o + 0], s[o + 1], s[o + 2]);
    },
    addUV: function(t, e, o) {
      const s = this.uvs, r = this.object.geometry.uvs;
      r.push(s[t + 0], s[t + 1]), r.push(s[e + 0], s[e + 1]), r.push(s[o + 0], s[o + 1]);
    },
    addDefaultUV: function() {
      const t = this.object.geometry.uvs;
      t.push(0, 0), t.push(0, 0), t.push(0, 0);
    },
    addUVLine: function(t) {
      const e = this.uvs;
      this.object.geometry.uvs.push(e[t + 0], e[t + 1]);
    },
    addFace: function(t, e, o, s, r, n, c, a, i) {
      const l = this.vertices.length;
      let h = this.parseVertexIndex(t, l), d = this.parseVertexIndex(e, l), p = this.parseVertexIndex(o, l);
      if (this.addVertex(h, d, p), this.addColor(h, d, p), c !== void 0 && c !== "") {
        const m = this.normals.length;
        h = this.parseNormalIndex(c, m), d = this.parseNormalIndex(a, m), p = this.parseNormalIndex(i, m), this.addNormal(h, d, p);
      } else
        this.addFaceNormal(h, d, p);
      if (s !== void 0 && s !== "") {
        const m = this.uvs.length;
        h = this.parseUVIndex(s, m), d = this.parseUVIndex(r, m), p = this.parseUVIndex(n, m), this.addUV(h, d, p), this.object.geometry.hasUVIndices = !0;
      } else
        this.addDefaultUV();
    },
    addPointGeometry: function(t) {
      this.object.geometry.type = "Points";
      const e = this.vertices.length;
      for (let o = 0, s = t.length; o < s; o++) {
        const r = this.parseVertexIndex(t[o], e);
        this.addVertexPoint(r), this.addColor(r);
      }
    },
    addLineGeometry: function(t, e) {
      this.object.geometry.type = "Line";
      const o = this.vertices.length, s = this.uvs.length;
      for (let r = 0, n = t.length; r < n; r++)
        this.addVertexLine(this.parseVertexIndex(t[r], o));
      for (let r = 0, n = e.length; r < n; r++)
        this.addUVLine(this.parseUVIndex(e[r], s));
    }
  };
  return u.startObject("", !1), u;
}
class Te extends se {
  /**
   * Constructs a new OBJ loader.
   *
   * @param {LoadingManager} [manager] - The loading manager.
   */
  constructor(t) {
    super(t), this.materials = null;
  }
  /**
   * Starts loading from the given URL and passes the loaded OBJ asset
   * to the `onLoad()` callback.
   *
   * @param {string} url - The path/URL of the file to be loaded. This can also be a data URI.
   * @param {function(Group)} onLoad - Executed when the loading process has been finished.
   * @param {onProgressCallback} onProgress - Executed while the loading is in progress.
   * @param {onErrorCallback} onError - Executed when errors occur.
   */
  load(t, e, o, s) {
    const r = this, n = new re(this.manager);
    n.setPath(this.path), n.setRequestHeader(this.requestHeader), n.setWithCredentials(this.withCredentials), n.load(t, function(c) {
      try {
        e(r.parse(c));
      } catch (a) {
        s ? s(a) : console.error(a), r.manager.itemError(t);
      }
    }, o, s);
  }
  /**
   * Sets the material creator for this OBJ. This object is loaded via {@link MTLLoader}.
   *
   * @param {MaterialCreator} materials - An object that creates the materials for this OBJ.
   * @return {OBJLoader} A reference to this loader.
   */
  setMaterials(t) {
    return this.materials = t, this;
  }
  /**
   * Parses the given OBJ data and returns the resulting group.
   *
   * @param {string} text - The raw OBJ data as a string.
   * @return {Group} The parsed OBJ.
   */
  parse(t) {
    const e = new Fe();
    t.indexOf(`\r
`) !== -1 && (t = t.replace(/\r\n/g, `
`)), t.indexOf(`\\
`) !== -1 && (t = t.replace(/\\\n/g, ""));
    const o = t.split(`
`);
    let s = [];
    for (let n = 0, c = o.length; n < c; n++) {
      const a = o[n].trimStart();
      if (a.length === 0) continue;
      const i = a.charAt(0);
      if (i !== "#")
        if (i === "v") {
          const l = a.split(Y);
          switch (l[0]) {
            case "v":
              e.vertices.push(
                parseFloat(l[1]),
                parseFloat(l[2]),
                parseFloat(l[3])
              ), l.length >= 7 ? (O.setRGB(
                parseFloat(l[4]),
                parseFloat(l[5]),
                parseFloat(l[6]),
                T
              ), e.colors.push(O.r, O.g, O.b)) : e.colors.push(void 0, void 0, void 0);
              break;
            case "vn":
              e.normals.push(
                parseFloat(l[1]),
                parseFloat(l[2]),
                parseFloat(l[3])
              );
              break;
            case "vt":
              e.uvs.push(
                parseFloat(l[1]),
                parseFloat(l[2])
              );
              break;
          }
        } else if (i === "f") {
          const l = a.slice(1).trim().split(Y), h = [];
          for (let p = 0, m = l.length; p < m; p++) {
            const f = l[p];
            if (f.length > 0) {
              const b = f.split("/");
              h.push(b);
            }
          }
          const d = h[0];
          for (let p = 1, m = h.length - 1; p < m; p++) {
            const f = h[p], b = h[p + 1];
            e.addFace(
              d[0],
              f[0],
              b[0],
              d[1],
              f[1],
              b[1],
              d[2],
              f[2],
              b[2]
            );
          }
        } else if (i === "l") {
          const l = a.substring(1).trim().split(" ");
          let h = [];
          const d = [];
          if (a.indexOf("/") === -1)
            h = l;
          else
            for (let p = 0, m = l.length; p < m; p++) {
              const f = l[p].split("/");
              f[0] !== "" && h.push(f[0]), f[1] !== "" && d.push(f[1]);
            }
          e.addLineGeometry(h, d);
        } else if (i === "p") {
          const l = a.slice(1).trim().split(" ");
          e.addPointGeometry(l);
        } else if ((s = Ie.exec(a)) !== null) {
          const l = (" " + s[0].slice(1).trim()).slice(1);
          e.startObject(l);
        } else if (Le.test(a))
          e.object.startMaterial(a.substring(7).trim(), e.materialLibraries);
        else if (ke.test(a))
          e.materialLibraries.push(a.substring(7).trim());
        else if (Me.test(a))
          console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');
        else if (i === "s") {
          if (s = a.split(" "), s.length > 1) {
            const h = s[1].trim().toLowerCase();
            e.object.smooth = h !== "0" && h !== "off";
          } else
            e.object.smooth = !0;
          const l = e.object.currentMaterial();
          l && (l.smooth = e.object.smooth);
        } else {
          if (a === "\0") continue;
          console.warn('THREE.OBJLoader: Unexpected line: "' + a + '"');
        }
    }
    e.finalize();
    const r = new he();
    if (r.materialLibraries = [].concat(e.materialLibraries), !(e.objects.length === 1 && e.objects[0].geometry.vertices.length === 0))
      for (let n = 0, c = e.objects.length; n < c; n++) {
        const a = e.objects[n], i = a.geometry, l = a.materials, h = i.type === "Line", d = i.type === "Points";
        let p = !1;
        if (i.vertices.length === 0) continue;
        const m = new G();
        m.setAttribute("position", new M(i.vertices, 3)), i.normals.length > 0 && m.setAttribute("normal", new M(i.normals, 3)), i.colors.length > 0 && (p = !0, m.setAttribute("color", new M(i.colors, 3))), i.hasUVIndices === !0 && m.setAttribute("uv", new M(i.uvs, 2));
        const f = [];
        for (let w = 0, k = l.length; w < k; w++) {
          const y = l[w], F = y.name + "_" + y.smooth + "_" + p;
          let g = e.materials[F];
          if (this.materials !== null) {
            if (g = this.materials.create(y.name), h && g && !(g instanceof E)) {
              const v = new E();
              N.prototype.copy.call(v, g), v.color.copy(g.color), g = v;
            } else if (d && g && !(g instanceof C)) {
              const v = new C({ size: 10, sizeAttenuation: !1 });
              N.prototype.copy.call(v, g), v.color.copy(g.color), v.map = g.map, g = v;
            }
          }
          g === void 0 && (h ? g = new E() : d ? g = new C({ size: 1, sizeAttenuation: !1 }) : g = new $(), g.name = y.name, g.flatShading = !y.smooth, g.vertexColors = p, e.materials[F] = g), f.push(g);
        }
        let b;
        if (f.length > 1) {
          for (let w = 0, k = l.length; w < k; w++) {
            const y = l[w];
            m.addGroup(y.groupStart, y.groupCount, w);
          }
          h ? b = new q(m, f) : d ? b = new z(m, f) : b = new R(m, f);
        } else
          h ? b = new q(m, f[0]) : d ? b = new z(m, f[0]) : b = new R(m, f[0]);
        b.name = a.name, r.add(b);
      }
    else if (e.vertices.length > 0) {
      const n = new C({ size: 1, sizeAttenuation: !1 }), c = new G();
      c.setAttribute("position", new M(e.vertices, 3)), e.colors.length > 0 && e.colors[0] !== void 0 && (c.setAttribute("color", new M(e.colors, 3)), n.vertexColors = !0);
      const a = new z(c, n);
      r.add(a);
    }
    return r;
  }
}
const Ce = /* @__PURE__ */ new Set([
  "fbx",
  "stl",
  "ply",
  "dae",
  "usdz",
  "usd",
  "usda",
  "usdc",
  "3ds",
  "3mf",
  "blend",
  "step",
  "stp",
  "iges",
  "igs",
  "x3d",
  "wrl",
  "vrml",
  "off",
  "abc",
  "splat",
  "spz",
  "ksplat"
]);
function Oe(u, t) {
  let e;
  try {
    const r = new URL(u, t);
    if (r.protocol === "data:" || r.protocol === "blob:") return "";
    e = r.pathname;
  } catch {
    e = u.replace(/[?#].*$/s, "");
  }
  const o = e.slice(e.lastIndexOf("/") + 1), s = o.lastIndexOf(".");
  if (s < 0) return "";
  try {
    return decodeURIComponent(o.slice(s + 1)).toLowerCase();
  } catch {
    return o.slice(s + 1).toLowerCase();
  }
}
function Ve(u, t) {
  const e = Oe(u, t);
  if (e === "glb" || e === "gltf") return "gltf";
  if (e === "obj") return "obj";
  if (Ce.has(e))
    throw new Error(`Unsupported 3D model format: .${e} (supported: .glb, .gltf, .obj)`);
}
function Se(u, t) {
  if (/gltf/i.test(t)) return "gltf";
  const e = new Uint8Array(u, 0, Math.min(u.byteLength, 64));
  if (e[0] === 103 && e[1] === 108 && e[2] === 84 && e[3] === 70) return "gltf";
  let o = e[0] === 239 && e[1] === 187 && e[2] === 191 ? 3 : 0;
  for (; o < e.length && (e[o] === 32 || e[o] === 9 || e[o] === 10 || e[o] === 13); ) o++;
  return e[o] === 123 ? "gltf" : "obj";
}
const D = new x(3, 3, 3);
function Ee(u, t) {
  const e = new te().setFromObject(t), o = e.getCenter(new x());
  if (e.isEmpty()) return { position: D.clone(), target: o };
  const s = D.clone().normalize(), r = new ne().lookAt(s, new x(), u.up), n = new x().setFromMatrixColumn(r, 0), c = new x().setFromMatrixColumn(r, 1), a = Math.tan(ie.degToRad(u.getEffectiveFOV() / 2)), i = a * u.aspect, { min: l, max: h } = e, d = new x();
  let p = u.near;
  for (const m of [l.x, h.x])
    for (const f of [l.y, h.y])
      for (const b of [l.z, h.z]) {
        d.set(m, f, b).sub(o);
        const w = Math.max(
          u.near,
          Math.abs(d.dot(n)) / i,
          Math.abs(d.dot(c)) / a
        );
        p = Math.max(p, d.dot(s) + w * 1.05);
      }
  return { position: o.clone().addScaledVector(s, p), target: o };
}
async function ze(u, t) {
  const e = await fetch(u, { signal: t });
  if (!e.ok) throw new Error(`Failed to load ${u} (HTTP ${e.status})`);
  return e.text();
}
async function Ue(u, t) {
  const e = await fetch(u, { signal: t });
  if (!e.ok) throw new Error(`Failed to load ${u} (HTTP ${e.status})`);
  return { bytes: await e.arrayBuffer(), contentType: e.headers.get("Content-Type") ?? "" };
}
async function Pe(u, t) {
  const e = await oe(u, t);
  return { bytes: await e.arrayBuffer(), contentType: e.type };
}
async function X(u, t, e, o) {
  try {
    const s = await o(u), r = new URL(u, t), n = r.protocol === "data:" || r.protocol === "blob:" ? "" : new URL(".", r).href;
    return new je(new le()).parse(s, n);
  } catch (s) {
    if (e.throwIfAborted(), s instanceof ye) throw s;
    return;
  }
}
function Re(u, t) {
  const e = [], o = /* @__PURE__ */ new Set(), s = u.loadTexture.bind(u);
  return u.loadTexture = (r, n) => {
    if (t) {
      const l = new B();
      return n !== void 0 && (l.mapping = n), t.showTexture && e.push(xe(t.document, r, t.signal).then(
        (h) => {
          l.image = h, l.needsUpdate = !0;
        },
        () => {
          o.add(l);
        }
      )), l;
    }
    let c;
    const a = new Promise((l) => {
      c = l;
    });
    let i;
    try {
      i = s(r, n, () => c(!0), void 0, () => c(!1));
    } catch {
      i = new B(), c(!1);
    }
    return e.push(a.then((l) => {
      l || o.add(i);
    })), i;
  }, { pending: e, failed: o };
}
function Be(u, t) {
  return new Promise((e) => {
    const o = () => {
      t.removeEventListener("abort", o), e();
    };
    t.addEventListener("abort", o, { once: !0 }), Promise.all(u).then(o);
  });
}
function De(u) {
  const t = new te().setFromObject(u), { x: e, y: o, z: s } = t.getSize(new x()), r = Math.max(e, o, s);
  r > 0 && u.scale.multiplyScalar(3 / r), u.position.addScaledVector(t.getCenter(new x()), -u.scale.x);
}
function _e(u) {
  const t = new pe(16777215, 1);
  t.position.set(1, 1, 1), u.scene.add(new de(4210752, 2), t);
}
function ee(u, t, e, o) {
  const s = new Te(), r = t && Re(t, o);
  t && s.setMaterials(t);
  const n = /* @__PURE__ */ new Set();
  let c;
  try {
    c = s.parse(u);
  } catch (a) {
    if (t) for (const i of Object.values(t.materials)) n.add(i);
    throw _(void 0, n), a;
  }
  if (t)
    for (const a of Object.values(t.materials)) n.add(a);
  return {
    object: c,
    retained: n,
    textures: r,
    missingMaterials: !!(e && !t),
    untextured: new $({ color: 13421772 }),
    light: _e
  };
}
async function $e(u, t, e, o) {
  const { createEnvironment: s, loadGltf: r } = await import("./gltf-model-DPwHgGP_-B7Ry7vCZ.js");
  e.throwIfAborted();
  const { object: n, materials: c } = await r({ bytes: u, url: t, signal: e, readBinary: o }), a = {
    object: n,
    retained: new Set(c),
    missingMaterials: !1,
    untextured: new ce({ color: 13421772, roughness: 1, metalness: 0 }),
    light(i) {
      const l = s(i.renderer);
      i.onDispose(l.dispose), i.scene.environment = l.texture, i.scene.environmentIntensity = 0.8;
    }
  };
  return e.aborted && (_(n, a.retained), e.throwIfAborted()), a;
}
async function He(u, t, e, o = !1) {
  if (e.throwIfAborted(), !t.url) throw new Error("No model URL provided");
  const { materialUrl: s } = t, { ownerDocument: r, baseURI: n } = u.renderer.domElement, c = async (w) => o ? (await oe(w, e)).text() : ze(w, e), a = o ? Pe : Ue, i = o ? { document: r, signal: e, showTexture: t.showTexture !== !1 } : void 0;
  let l = Ve(t.url, n), h;
  if (l === "obj") {
    const [w, k] = await Promise.all([
      c(t.url),
      s ? X(s, n, e, c) : void 0
    ]);
    e.throwIfAborted(), h = ee(w, k, s, i);
  } else {
    const { bytes: w, contentType: k } = await a(t.url, e);
    if (e.throwIfAborted(), l ??= Se(w, k), l === "gltf")
      h = await $e(
        w,
        new URL(t.url, n).href,
        e,
        async (y) => (await a(y, e)).bytes
      );
    else {
      const y = s ? await X(s, n, e, c) : void 0;
      e.throwIfAborted(), h = ee(new TextDecoder().decode(w), y, s, i);
    }
  }
  const { object: d, retained: p, textures: m, missingMaterials: f, untextured: b } = h;
  try {
    De(d);
    const w = J(t.cameraPosition), k = J(t.cameraTarget), y = !w && !k && t.fitToContainer ? Ee(u.camera, d) : { position: w ?? D.clone(), target: k ?? new x() }, F = /* @__PURE__ */ new Map();
    d.traverse((j) => {
      if (!(j instanceof R)) return;
      const I = j.material;
      F.set(j, I);
      for (const L of Array.isArray(I) ? I : [I]) p.add(L);
    }), p.add(b);
    let g = !m?.pending.length, v = t.showTexture !== !1;
    const H = (j) => Object.values(j).some((I) => I instanceof B && m?.failed.has(I)) ? b : j, S = (j) => {
      v = j;
      for (const [I, L] of F)
        !j || f || !g ? I.material = b : m?.failed.size ? I.material = Array.isArray(L) ? L.map(H) : H(L) : I.material = L;
    };
    if (S(v), e.throwIfAborted(), m && !g) {
      const j = Be(m.pending, e).then(() => {
        e.aborted || (g = !0, v && S(!0));
      });
      v && await j, e.throwIfAborted();
    }
    u.camera.position.copy(y.position), u.camera.lookAt(y.target), u.camera.updateMatrixWorld(), h.light(u), u.scene.add(d);
    for (const j of p) u.retainMaterial(j);
    return {
      home: y,
      setTexture: S,
      textureLoadFailed: f || !!m?.failed.size
    };
  } catch (w) {
    throw _(d, p), w;
  }
}
class We {
  stage;
  rig;
  textureButton;
  cleanup;
  loadState = "Idle";
  async mount(t, e, o) {
    this.unmount(), o.signal.throwIfAborted();
    const s = new AbortController(), { signal: r } = s;
    let n, c, a;
    const i = () => {
      this.cleanup === i && (this.cleanup = void 0, o.signal.removeEventListener("abort", i), s.abort(o.signal.reason), a?.dispose(), c?.dispose(), this.textureButton?.remove(), this.textureButton = void 0, this.rig = void 0, this.stage = void 0, this.loadState = "Idle", n?.dispose());
    };
    this.cleanup = i, o.signal.addEventListener("abort", i, { once: !0 });
    try {
      this.loadState = "Loading", n = this.stage = new ae(t), o.requestDebugRefresh();
      const { home: l, setTexture: h } = await He(n, e, r);
      r.throwIfAborted(), c = new we(t, (b) => {
        b.kind === "start" && o.reportInteraction();
      });
      const d = new ve(n.camera, c);
      a = this.rig = d, d.setHome(l.position, l.target), n.onFrame((b) => d.update(b));
      const p = t.ownerDocument.createElement("button");
      p.type = "button";
      let m = e.showTexture !== !1;
      const f = () => {
        p.textContent = m ? "Texture: ON" : "Texture: OFF", p.setAttribute("aria-pressed", String(m));
      };
      f(), p.addEventListener("click", () => {
        m = !m, h(m), f(), o.reportInteraction();
      }, { signal: r }), this.textureButton = p, this.loadState = "Ready", o.requestDebugRefresh();
    } catch (l) {
      throw this.cleanup === i && (i(), this.loadState = "Error", o.requestDebugRefresh()), l;
    }
  }
  unmount() {
    this.cleanup?.();
  }
  resetView() {
    this.rig?.reset();
  }
  debugEntries() {
    const t = [];
    return this.stage && t.push(
      { label: "Camera Position", value: this.stage.camera.position.toArray().join(",") },
      { label: "Camera Target", value: this.rig?.target.toArray().join(",") ?? "0,0,0" },
      { label: "Field of View", value: String(this.stage.camera.fov) }
    ), [...t, { label: "Load State", value: this.loadState }];
  }
  mediaControls() {
    return this.textureButton ? [this.textureButton] : [];
  }
}
export {
  We as ModelRenderer,
  Ee as fitCameraToObject,
  He as prepareModelScene
};
