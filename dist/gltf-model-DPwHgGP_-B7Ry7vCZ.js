import { e as U, t as Ie, G as j, b, a2 as Ne, aN as Oe, L as Ce, F as Te, af as Pe, ag as He, u as X, B as ke, ah as xe, ai as Re, aa as re, an as L, V as we, g as P, Z as I, S as B, ao as Ue, v as Fe, r as V, p as C, Q as _e, ap as oe, j as ve, i as De, aq as Ge, a4 as J, ar as Ke, as as Ee, at as Be, au as je, av as Xe, _ as Z, a7 as Ae, R as ee, aw as Ve, ax as ze, a as ie, P as qe, m as $, l as Je, x as $e, d as K, ay as We, az as Ye, n as Qe, aA as Ze, aB as et, o as tt, X as st, M as nt, O as rt, aC as ot, aD as it, aE as at, aJ as ae, aI as ce, aF as ct, aG as ye, aj as lt, aH as ut, aK as le, C as ue, ak as ht, al as te, am as Me, f as dt, aL as pt, q as ft, aM as mt } from "./three-stage-B-6jpz4Z-g6z0G8cy.js";
class gt extends Pe {
  constructor() {
    super(), this.name = "RoomEnvironment", this.position.y = -3.5;
    const e = new He();
    e.deleteAttribute("uv");
    const t = new X({ side: ke }), n = new X(), s = new xe(16777215, 900, 28, 2);
    s.position.set(0.418, 16.199, 0.3), this.add(s);
    const r = new b(e, t);
    r.position.set(-0.757, 13.219, 0.717), r.scale.set(31.713, 28.305, 28.591), this.add(r);
    const o = new Re(e, n, 6), i = new re();
    i.position.set(-10.906, 2.009, 1.846), i.rotation.set(0, -0.195, 0), i.scale.set(2.328, 7.905, 4.651), i.updateMatrix(), o.setMatrixAt(0, i.matrix), i.position.set(-5.607, -0.754, -0.758), i.rotation.set(0, 0.994, 0), i.scale.set(1.97, 1.534, 3.955), i.updateMatrix(), o.setMatrixAt(1, i.matrix), i.position.set(6.167, 0.857, 7.803), i.rotation.set(0, 0.561, 0), i.scale.set(3.927, 6.285, 3.687), i.updateMatrix(), o.setMatrixAt(2, i.matrix), i.position.set(-2.017, 0.018, 6.124), i.rotation.set(0, 0.333, 0), i.scale.set(2.002, 4.566, 2.064), i.updateMatrix(), o.setMatrixAt(3, i.matrix), i.position.set(2.291, -0.756, -2.621), i.rotation.set(0, -0.286, 0), i.scale.set(1.546, 1.552, 1.496), i.updateMatrix(), o.setMatrixAt(4, i.matrix), i.position.set(-2.193, -0.369, -5.547), i.rotation.set(0, 0.516, 0), i.scale.set(3.875, 3.487, 2.986), i.updateMatrix(), o.setMatrixAt(5, i.matrix), this.add(o);
    const a = new b(e, k(50));
    a.position.set(-16.116, 14.37, 8.208), a.scale.set(0.1, 2.428, 2.739), this.add(a);
    const c = new b(e, k(50));
    c.position.set(-16.109, 18.021, -8.207), c.scale.set(0.1, 2.425, 2.751), this.add(c);
    const u = new b(e, k(17));
    u.position.set(14.904, 12.198, -1.832), u.scale.set(0.15, 4.265, 6.331), this.add(u);
    const l = new b(e, k(43));
    l.position.set(-0.462, 8.89, 14.52), l.scale.set(4.38, 5.441, 0.088), this.add(l);
    const p = new b(e, k(20));
    p.position.set(3.235, 11.486, -12.541), p.scale.set(2.5, 2, 0.1), this.add(p);
    const d = new b(e, k(100));
    d.position.set(0, 20, 0), d.scale.set(1, 0.1, 1), this.add(d);
  }
  /**
   * Frees internal resources. This method should be called
   * when the environment is no longer required.
   */
  dispose() {
    const e = /* @__PURE__ */ new Set();
    this.traverse((t) => {
      t.isMesh && (e.add(t.geometry), e.add(t.material));
    });
    for (const t of e)
      t.dispose();
  }
}
function k(h) {
  return new lt({
    color: 0,
    emissive: 16777215,
    emissiveIntensity: h
  });
}
function he(h, e) {
  if (e === ht)
    return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."), h;
  if (e === te || e === Me) {
    let t = h.getIndex();
    if (t === null) {
      const r = [], o = h.getAttribute("position");
      if (o !== void 0) {
        for (let i = 0; i < o.count; i++)
          r.push(i);
        h.setIndex(r), t = h.getIndex();
      } else
        return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."), h;
    }
    const n = t.count - 2, s = [];
    if (e === te)
      for (let r = 1; r <= n; r++)
        s.push(t.getX(0)), s.push(t.getX(r)), s.push(t.getX(r + 1));
    else
      for (let r = 0; r < n; r++)
        r % 2 === 0 ? (s.push(t.getX(r)), s.push(t.getX(r + 1)), s.push(t.getX(r + 2))) : (s.push(t.getX(r + 2)), s.push(t.getX(r + 1)), s.push(t.getX(r)));
    return s.length / 3 !== n && console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."), h.setIndex(s), h.clearGroups(), h;
  } else
    return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", e), h;
}
function Tt(h) {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = h.clone();
  return Se(h, n, function(s, r) {
    e.set(r, s), t.set(s, r);
  }), n.traverse(function(s) {
    if (!s.isSkinnedMesh) return;
    const r = s, o = e.get(s), i = o.skeleton.bones;
    r.skeleton = o.skeleton.clone(), r.bindMatrix.copy(o.bindMatrix), r.skeleton.bones = i.map(function(a) {
      return t.get(a);
    }), r.bind(r.skeleton, r.bindMatrix);
  }), n;
}
function Se(h, e, t) {
  t(h, e);
  for (let n = 0; n < h.children.length; n++)
    Se(h.children[n], e.children[n], t);
}
class xt extends Ce {
  /**
   * Constructs a new glTF loader.
   *
   * @param {LoadingManager} [manager] - The loading manager.
   */
  constructor(e) {
    super(e), this.dracoLoader = null, this.ktx2Loader = null, this.meshoptDecoder = null, this.pluginCallbacks = [], this.register(function(t) {
      return new Et(t);
    }), this.register(function(t) {
      return new At(t);
    }), this.register(function(t) {
      return new Ct(t);
    }), this.register(function(t) {
      return new Pt(t);
    }), this.register(function(t) {
      return new Ht(t);
    }), this.register(function(t) {
      return new Mt(t);
    }), this.register(function(t) {
      return new St(t);
    }), this.register(function(t) {
      return new Lt(t);
    }), this.register(function(t) {
      return new bt(t);
    }), this.register(function(t) {
      return new vt(t);
    }), this.register(function(t) {
      return new It(t);
    }), this.register(function(t) {
      return new yt(t);
    }), this.register(function(t) {
      return new Ot(t);
    }), this.register(function(t) {
      return new Nt(t);
    }), this.register(function(t) {
      return new wt(t);
    }), this.register(function(t) {
      return new de(t, g.EXT_MESHOPT_COMPRESSION);
    }), this.register(function(t) {
      return new de(t, g.KHR_MESHOPT_COMPRESSION);
    }), this.register(function(t) {
      return new kt(t);
    });
  }
  /**
   * Starts loading from the given URL and passes the loaded glTF asset
   * to the `onLoad()` callback.
   *
   * @param {string} url - The path/URL of the file to be loaded. This can also be a data URI.
   * @param {function(GLTFLoader~LoadObject)} onLoad - Executed when the loading process has been finished.
   * @param {onProgressCallback} onProgress - Executed while the loading is in progress.
   * @param {onErrorCallback} onError - Executed when errors occur.
   */
  load(e, t, n, s) {
    const r = this;
    let o;
    if (this.resourcePath !== "")
      o = this.resourcePath;
    else if (this.path !== "") {
      const c = U.extractUrlBase(e);
      o = U.resolveURL(c, this.path);
    } else
      o = U.extractUrlBase(e);
    this.manager.itemStart(e);
    const i = function(c) {
      s ? s(c) : console.error(c), r.manager.itemError(e), r.manager.itemEnd(e);
    }, a = new Te(this.manager);
    a.setPath(this.path), a.setResponseType("arraybuffer"), a.setRequestHeader(this.requestHeader), a.setWithCredentials(this.withCredentials), a.load(e, function(c) {
      try {
        r.parse(c, o, function(u) {
          t(u), r.manager.itemEnd(e);
        }, i);
      } catch (u) {
        i(u);
      }
    }, n, i);
  }
  /**
   * Sets the given Draco loader to this loader. Required for decoding assets
   * compressed with the `KHR_draco_mesh_compression` extension.
   *
   * @param {DRACOLoader} dracoLoader - The Draco loader to set.
   * @return {GLTFLoader} A reference to this loader.
   */
  setDRACOLoader(e) {
    return this.dracoLoader = e, this;
  }
  /**
   * Sets the given KTX2 loader to this loader. Required for loading KTX2
   * compressed textures.
   *
   * @param {KTX2Loader} ktx2Loader - The KTX2 loader to set.
   * @return {GLTFLoader} A reference to this loader.
   */
  setKTX2Loader(e) {
    return this.ktx2Loader = e, this;
  }
  /**
   * Sets the given meshopt decoder. Required for decoding assets
   * compressed with the `EXT_meshopt_compression` extension.
   *
   * @param {Object} meshoptDecoder - The meshopt decoder to set.
   * @return {GLTFLoader} A reference to this loader.
   */
  setMeshoptDecoder(e) {
    return this.meshoptDecoder = e, this;
  }
  /**
   * Registers a plugin callback. This API is internally used to implement the various
   * glTF extensions but can also used by third-party code to add additional logic
   * to the loader.
   *
   * @param {function(parser:GLTFParser)} callback - The callback function to register.
   * @return {GLTFLoader} A reference to this loader.
   */
  register(e) {
    return this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this;
  }
  /**
   * Unregisters a plugin callback.
   *
   * @param {Function} callback - The callback function to unregister.
   * @return {GLTFLoader} A reference to this loader.
   */
  unregister(e) {
    return this.pluginCallbacks.indexOf(e) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1), this;
  }
  /**
   * Parses the given glTF data and returns the resulting group.
   *
   * @param {string|ArrayBuffer} data - The raw glTF data.
   * @param {string} path - The URL base path.
   * @param {function(GLTFLoader~LoadObject)} onLoad - Executed when the loading process has been finished.
   * @param {onErrorCallback} onError - Executed when errors occur.
   */
  parse(e, t, n, s) {
    let r;
    const o = {}, i = {}, a = new TextDecoder();
    if (typeof e == "string")
      r = JSON.parse(e);
    else if (e instanceof ArrayBuffer)
      if (a.decode(new Uint8Array(e, 0, 4)) === Le) {
        try {
          o[g.KHR_BINARY_GLTF] = new Ut(e);
        } catch (u) {
          s && s(u);
          return;
        }
        r = JSON.parse(o[g.KHR_BINARY_GLTF].content);
      } else
        r = JSON.parse(a.decode(e));
    else
      r = e;
    if (r.asset === void 0 || r.asset.version[0] < 2) {
      s && s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
      return;
    }
    const c = new Wt(r, {
      path: t || this.resourcePath || "",
      crossOrigin: this.crossOrigin,
      requestHeader: this.requestHeader,
      manager: this.manager,
      ktx2Loader: this.ktx2Loader,
      meshoptDecoder: this.meshoptDecoder
    });
    c.fileLoader.setRequestHeader(this.requestHeader);
    for (let u = 0; u < this.pluginCallbacks.length; u++) {
      const l = this.pluginCallbacks[u](c);
      l.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"), i[l.name] = l, o[l.name] = !0;
    }
    if (r.extensionsUsed)
      for (let u = 0; u < r.extensionsUsed.length; ++u) {
        const l = r.extensionsUsed[u], p = r.extensionsRequired || [];
        switch (l) {
          case g.KHR_MATERIALS_UNLIT:
            o[l] = new _t();
            break;
          case g.KHR_DRACO_MESH_COMPRESSION:
            o[l] = new Ft(r, this.dracoLoader);
            break;
          case g.KHR_TEXTURE_TRANSFORM:
            o[l] = new Dt();
            break;
          case g.KHR_MESH_QUANTIZATION:
            o[l] = new Gt();
            break;
          default:
            p.indexOf(l) >= 0 && i[l] === void 0 && console.warn('THREE.GLTFLoader: Unknown extension "' + l + '".');
        }
      }
    c.setExtensions(o), c.setPlugins(i), c.parse(n, s);
  }
  /**
   * Async version of {@link GLTFLoader#parse}.
   *
   * @async
   * @param {string|ArrayBuffer} data - The raw glTF data.
   * @param {string} path - The URL base path.
   * @return {Promise<GLTFLoader~LoadObject>} A Promise that resolves with the loaded glTF when the parsing has been finished.
   */
  parseAsync(e, t) {
    const n = this;
    return new Promise(function(s, r) {
      n.parse(e, t, s, r);
    });
  }
}
function Rt() {
  let h = {};
  return {
    get: function(e) {
      return h[e];
    },
    add: function(e, t) {
      h[e] = t;
    },
    remove: function(e) {
      delete h[e];
    },
    removeAll: function() {
      h = {};
    }
  };
}
function A(h, e, t) {
  const n = h.json.materials[e];
  return n.extensions && n.extensions[t] ? n.extensions[t] : null;
}
const g = {
  KHR_BINARY_GLTF: "KHR_binary_glTF",
  KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
  KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
  KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
  KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
  KHR_MATERIALS_IOR: "KHR_materials_ior",
  KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
  KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
  KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
  KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
  KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
  KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
  KHR_MATERIALS_VOLUME: "KHR_materials_volume",
  KHR_TEXTURE_BASISU: "KHR_texture_basisu",
  KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
  KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
  KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
  EXT_MATERIALS_BUMP: "EXT_materials_bump",
  EXT_TEXTURE_WEBP: "EXT_texture_webp",
  EXT_TEXTURE_AVIF: "EXT_texture_avif",
  EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
  KHR_MESHOPT_COMPRESSION: "KHR_meshopt_compression",
  EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
};
class wt {
  constructor(e) {
    this.parser = e, this.name = g.KHR_LIGHTS_PUNCTUAL, this.cache = { refs: {}, uses: {} };
  }
  _markDefs() {
    const e = this.parser, t = this.parser.json.nodes || [];
    for (let n = 0, s = t.length; n < s; n++) {
      const r = t[n];
      r.extensions && r.extensions[this.name] && r.extensions[this.name].light !== void 0 && e._addNodeRef(this.cache, r.extensions[this.name].light);
    }
  }
  _loadLight(e) {
    const t = this.parser, n = "light:" + e;
    let s = t.cache.get(n);
    if (s) return s;
    const r = t.json, o = ((r.extensions && r.extensions[this.name] || {}).lights || [])[e];
    let i;
    const a = new P(16777215);
    o.color !== void 0 && a.setRGB(o.color[0], o.color[1], o.color[2], I);
    const c = o.range !== void 0 ? o.range : 0;
    switch (o.type) {
      case "directional":
        i = new Fe(a), i.target.position.set(0, 0, -1), i.add(i.target);
        break;
      case "point":
        i = new xe(a), i.distance = c;
        break;
      case "spot":
        i = new Ue(a), i.distance = c, o.spot = o.spot || {}, o.spot.innerConeAngle = o.spot.innerConeAngle !== void 0 ? o.spot.innerConeAngle : 0, o.spot.outerConeAngle = o.spot.outerConeAngle !== void 0 ? o.spot.outerConeAngle : Math.PI / 4, i.angle = o.spot.outerConeAngle, i.penumbra = 1 - o.spot.innerConeAngle / o.spot.outerConeAngle, i.target.position.set(0, 0, -1), i.add(i.target);
        break;
      default:
        throw new Error("THREE.GLTFLoader: Unexpected light type: " + o.type);
    }
    return i.position.set(0, 0, 0), S(i, o), o.intensity !== void 0 && (i.intensity = o.intensity), i.name = t.createUniqueName(o.name || "light_" + e), s = Promise.resolve(i), t.cache.add(n, s), s;
  }
  getDependency(e, t) {
    if (e === "light")
      return this._loadLight(t);
  }
  createNodeAttachment(e) {
    const t = this, n = this.parser, s = n.json.nodes[e], r = (s.extensions && s.extensions[this.name] || {}).light;
    return r === void 0 ? null : this._loadLight(r).then(function(o) {
      return n._getNodeRef(t.cache, r, o);
    });
  }
}
class _t {
  constructor() {
    this.name = g.KHR_MATERIALS_UNLIT;
  }
  getMaterialType() {
    return K;
  }
  extendParams(e, t, n) {
    const s = [];
    e.color = new P(1, 1, 1), e.opacity = 1;
    const r = t.pbrMetallicRoughness;
    if (r) {
      if (Array.isArray(r.baseColorFactor)) {
        const o = r.baseColorFactor;
        e.color.setRGB(o[0], o[1], o[2], I), e.opacity = o[3];
      }
      r.baseColorTexture !== void 0 && s.push(n.assignTexture(e, "map", r.baseColorTexture, B));
    }
    return Promise.all(s);
  }
}
class vt {
  constructor(e) {
    this.parser = e, this.name = g.KHR_MATERIALS_EMISSIVE_STRENGTH;
  }
  extendMaterialParams(e, t) {
    const n = A(this.parser, e, this.name);
    return n === null || n.emissiveStrength !== void 0 && (t.emissiveIntensity = n.emissiveStrength), Promise.resolve();
  }
}
class Et {
  constructor(e) {
    this.parser = e, this.name = g.KHR_MATERIALS_CLEARCOAT;
  }
  getMaterialType(e) {
    return A(this.parser, e, this.name) !== null ? L : null;
  }
  extendMaterialParams(e, t) {
    const n = A(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    if (n.clearcoatFactor !== void 0 && (t.clearcoat = n.clearcoatFactor), n.clearcoatTexture !== void 0 && s.push(this.parser.assignTexture(t, "clearcoatMap", n.clearcoatTexture)), n.clearcoatRoughnessFactor !== void 0 && (t.clearcoatRoughness = n.clearcoatRoughnessFactor), n.clearcoatRoughnessTexture !== void 0 && s.push(this.parser.assignTexture(t, "clearcoatRoughnessMap", n.clearcoatRoughnessTexture)), n.clearcoatNormalTexture !== void 0 && (s.push(this.parser.assignTexture(t, "clearcoatNormalMap", n.clearcoatNormalTexture)), n.clearcoatNormalTexture.scale !== void 0)) {
      const r = n.clearcoatNormalTexture.scale;
      t.clearcoatNormalScale = new we(r, r);
    }
    return Promise.all(s);
  }
}
class At {
  constructor(e) {
    this.parser = e, this.name = g.KHR_MATERIALS_DISPERSION;
  }
  getMaterialType(e) {
    return A(this.parser, e, this.name) !== null ? L : null;
  }
  extendMaterialParams(e, t) {
    const n = A(this.parser, e, this.name);
    return n === null || (t.dispersion = n.dispersion !== void 0 ? n.dispersion : 0), Promise.resolve();
  }
}
class yt {
  constructor(e) {
    this.parser = e, this.name = g.KHR_MATERIALS_IRIDESCENCE;
  }
  getMaterialType(e) {
    return A(this.parser, e, this.name) !== null ? L : null;
  }
  extendMaterialParams(e, t) {
    const n = A(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    return n.iridescenceFactor !== void 0 && (t.iridescence = n.iridescenceFactor), n.iridescenceTexture !== void 0 && s.push(this.parser.assignTexture(t, "iridescenceMap", n.iridescenceTexture)), n.iridescenceIor !== void 0 && (t.iridescenceIOR = n.iridescenceIor), t.iridescenceThicknessRange === void 0 && (t.iridescenceThicknessRange = [100, 400]), n.iridescenceThicknessMinimum !== void 0 && (t.iridescenceThicknessRange[0] = n.iridescenceThicknessMinimum), n.iridescenceThicknessMaximum !== void 0 && (t.iridescenceThicknessRange[1] = n.iridescenceThicknessMaximum), n.iridescenceThicknessTexture !== void 0 && s.push(this.parser.assignTexture(t, "iridescenceThicknessMap", n.iridescenceThicknessTexture)), Promise.all(s);
  }
}
class Mt {
  constructor(e) {
    this.parser = e, this.name = g.KHR_MATERIALS_SHEEN;
  }
  getMaterialType(e) {
    return A(this.parser, e, this.name) !== null ? L : null;
  }
  extendMaterialParams(e, t) {
    const n = A(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    if (t.sheenColor = new P(0, 0, 0), t.sheenRoughness = 0, t.sheen = 1, n.sheenColorFactor !== void 0) {
      const r = n.sheenColorFactor;
      t.sheenColor.setRGB(r[0], r[1], r[2], I);
    }
    return n.sheenRoughnessFactor !== void 0 && (t.sheenRoughness = n.sheenRoughnessFactor), n.sheenColorTexture !== void 0 && s.push(this.parser.assignTexture(t, "sheenColorMap", n.sheenColorTexture, B)), n.sheenRoughnessTexture !== void 0 && s.push(this.parser.assignTexture(t, "sheenRoughnessMap", n.sheenRoughnessTexture)), Promise.all(s);
  }
}
class St {
  constructor(e) {
    this.parser = e, this.name = g.KHR_MATERIALS_TRANSMISSION;
  }
  getMaterialType(e) {
    return A(this.parser, e, this.name) !== null ? L : null;
  }
  extendMaterialParams(e, t) {
    const n = A(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    return n.transmissionFactor !== void 0 && (t.transmission = n.transmissionFactor), n.transmissionTexture !== void 0 && s.push(this.parser.assignTexture(t, "transmissionMap", n.transmissionTexture)), Promise.all(s);
  }
}
class Lt {
  constructor(e) {
    this.parser = e, this.name = g.KHR_MATERIALS_VOLUME;
  }
  getMaterialType(e) {
    return A(this.parser, e, this.name) !== null ? L : null;
  }
  extendMaterialParams(e, t) {
    const n = A(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    t.thickness = n.thicknessFactor !== void 0 ? n.thicknessFactor : 0, n.thicknessTexture !== void 0 && s.push(this.parser.assignTexture(t, "thicknessMap", n.thicknessTexture)), t.attenuationDistance = n.attenuationDistance || 1 / 0;
    const r = n.attenuationColor || [1, 1, 1];
    return t.attenuationColor = new P().setRGB(r[0], r[1], r[2], I), Promise.all(s);
  }
}
class bt {
  constructor(e) {
    this.parser = e, this.name = g.KHR_MATERIALS_IOR;
  }
  getMaterialType(e) {
    return A(this.parser, e, this.name) !== null ? L : null;
  }
  extendMaterialParams(e, t) {
    const n = A(this.parser, e, this.name);
    return n === null || (t.ior = n.ior !== void 0 ? n.ior : 1.5, t.ior === 0 && (t.ior = 1e3)), Promise.resolve();
  }
}
class It {
  constructor(e) {
    this.parser = e, this.name = g.KHR_MATERIALS_SPECULAR;
  }
  getMaterialType(e) {
    return A(this.parser, e, this.name) !== null ? L : null;
  }
  extendMaterialParams(e, t) {
    const n = A(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    t.specularIntensity = n.specularFactor !== void 0 ? n.specularFactor : 1, n.specularTexture !== void 0 && s.push(this.parser.assignTexture(t, "specularIntensityMap", n.specularTexture));
    const r = n.specularColorFactor || [1, 1, 1];
    return t.specularColor = new P().setRGB(r[0], r[1], r[2], I), n.specularColorTexture !== void 0 && s.push(this.parser.assignTexture(t, "specularColorMap", n.specularColorTexture, B)), Promise.all(s);
  }
}
class Nt {
  constructor(e) {
    this.parser = e, this.name = g.EXT_MATERIALS_BUMP;
  }
  getMaterialType(e) {
    return A(this.parser, e, this.name) !== null ? L : null;
  }
  extendMaterialParams(e, t) {
    const n = A(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    return t.bumpScale = n.bumpFactor !== void 0 ? n.bumpFactor : 1, n.bumpTexture !== void 0 && s.push(this.parser.assignTexture(t, "bumpMap", n.bumpTexture)), Promise.all(s);
  }
}
class Ot {
  constructor(e) {
    this.parser = e, this.name = g.KHR_MATERIALS_ANISOTROPY;
  }
  getMaterialType(e) {
    return A(this.parser, e, this.name) !== null ? L : null;
  }
  extendMaterialParams(e, t) {
    const n = A(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    return n.anisotropyStrength !== void 0 && (t.anisotropy = n.anisotropyStrength), n.anisotropyRotation !== void 0 && (t.anisotropyRotation = n.anisotropyRotation), n.anisotropyTexture !== void 0 && s.push(this.parser.assignTexture(t, "anisotropyMap", n.anisotropyTexture)), Promise.all(s);
  }
}
class Ct {
  constructor(e) {
    this.parser = e, this.name = g.KHR_TEXTURE_BASISU;
  }
  loadTexture(e) {
    const t = this.parser, n = t.json, s = n.textures[e];
    if (!s.extensions || !s.extensions[this.name])
      return null;
    const r = s.extensions[this.name], o = t.options.ktx2Loader;
    if (!o) {
      if (n.extensionsRequired && n.extensionsRequired.indexOf(this.name) >= 0)
        throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
      return null;
    }
    return t.loadTextureImage(e, r.source, o);
  }
}
class Pt {
  constructor(e) {
    this.parser = e, this.name = g.EXT_TEXTURE_WEBP;
  }
  loadTexture(e) {
    const t = this.name, n = this.parser, s = n.json, r = s.textures[e];
    if (!r.extensions || !r.extensions[t])
      return null;
    const o = r.extensions[t], i = s.images[o.source];
    let a = n.textureLoader;
    if (i.uri) {
      const c = n.options.manager.getHandler(i.uri);
      c !== null && (a = c);
    }
    return n.loadTextureImage(e, o.source, a);
  }
}
class Ht {
  constructor(e) {
    this.parser = e, this.name = g.EXT_TEXTURE_AVIF;
  }
  loadTexture(e) {
    const t = this.name, n = this.parser, s = n.json, r = s.textures[e];
    if (!r.extensions || !r.extensions[t])
      return null;
    const o = r.extensions[t], i = s.images[o.source];
    let a = n.textureLoader;
    if (i.uri) {
      const c = n.options.manager.getHandler(i.uri);
      c !== null && (a = c);
    }
    return n.loadTextureImage(e, o.source, a);
  }
}
class de {
  constructor(e, t) {
    this.name = t, this.parser = e;
  }
  loadBufferView(e) {
    const t = this.parser.json, n = t.bufferViews[e];
    if (n.extensions && n.extensions[this.name]) {
      const s = n.extensions[this.name], r = this.parser.getDependency("buffer", s.buffer), o = this.parser.options.meshoptDecoder;
      if (!o || !o.supported) {
        if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0)
          throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
        return null;
      }
      return r.then(function(i) {
        const a = s.byteOffset || 0, c = s.byteLength || 0, u = s.count, l = s.byteStride, p = new Uint8Array(i, a, c);
        return o.decodeGltfBufferAsync ? o.decodeGltfBufferAsync(u, l, p, s.mode, s.filter).then(function(d) {
          return d.buffer;
        }) : o.ready.then(function() {
          const d = new ArrayBuffer(u * l);
          return o.decodeGltfBuffer(new Uint8Array(d), u, l, p, s.mode, s.filter), d;
        });
      });
    } else
      return null;
  }
}
class kt {
  constructor(e) {
    this.name = g.EXT_MESH_GPU_INSTANCING, this.parser = e;
  }
  createNodeMesh(e) {
    const t = this.parser.json, n = t.nodes[e];
    if (!n.extensions || !n.extensions[this.name] || n.mesh === void 0)
      return null;
    const s = t.meshes[n.mesh];
    for (const a of s.primitives)
      if (a.mode !== M.TRIANGLES && a.mode !== M.TRIANGLE_STRIP && a.mode !== M.TRIANGLE_FAN && a.mode !== void 0)
        return null;
    const r = n.extensions[this.name].attributes, o = [], i = {};
    for (const a in r)
      o.push(this.parser.getDependency("accessor", r[a]).then((c) => (i[a] = c, i[a])));
    return o.length < 1 ? null : (o.push(this.parser.createNodeMesh(e)), Promise.all(o).then((a) => {
      const c = a.pop(), u = c.isGroup ? c.children : [c], l = a[0].count, p = [];
      for (const d of u) {
        const f = new V(), T = new C(), m = new _e(), R = new C(1, 1, 1), _ = new Re(d.geometry, d.material, l);
        for (let w = 0; w < l; w++)
          i.TRANSLATION && T.fromBufferAttribute(i.TRANSLATION, w), i.ROTATION && m.fromBufferAttribute(i.ROTATION, w), i.SCALE && R.fromBufferAttribute(i.SCALE, w), _.setMatrixAt(w, f.compose(T, m, R));
        let x = null;
        for (const w in i)
          if (w === "_COLOR_0") {
            const y = i[w];
            _.instanceColor = new oe(y.array, y.itemSize, y.normalized);
          } else if (w !== "TRANSLATION" && w !== "ROTATION" && w !== "SCALE") {
            if (x === null) {
              const v = _.geometry;
              x = new ve(), x.name = v.name;
              for (const E in v.attributes) x.setAttribute(E, v.attributes[E]);
              for (const E in v.morphAttributes) x.morphAttributes[E] = v.morphAttributes[E];
              v.index !== null && x.setIndex(v.index), x.morphTargetsRelative = v.morphTargetsRelative;
              for (const E of v.groups) x.addGroup(E.start, E.count, E.materialIndex);
              v.boundingBox !== null && (x.boundingBox = v.boundingBox.clone()), v.boundingSphere !== null && (x.boundingSphere = v.boundingSphere.clone()), x.drawRange.start = v.drawRange.start, x.drawRange.count = v.drawRange.count, x.userData = Object.assign({}, v.userData), _.geometry = x;
            }
            const y = i[w];
            x.setAttribute(w, new oe(y.array, y.itemSize, y.normalized));
          }
        re.prototype.copy.call(_, d), this.parser.assignFinalMaterial(_), p.push(_);
      }
      return c.isGroup ? (c.clear(), c.add(...p), c) : p[0];
    }));
  }
}
const Le = "glTF", G = 12, pe = { JSON: 1313821514, BIN: 5130562 };
class Ut {
  constructor(e) {
    this.name = g.KHR_BINARY_GLTF, this.content = null, this.body = null;
    const t = new DataView(e, 0, G), n = new TextDecoder();
    if (this.header = {
      magic: n.decode(new Uint8Array(e.slice(0, 4))),
      version: t.getUint32(4, !0),
      length: t.getUint32(8, !0)
    }, this.header.magic !== Le)
      throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
    if (this.header.version < 2)
      throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
    const s = this.header.length - G, r = new DataView(e, G);
    let o = 0;
    for (; o < s; ) {
      const i = r.getUint32(o, !0);
      o += 4;
      const a = r.getUint32(o, !0);
      if (o += 4, a === pe.JSON) {
        const c = new Uint8Array(e, G + o, i);
        this.content = n.decode(c);
      } else if (a === pe.BIN) {
        const c = G + o;
        this.body = e.slice(c, c + i);
      }
      o += i;
    }
    if (this.content === null)
      throw new Error("THREE.GLTFLoader: JSON content not found.");
  }
}
class Ft {
  constructor(e, t) {
    if (!t)
      throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
    this.name = g.KHR_DRACO_MESH_COMPRESSION, this.json = e, this.dracoLoader = t, this.dracoLoader.preload();
  }
  decodePrimitive(e, t) {
    const n = this.json, s = this.dracoLoader, r = e.extensions[this.name].bufferView, o = e.extensions[this.name].attributes, i = {}, a = {}, c = {};
    for (const u in o) {
      const l = se[u] || u.toLowerCase();
      i[l] = o[u];
    }
    for (const u in e.attributes) {
      const l = se[u] || u.toLowerCase();
      if (o[u] !== void 0) {
        const p = n.accessors[e.attributes[u]], d = F[p.componentType];
        c[l] = d.name, a[l] = p.normalized === !0;
      }
    }
    return t.getDependency("bufferView", r).then(function(u) {
      return new Promise(function(l, p) {
        s.decodeDracoFile(u, function(d) {
          for (const f in d.attributes) {
            const T = d.attributes[f], m = a[f];
            m !== void 0 && (T.normalized = m);
          }
          l(d);
        }, i, c, I, p);
      });
    });
  }
}
class Dt {
  constructor() {
    this.name = g.KHR_TEXTURE_TRANSFORM;
  }
  extendTexture(e, t) {
    if ((t.texCoord === void 0 || t.texCoord === e.channel) && t.offset === void 0 && t.rotation === void 0 && t.scale === void 0)
      return e;
    if (e = e.clone(), t.texCoord !== void 0 && (e.channel = t.texCoord), t.offset !== void 0 && e.offset.fromArray(t.offset), t.rotation !== void 0 && (e.rotation = t.rotation), t.scale !== void 0 && e.repeat.fromArray(t.scale), t.rotation !== void 0) {
      const n = Math.cos(e.rotation), s = Math.sin(e.rotation);
      e.matrix.set(
        e.repeat.x * n,
        e.repeat.y * s,
        e.offset.x,
        -e.repeat.x * s,
        e.repeat.y * n,
        e.offset.y,
        0,
        0,
        1
      ), e.matrixAutoUpdate = !1;
    }
    return e.needsUpdate = !0, e;
  }
}
class Gt {
  constructor() {
    this.name = g.KHR_MESH_QUANTIZATION;
  }
}
class be extends pt {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
  copySampleValue_(e) {
    const t = this.resultBuffer, n = this.sampleValues, s = this.valueSize, r = e * s * 3 + s;
    for (let o = 0; o !== s; o++)
      t[o] = n[r + o];
    return t;
  }
  interpolate_(e, t, n, s) {
    const r = this.resultBuffer, o = this.sampleValues, i = this.valueSize, a = i * 2, c = i * 3, u = s - t, l = (n - t) / u, p = l * l, d = p * l, f = e * c, T = f - c, m = -2 * d + 3 * p, R = d - p, _ = 1 - m, x = R - p + l;
    for (let w = 0; w !== i; w++) {
      const y = o[T + w + i], v = o[T + w + a] * u, E = o[f + w + i], D = o[f + w] * u;
      r[w] = _ * y + x * v + m * E + R * D;
    }
    return r;
  }
}
const Kt = new _e();
class Bt extends be {
  interpolate_(e, t, n, s) {
    const r = super.interpolate_(e, t, n, s);
    return Kt.fromArray(r).normalize().toArray(r), r;
  }
}
const M = {
  POINTS: 0,
  LINES: 1,
  LINE_LOOP: 2,
  LINE_STRIP: 3,
  TRIANGLES: 4,
  TRIANGLE_STRIP: 5,
  TRIANGLE_FAN: 6
}, F = {
  5120: Int8Array,
  5121: Uint8Array,
  5122: Int16Array,
  5123: Uint16Array,
  5125: Uint32Array,
  5126: Float32Array
}, fe = {
  9728: Ae,
  9729: Z,
  9984: Xe,
  9985: je,
  9986: Be,
  9987: Ee
}, me = {
  33071: ze,
  33648: Ve,
  10497: ee
}, W = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
  MAT2: 4,
  MAT3: 9,
  MAT4: 16
}, se = {
  POSITION: "position",
  NORMAL: "normal",
  TANGENT: "tangent",
  TEXCOORD_0: "uv",
  TEXCOORD_1: "uv1",
  TEXCOORD_2: "uv2",
  TEXCOORD_3: "uv3",
  COLOR_0: "color",
  WEIGHTS_0: "skinWeight",
  JOINTS_0: "skinIndex"
}, N = {
  scale: "scale",
  translation: "position",
  rotation: "quaternion",
  weights: "morphTargetInfluences"
}, jt = {
  CUBICSPLINE: void 0,
  // We use a custom interpolant (GLTFCubicSplineInterpolation) for CUBICSPLINE tracks. Each
  // keyframe track will be initialized with a default interpolation type, then modified.
  LINEAR: ye,
  STEP: ct
}, Y = {
  OPAQUE: "OPAQUE",
  MASK: "MASK",
  BLEND: "BLEND"
};
function Xt(h) {
  return h.DefaultMaterial === void 0 && (h.DefaultMaterial = new X({
    color: 16777215,
    emissive: 0,
    metalness: 1,
    roughness: 1,
    transparent: !1,
    depthTest: !0,
    side: dt
  })), h.DefaultMaterial;
}
function O(h, e, t) {
  for (const n in t.extensions)
    h[n] === void 0 && (e.userData.gltfExtensions = e.userData.gltfExtensions || {}, e.userData.gltfExtensions[n] = t.extensions[n]);
}
function S(h, e) {
  e.extras !== void 0 && (typeof e.extras == "object" ? Object.assign(h.userData, e.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + e.extras));
}
function Vt(h, e, t) {
  let n = !1, s = !1, r = !1;
  for (let c = 0, u = e.length; c < u; c++) {
    const l = e[c];
    if (l.POSITION !== void 0 && (n = !0), l.NORMAL !== void 0 && (s = !0), l.COLOR_0 !== void 0 && (r = !0), n && s && r) break;
  }
  if (!n && !s && !r) return Promise.resolve(h);
  const o = [], i = [], a = [];
  for (let c = 0, u = e.length; c < u; c++) {
    const l = e[c];
    if (n) {
      const p = l.POSITION !== void 0 ? t.getDependency("accessor", l.POSITION) : h.attributes.position;
      o.push(p);
    }
    if (s) {
      const p = l.NORMAL !== void 0 ? t.getDependency("accessor", l.NORMAL) : h.attributes.normal;
      i.push(p);
    }
    if (r) {
      const p = l.COLOR_0 !== void 0 ? t.getDependency("accessor", l.COLOR_0) : h.attributes.color;
      a.push(p);
    }
  }
  return Promise.all([
    Promise.all(o),
    Promise.all(i),
    Promise.all(a)
  ]).then(function(c) {
    const u = c[0], l = c[1], p = c[2];
    return n && (h.morphAttributes.position = u), s && (h.morphAttributes.normal = l), r && (h.morphAttributes.color = p), h.morphTargetsRelative = !0, h;
  });
}
function zt(h, e) {
  if (h.updateMorphTargets(), e.weights !== void 0)
    for (let t = 0, n = e.weights.length; t < n; t++)
      h.morphTargetInfluences[t] = e.weights[t];
  if (e.extras && Array.isArray(e.extras.targetNames)) {
    const t = e.extras.targetNames;
    if (h.morphTargetInfluences.length === t.length) {
      h.morphTargetDictionary = {};
      for (let n = 0, s = t.length; n < s; n++)
        h.morphTargetDictionary[t[n]] = n;
    } else
      console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
  }
}
function qt(h) {
  let e;
  const t = h.extensions && h.extensions[g.KHR_DRACO_MESH_COMPRESSION];
  if (t ? e = "draco:" + t.bufferView + ":" + t.indices + ":" + Q(t.attributes) : e = h.indices + ":" + Q(h.attributes) + ":" + h.mode, h.targets !== void 0)
    for (let n = 0, s = h.targets.length; n < s; n++)
      e += ":" + Q(h.targets[n]);
  return e;
}
function Q(h) {
  let e = "";
  const t = Object.keys(h).sort();
  for (let n = 0, s = t.length; n < s; n++)
    e += t[n] + ":" + h[t[n]] + ";";
  return e;
}
function ne(h) {
  switch (h) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
  }
}
function Jt(h) {
  return h.search(/\.jpe?g($|\?)/i) > 0 || h.search(/^data\:image\/jpeg/) === 0 ? "image/jpeg" : h.search(/\.webp($|\?)/i) > 0 || h.search(/^data\:image\/webp/) === 0 ? "image/webp" : h.search(/\.ktx2($|\?)/i) > 0 || h.search(/^data\:image\/ktx2/) === 0 ? "image/ktx2" : "image/png";
}
const $t = new V();
class Wt {
  constructor(e = {}, t = {}) {
    this.json = e, this.extensions = {}, this.plugins = {}, this.options = t, this.cache = new Rt(), this.associations = /* @__PURE__ */ new Map(), this.primitiveCache = {}, this.nodeCache = {}, this.meshCache = { refs: {}, uses: {} }, this.cameraCache = { refs: {}, uses: {} }, this.lightCache = { refs: {}, uses: {} }, this.sourceCache = {}, this.textureCache = {}, this.nodeNamesUsed = {};
    let n = !1, s = -1, r = !1, o = -1;
    if (typeof navigator < "u" && typeof navigator.userAgent < "u") {
      const i = navigator.userAgent;
      n = /^((?!chrome|android).)*safari/i.test(i) === !0;
      const a = i.match(/Version\/(\d+)/);
      s = n && a ? parseInt(a[1], 10) : -1, r = i.indexOf("Firefox") > -1, o = r ? i.match(/Firefox\/([0-9]+)\./)[1] : -1;
    }
    typeof createImageBitmap > "u" || n && s < 17 || r && o < 98 ? this.textureLoader = new De(this.options.manager) : this.textureLoader = new Ge(this.options.manager), this.textureLoader.setCrossOrigin(this.options.crossOrigin), this.textureLoader.setRequestHeader(this.options.requestHeader), this.fileLoader = new Te(this.options.manager), this.fileLoader.setResponseType("arraybuffer"), this.options.crossOrigin === "use-credentials" && this.fileLoader.setWithCredentials(!0);
  }
  setExtensions(e) {
    this.extensions = e;
  }
  setPlugins(e) {
    this.plugins = e;
  }
  parse(e, t) {
    const n = this, s = this.json, r = this.extensions;
    this.cache.removeAll(), this.nodeCache = {}, this._invokeAll(function(o) {
      return o._markDefs && o._markDefs();
    }), Promise.all(this._invokeAll(function(o) {
      return o.beforeRoot && o.beforeRoot();
    })).then(function() {
      return Promise.all([
        n.getDependencies("scene"),
        n.getDependencies("animation"),
        n.getDependencies("camera")
      ]);
    }).then(function(o) {
      const i = {
        scene: o[0][s.scene || 0],
        scenes: o[0],
        animations: o[1],
        cameras: o[2],
        asset: s.asset,
        parser: n,
        userData: {}
      };
      return O(r, i, s), S(i, s), Promise.all(n._invokeAll(function(a) {
        return a.afterRoot && a.afterRoot(i);
      })).then(function() {
        for (const a of i.scenes)
          a.updateMatrixWorld();
        e(i);
      });
    }).catch(t);
  }
  /**
   * Marks the special nodes/meshes in json for efficient parse.
   *
   * @private
   */
  _markDefs() {
    const e = this.json.nodes || [], t = this.json.skins || [], n = this.json.meshes || [];
    for (let s = 0, r = t.length; s < r; s++) {
      const o = t[s].joints;
      for (let i = 0, a = o.length; i < a; i++)
        e[o[i]].isBone = !0;
    }
    for (let s = 0, r = e.length; s < r; s++) {
      const o = e[s];
      o.mesh !== void 0 && (this._addNodeRef(this.meshCache, o.mesh), o.skin !== void 0 && (n[o.mesh].isSkinnedMesh = !0)), o.camera !== void 0 && this._addNodeRef(this.cameraCache, o.camera);
    }
  }
  /**
   * Counts references to shared node / Object3D resources. These resources
   * can be reused, or "instantiated", at multiple nodes in the scene
   * hierarchy. Mesh, Camera, and Light instances are instantiated and must
   * be marked. Non-scenegraph resources (like Materials, Geometries, and
   * Textures) can be reused directly and are not marked here.
   *
   * Example: CesiumMilkTruck sample model reuses "Wheel" meshes.
   *
   * @private
   * @param {Object} cache
   * @param {Object3D} index
   */
  _addNodeRef(e, t) {
    t !== void 0 && (e.refs[t] === void 0 && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
  }
  /**
   * Returns a reference to a shared resource, cloning it if necessary.
   *
   * @private
   * @param {Object} cache
   * @param {number} index
   * @param {Object} object
   * @return {Object}
   */
  _getNodeRef(e, t, n) {
    if (e.refs[t] <= 1) return n;
    const s = n.clone(), r = (o, i) => {
      const a = this.associations.get(o);
      a != null && this.associations.set(i, a);
      for (const [c, u] of o.children.entries())
        r(u, i.children[c]);
    };
    return r(n, s), s.name += "_instance_" + e.uses[t]++, s;
  }
  _invokeOne(e) {
    const t = Object.values(this.plugins);
    t.push(this);
    for (let n = 0; n < t.length; n++) {
      const s = e(t[n]);
      if (s) return s;
    }
    return null;
  }
  _invokeAll(e) {
    const t = Object.values(this.plugins);
    t.unshift(this);
    const n = [];
    for (let s = 0; s < t.length; s++) {
      const r = e(t[s]);
      r && n.push(r);
    }
    return n;
  }
  /**
   * Requests the specified dependency asynchronously, with caching.
   *
   * @private
   * @param {string} type
   * @param {number} index
   * @return {Promise<Object3D|Material|Texture|AnimationClip|ArrayBuffer|Object>}
   */
  getDependency(e, t) {
    const n = e + ":" + t;
    let s = this.cache.get(n);
    if (!s) {
      switch (e) {
        case "scene":
          s = this.loadScene(t);
          break;
        case "node":
          s = this._invokeOne(function(r) {
            return r.loadNode && r.loadNode(t);
          });
          break;
        case "mesh":
          s = this._invokeOne(function(r) {
            return r.loadMesh && r.loadMesh(t);
          });
          break;
        case "accessor":
          s = this.loadAccessor(t);
          break;
        case "bufferView":
          s = this._invokeOne(function(r) {
            return r.loadBufferView && r.loadBufferView(t);
          });
          break;
        case "buffer":
          s = this.loadBuffer(t);
          break;
        case "material":
          s = this._invokeOne(function(r) {
            return r.loadMaterial && r.loadMaterial(t);
          });
          break;
        case "texture":
          s = this._invokeOne(function(r) {
            return r.loadTexture && r.loadTexture(t);
          });
          break;
        case "skin":
          s = this.loadSkin(t);
          break;
        case "animation":
          s = this._invokeOne(function(r) {
            return r.loadAnimation && r.loadAnimation(t);
          });
          break;
        case "camera":
          s = this.loadCamera(t);
          break;
        default:
          if (s = this._invokeOne(function(r) {
            return r != this && r.getDependency && r.getDependency(e, t);
          }), !s)
            throw new Error("Unknown type: " + e);
          break;
      }
      this.cache.add(n, s);
    }
    return s;
  }
  /**
   * Requests all dependencies of the specified type asynchronously, with caching.
   *
   * @private
   * @param {string} type
   * @return {Promise<Array<Object>>}
   */
  getDependencies(e) {
    let t = this.cache.get(e);
    if (!t) {
      const n = this, s = this.json[e + (e === "mesh" ? "es" : "s")] || [];
      t = Promise.all(s.map(function(r, o) {
        return n.getDependency(e, o);
      })), this.cache.add(e, t);
    }
    return t;
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   *
   * @private
   * @param {number} bufferIndex
   * @return {Promise<ArrayBuffer>}
   */
  loadBuffer(e) {
    const t = this.json.buffers[e], n = this.fileLoader;
    if (t.type && t.type !== "arraybuffer")
      throw new Error("THREE.GLTFLoader: " + t.type + " buffer type is not supported.");
    if (t.uri === void 0 && e === 0)
      return Promise.resolve(this.extensions[g.KHR_BINARY_GLTF].body);
    const s = this.options;
    return new Promise(function(r, o) {
      n.load(U.resolveURL(t.uri, s.path), r, void 0, function() {
        o(new Error('THREE.GLTFLoader: Failed to load buffer "' + t.uri + '".'));
      });
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   *
   * @private
   * @param {number} bufferViewIndex
   * @return {Promise<ArrayBuffer>}
   */
  loadBufferView(e) {
    const t = this.json.bufferViews[e];
    return this.getDependency("buffer", t.buffer).then(function(n) {
      const s = t.byteLength || 0, r = t.byteOffset || 0;
      return n.slice(r, r + s);
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#accessors
   *
   * @private
   * @param {number} accessorIndex
   * @return {Promise<BufferAttribute|InterleavedBufferAttribute>}
   */
  loadAccessor(e) {
    const t = this, n = this.json, s = this.json.accessors[e];
    if (s.bufferView === void 0 && s.sparse === void 0) {
      const o = W[s.type], i = F[s.componentType], a = s.normalized === !0, c = new i(s.count * o);
      return Promise.resolve(new J(c, o, a));
    }
    const r = [];
    return s.bufferView !== void 0 ? r.push(this.getDependency("bufferView", s.bufferView)) : r.push(null), s.sparse !== void 0 && (r.push(this.getDependency("bufferView", s.sparse.indices.bufferView)), r.push(this.getDependency("bufferView", s.sparse.values.bufferView))), Promise.all(r).then(function(o) {
      const i = o[0], a = W[s.type], c = F[s.componentType], u = c.BYTES_PER_ELEMENT, l = u * a, p = s.byteOffset || 0, d = s.bufferView !== void 0 ? n.bufferViews[s.bufferView].byteStride : void 0, f = s.normalized === !0;
      let T, m;
      if (d && d !== l) {
        const R = Math.floor(p / d), _ = "InterleavedBuffer:" + s.bufferView + ":" + s.componentType + ":" + R + ":" + s.count;
        let x = t.cache.get(_);
        x || (T = new c(i, R * d, s.count * d / u), x = new Ke(T, d / u), t.cache.add(_, x)), m = new ut(x, a, p % d / u, f);
      } else
        i === null ? T = new c(s.count * a) : T = new c(i, p, s.count * a), m = new J(T, a, f);
      if (s.sparse !== void 0) {
        const R = W.SCALAR, _ = F[s.sparse.indices.componentType], x = s.sparse.indices.byteOffset || 0, w = s.sparse.values.byteOffset || 0, y = new _(o[1], x, s.sparse.count * R), v = new c(o[2], w, s.sparse.count * a);
        i !== null && (m = new J(m.array.slice(), m.itemSize, m.normalized)), m.normalized = !1;
        for (let E = 0, D = y.length; E < D; E++) {
          const H = y[E];
          if (m.setX(H, v[E * a]), a >= 2 && m.setY(H, v[E * a + 1]), a >= 3 && m.setZ(H, v[E * a + 2]), a >= 4 && m.setW(H, v[E * a + 3]), a >= 5) throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
        }
        m.normalized = f;
      }
      return m;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#textures
   *
   * @private
   * @param {number} textureIndex
   * @return {Promise<?Texture>}
   */
  loadTexture(e) {
    const t = this.json, n = this.options, s = t.textures[e].source, r = t.images[s];
    let o = this.textureLoader;
    if (r.uri) {
      const i = n.manager.getHandler(r.uri);
      i !== null && (o = i);
    }
    return this.loadTextureImage(e, s, o);
  }
  loadTextureImage(e, t, n) {
    const s = this, r = this.json, o = r.textures[e], i = r.images[t], a = (i.uri || i.bufferView) + ":" + o.sampler;
    if (this.textureCache[a])
      return this.textureCache[a];
    const c = this.loadImageSource(t, n).then(function(u) {
      u.flipY = !1, u.name = o.name || i.name || "", u.name === "" && typeof i.uri == "string" && i.uri.startsWith("data:image/") === !1 && (u.name = i.uri);
      const l = (r.samplers || {})[o.sampler] || {};
      return u.magFilter = fe[l.magFilter] || Z, u.minFilter = fe[l.minFilter] || Ee, u.wrapS = me[l.wrapS] || ee, u.wrapT = me[l.wrapT] || ee, u.generateMipmaps = !u.isCompressedTexture && u.minFilter !== Ae && u.minFilter !== Z, s.associations.set(u, { textures: e }), u;
    }).catch(function() {
      return null;
    });
    return this.textureCache[a] = c, c;
  }
  loadImageSource(e, t) {
    const n = this, s = this.json, r = this.options;
    if (this.sourceCache[e] !== void 0)
      return this.sourceCache[e].then((l) => l.clone());
    const o = s.images[e], i = self.URL || self.webkitURL;
    let a = o.uri || "", c = !1;
    if (o.bufferView !== void 0)
      a = n.getDependency("bufferView", o.bufferView).then(function(l) {
        c = !0;
        const p = new Blob([l], { type: o.mimeType });
        return a = i.createObjectURL(p), a;
      });
    else if (o.uri === void 0)
      throw new Error("THREE.GLTFLoader: Image " + e + " is missing URI and bufferView");
    const u = Promise.resolve(a).then(function(l) {
      return new Promise(function(p, d) {
        let f = p;
        t.isImageBitmapLoader === !0 && (f = function(T) {
          const m = new ie(T);
          m.needsUpdate = !0, p(m);
        }), t.load(U.resolveURL(l, r.path), f, void 0, d);
      });
    }).then(function(l) {
      return c === !0 && i.revokeObjectURL(a), S(l, o), l.userData.mimeType = o.mimeType || Jt(o.uri), l;
    }).catch(function(l) {
      throw console.error("THREE.GLTFLoader: Couldn't load texture", a), l;
    });
    return this.sourceCache[e] = u, u;
  }
  /**
   * Asynchronously assigns a texture to the given material parameters.
   *
   * @private
   * @param {Object} materialParams
   * @param {string} mapName
   * @param {Object} mapDef
   * @param {string} [colorSpace]
   * @return {Promise<Texture>}
   */
  assignTexture(e, t, n, s) {
    const r = this;
    return this.getDependency("texture", n.index).then(function(o) {
      if (!o) return null;
      if (n.texCoord !== void 0 && n.texCoord > 0 && (o = o.clone(), o.channel = n.texCoord), r.extensions[g.KHR_TEXTURE_TRANSFORM]) {
        const i = n.extensions !== void 0 ? n.extensions[g.KHR_TEXTURE_TRANSFORM] : void 0;
        if (i) {
          const a = r.associations.get(o);
          o = r.extensions[g.KHR_TEXTURE_TRANSFORM].extendTexture(o, i), r.associations.set(o, a);
        }
      }
      return s !== void 0 && (o.colorSpace = s), e[t] = o, o;
    });
  }
  /**
   * Assigns final material to a Mesh, Line, or Points instance. The instance
   * already has a material (generated from the glTF material options alone)
   * but reuse of the same glTF material may require multiple threejs materials
   * to accommodate different primitive types, defines, etc. New materials will
   * be created if necessary, and reused from a cache.
   *
   * @private
   * @param {Object3D} mesh Mesh, Line, or Points instance.
   */
  assignFinalMaterial(e) {
    const t = e.geometry;
    let n = e.material;
    const s = t.attributes.tangent === void 0, r = t.attributes.color !== void 0, o = t.attributes.normal === void 0;
    if (e.isPoints) {
      const i = "PointsMaterial:" + n.uuid;
      let a = this.cache.get(i);
      a || (a = new qe(), $.prototype.copy.call(a, n), a.color.copy(n.color), a.map = n.map, a.sizeAttenuation = !1, this.cache.add(i, a)), n = a;
    } else if (e.isLine) {
      const i = "LineBasicMaterial:" + n.uuid;
      let a = this.cache.get(i);
      a || (a = new Je(), $.prototype.copy.call(a, n), a.color.copy(n.color), a.map = n.map, this.cache.add(i, a)), n = a;
    }
    if (s || r || o) {
      let i = "ClonedMaterial:" + n.uuid + ":";
      s && (i += "derivative-tangents:"), r && (i += "vertex-colors:"), o && (i += "flat-shading:");
      let a = this.cache.get(i);
      a || (a = n.clone(), r && (a.vertexColors = !0), o && (a.flatShading = !0), s && (a.normalScale && (a.normalScale.y *= -1), a.clearcoatNormalScale && (a.clearcoatNormalScale.y *= -1)), this.cache.add(i, a), this.associations.set(a, this.associations.get(n))), n = a;
    }
    e.material = n;
  }
  getMaterialType() {
    return X;
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#materials
   *
   * @private
   * @param {number} materialIndex
   * @return {Promise<Material>}
   */
  loadMaterial(e) {
    const t = this, n = this.json, s = this.extensions, r = n.materials[e];
    let o;
    const i = {}, a = r.extensions || {}, c = [];
    if (a[g.KHR_MATERIALS_UNLIT]) {
      const l = s[g.KHR_MATERIALS_UNLIT];
      o = l.getMaterialType(), c.push(l.extendParams(i, r, t));
    } else {
      const l = r.pbrMetallicRoughness || {};
      if (i.color = new P(1, 1, 1), i.opacity = 1, Array.isArray(l.baseColorFactor)) {
        const p = l.baseColorFactor;
        i.color.setRGB(p[0], p[1], p[2], I), i.opacity = p[3];
      }
      l.baseColorTexture !== void 0 && c.push(t.assignTexture(i, "map", l.baseColorTexture, B)), i.metalness = l.metallicFactor !== void 0 ? l.metallicFactor : 1, i.roughness = l.roughnessFactor !== void 0 ? l.roughnessFactor : 1, l.metallicRoughnessTexture !== void 0 && (c.push(t.assignTexture(i, "metalnessMap", l.metallicRoughnessTexture)), c.push(t.assignTexture(i, "roughnessMap", l.metallicRoughnessTexture))), o = this._invokeOne(function(p) {
        return p.getMaterialType && p.getMaterialType(e);
      }), c.push(Promise.all(this._invokeAll(function(p) {
        return p.extendMaterialParams && p.extendMaterialParams(e, i);
      })));
    }
    r.doubleSided === !0 && (i.side = $e);
    const u = r.alphaMode || Y.OPAQUE;
    if (u === Y.BLEND ? (i.transparent = !0, i.depthWrite = !1) : (i.transparent = !1, u === Y.MASK && (i.alphaTest = r.alphaCutoff !== void 0 ? r.alphaCutoff : 0.5)), r.normalTexture !== void 0 && o !== K && (c.push(t.assignTexture(i, "normalMap", r.normalTexture)), i.normalScale = new we(1, 1), r.normalTexture.scale !== void 0)) {
      const l = r.normalTexture.scale;
      i.normalScale.set(l, l);
    }
    if (r.occlusionTexture !== void 0 && o !== K && (c.push(t.assignTexture(i, "aoMap", r.occlusionTexture)), r.occlusionTexture.strength !== void 0 && (i.aoMapIntensity = r.occlusionTexture.strength)), r.emissiveFactor !== void 0 && o !== K) {
      const l = r.emissiveFactor;
      i.emissive = new P().setRGB(l[0], l[1], l[2], I);
    }
    return r.emissiveTexture !== void 0 && o !== K && c.push(t.assignTexture(i, "emissiveMap", r.emissiveTexture, B)), Promise.all(c).then(function() {
      const l = new o(i);
      return r.name && (l.name = r.name), S(l, r), t.associations.set(l, { materials: e }), r.extensions && O(s, l, r), l;
    });
  }
  /**
   * When Object3D instances are targeted by animation, they need unique names.
   *
   * @private
   * @param {string} originalName
   * @return {string}
   */
  createUniqueName(e) {
    const t = We.sanitizeNodeName(e || "");
    return t in this.nodeNamesUsed ? t + "_" + ++this.nodeNamesUsed[t] : (this.nodeNamesUsed[t] = 0, t);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#geometry
   *
   * Creates BufferGeometries from primitives.
   *
   * @private
   * @param {Array<GLTF.Primitive>} primitives
   * @return {Promise<Array<BufferGeometry>>}
   */
  loadGeometries(e) {
    const t = this, n = this.extensions, s = this.primitiveCache;
    function r(i) {
      return n[g.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(i, t).then(function(a) {
        return ge(a, i, t);
      });
    }
    const o = [];
    for (let i = 0, a = e.length; i < a; i++) {
      const c = e[i], u = qt(c), l = s[u];
      if (l)
        o.push(l.promise);
      else {
        let p;
        c.extensions && c.extensions[g.KHR_DRACO_MESH_COMPRESSION] ? p = r(c) : p = ge(new ve(), c, t), c.mode === M.TRIANGLE_STRIP ? p = p.then((d) => he(d, Me)) : c.mode === M.TRIANGLE_FAN && (p = p.then((d) => he(d, te))), s[u] = { primitive: c, promise: p }, o.push(p);
      }
    }
    return Promise.all(o);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#meshes
   *
   * @private
   * @param {number} meshIndex
   * @return {Promise<Group|Mesh|SkinnedMesh|Line|Points>}
   */
  loadMesh(e) {
    const t = this, n = this.json, s = this.extensions, r = n.meshes[e], o = r.primitives, i = [];
    for (let a = 0, c = o.length; a < c; a++) {
      const u = o[a].material === void 0 ? Xt(this.cache) : this.getDependency("material", o[a].material);
      i.push(u);
    }
    return i.push(t.loadGeometries(o)), Promise.all(i).then(async function(a) {
      const c = a.slice(0, a.length - 1), u = a[a.length - 1], l = [];
      for (let d = 0, f = u.length; d < f; d++) {
        const T = u[d], m = o[d];
        let R;
        const _ = c[d];
        if (m.mode === M.TRIANGLES || m.mode === M.TRIANGLE_STRIP || m.mode === M.TRIANGLE_FAN || m.mode === void 0) {
          const x = r.isSkinnedMesh === !0, w = T.hasAttribute("skinIndex") && T.hasAttribute("skinWeight");
          x && w === !1 && console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."), R = x && w ? new Ye(T, _) : new b(T, _), R.isSkinnedMesh === !0 && R.normalizeSkinWeights();
        } else if (m.mode === M.LINES)
          R = new Qe(T, _);
        else if (m.mode === M.LINE_STRIP)
          R = new Ze(T, _);
        else if (m.mode === M.LINE_LOOP)
          R = new et(T, _);
        else if (m.mode === M.POINTS)
          R = new tt(T, _);
        else
          throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + m.mode);
        Object.keys(R.geometry.morphAttributes).length > 0 && zt(R, r), R.name = t.createUniqueName(r.name || "mesh_" + e), S(R, r), m.extensions && O(s, R, m), t.assignFinalMaterial(R), l.push(R);
      }
      for (let d = 0, f = l.length; d < f; d++)
        t.associations.set(l[d], {
          meshes: e,
          primitives: d
        });
      if (l.length === 1)
        return r.extensions && O(s, l[0], r), l[0];
      const p = new j();
      r.extensions && O(s, p, r), t.associations.set(p, { meshes: e });
      for (let d = 0, f = l.length; d < f; d++)
        p.add(l[d]);
      return p;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#cameras
   *
   * @private
   * @param {number} cameraIndex
   * @return {Promise<Camera>|undefined}
   */
  loadCamera(e) {
    let t;
    const n = this.json.cameras[e], s = n[n.type];
    if (!s) {
      console.warn("THREE.GLTFLoader: Missing camera parameters.");
      return;
    }
    return n.type === "perspective" ? t = new st(nt.radToDeg(s.yfov), s.aspectRatio || 1, s.znear || 1, s.zfar || 2e6) : n.type === "orthographic" && (t = new rt(-s.xmag, s.xmag, s.ymag, -s.ymag, s.znear, s.zfar)), n.name && (t.name = this.createUniqueName(n.name)), S(t, n), Promise.resolve(t);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#skins
   *
   * @private
   * @param {number} skinIndex
   * @return {Promise<Skeleton>}
   */
  loadSkin(e) {
    const t = this.json.skins[e], n = [];
    for (let s = 0, r = t.joints.length; s < r; s++)
      n.push(this._loadNodeShallow(t.joints[s]));
    return t.inverseBindMatrices !== void 0 ? n.push(this.getDependency("accessor", t.inverseBindMatrices)) : n.push(null), Promise.all(n).then(function(s) {
      const r = s.pop(), o = s, i = [], a = [];
      for (let c = 0, u = o.length; c < u; c++) {
        const l = o[c];
        if (l) {
          i.push(l);
          const p = new V();
          r !== null && p.fromArray(r.array, c * 16), a.push(p);
        } else
          console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', t.joints[c]);
      }
      return new ot(i, a);
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#animations
   *
   * @private
   * @param {number} animationIndex
   * @return {Promise<AnimationClip>}
   */
  loadAnimation(e) {
    const t = this.json, n = this, s = t.animations[e], r = s.name ? s.name : "animation_" + e, o = [], i = [], a = [], c = [], u = [];
    for (let l = 0, p = s.channels.length; l < p; l++) {
      const d = s.channels[l], f = s.samplers[d.sampler], T = d.target, m = T.node, R = s.parameters !== void 0 ? s.parameters[f.input] : f.input, _ = s.parameters !== void 0 ? s.parameters[f.output] : f.output;
      T.node !== void 0 && (o.push(this.getDependency("node", m)), i.push(this.getDependency("accessor", R)), a.push(this.getDependency("accessor", _)), c.push(f), u.push(T));
    }
    return Promise.all([
      Promise.all(o),
      Promise.all(i),
      Promise.all(a),
      Promise.all(c),
      Promise.all(u)
    ]).then(function(l) {
      const p = l[0], d = l[1], f = l[2], T = l[3], m = l[4], R = [];
      for (let x = 0, w = p.length; x < w; x++) {
        const y = p[x], v = d[x], E = f[x], D = T[x], H = m[x];
        if (y === void 0) continue;
        y.updateMatrix && y.updateMatrix();
        const z = n._createAnimationTracks(y, v, E, D, H);
        if (z)
          for (let q = 0; q < z.length; q++)
            R.push(z[q]);
      }
      const _ = new it(r, void 0, R);
      return S(_, s), _;
    });
  }
  createNodeMesh(e) {
    const t = this.json, n = this, s = t.nodes[e];
    return s.mesh === void 0 ? null : n.getDependency("mesh", s.mesh).then(function(r) {
      const o = n._getNodeRef(n.meshCache, s.mesh, r);
      return s.weights !== void 0 && o.traverse(function(i) {
        if (i.isMesh)
          for (let a = 0, c = s.weights.length; a < c; a++)
            i.morphTargetInfluences[a] = s.weights[a];
      }), o;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#nodes-and-hierarchy
   *
   * @private
   * @param {number} nodeIndex
   * @return {Promise<Object3D>}
   */
  loadNode(e) {
    const t = this.json, n = this, s = t.nodes[e], r = n._loadNodeShallow(e), o = [], i = s.children || [];
    for (let c = 0, u = i.length; c < u; c++)
      o.push(n.getDependency("node", i[c]));
    const a = s.skin === void 0 ? Promise.resolve(null) : n.getDependency("skin", s.skin);
    return Promise.all([
      r,
      Promise.all(o),
      a
    ]).then(function(c) {
      const u = c[0], l = c[1], p = c[2];
      p !== null && u.traverse(function(d) {
        d.isSkinnedMesh && d.bind(p, $t);
      });
      for (let d = 0, f = l.length; d < f; d++)
        u.add(l[d]);
      if (u.userData.pivot !== void 0 && l.length > 0) {
        const d = u.userData.pivot, f = l[0];
        u.pivot = new C().fromArray(d), u.position.x -= d[0], u.position.y -= d[1], u.position.z -= d[2], f.position.set(0, 0, 0), delete u.userData.pivot;
      }
      return u;
    });
  }
  // ._loadNodeShallow() parses a single node.
  // skin and child nodes are created and added in .loadNode() (no '_' prefix).
  _loadNodeShallow(e) {
    const t = this.json, n = this.extensions, s = this;
    if (this.nodeCache[e] !== void 0)
      return this.nodeCache[e];
    const r = t.nodes[e], o = r.name ? s.createUniqueName(r.name) : "", i = [], a = s._invokeOne(function(c) {
      return c.createNodeMesh && c.createNodeMesh(e);
    });
    return a && i.push(a), r.camera !== void 0 && i.push(s.getDependency("camera", r.camera).then(function(c) {
      return s._getNodeRef(s.cameraCache, r.camera, c);
    })), s._invokeAll(function(c) {
      return c.createNodeAttachment && c.createNodeAttachment(e);
    }).forEach(function(c) {
      i.push(c);
    }), this.nodeCache[e] = Promise.all(i).then(function(c) {
      let u;
      if (r.isBone === !0 ? u = new at() : c.length > 1 ? u = new j() : c.length === 1 ? u = c[0] : u = new re(), u !== c[0])
        for (let l = 0, p = c.length; l < p; l++)
          u.add(c[l]);
      if (r.name && (u.userData.name = r.name, u.name = o), S(u, r), r.extensions && O(n, u, r), r.matrix !== void 0) {
        const l = new V();
        l.fromArray(r.matrix), u.applyMatrix4(l);
      } else
        r.translation !== void 0 && u.position.fromArray(r.translation), r.rotation !== void 0 && u.quaternion.fromArray(r.rotation), r.scale !== void 0 && u.scale.fromArray(r.scale);
      if (!s.associations.has(u))
        s.associations.set(u, {});
      else if (r.mesh !== void 0 && s.meshCache.refs[r.mesh] > 1) {
        const l = s.associations.get(u);
        s.associations.set(u, { ...l });
      }
      return s.associations.get(u).nodes = e, u;
    }), this.nodeCache[e];
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#scenes
   *
   * @private
   * @param {number} sceneIndex
   * @return {Promise<Group>}
   */
  loadScene(e) {
    const t = this.extensions, n = this.json.scenes[e], s = this, r = new j();
    n.name && (r.name = s.createUniqueName(n.name)), S(r, n), n.extensions && O(t, r, n);
    const o = n.nodes || [], i = [];
    for (let a = 0, c = o.length; a < c; a++)
      i.push(s.getDependency("node", o[a]));
    return Promise.all(i).then(function(a) {
      for (let u = 0, l = a.length; u < l; u++) {
        const p = a[u];
        p.parent !== null ? r.add(Tt(p)) : r.add(p);
      }
      const c = (u) => {
        const l = /* @__PURE__ */ new Map();
        for (const [p, d] of s.associations)
          (p instanceof $ || p instanceof ie) && l.set(p, d);
        return u.traverse((p) => {
          const d = s.associations.get(p);
          d != null && l.set(p, d);
        }), l;
      };
      return s.associations = c(r), r;
    });
  }
  _createAnimationTracks(e, t, n, s, r) {
    const o = [], i = e.name ? e.name : e.uuid, a = [];
    function c(d) {
      d.morphTargetInfluences && a.push(d.name ? d.name : d.uuid);
    }
    N[r.path] === N.weights ? (c(e), e.isGroup && e.children.forEach(c)) : a.push(i);
    let u;
    switch (N[r.path]) {
      case N.weights:
        u = ae;
        break;
      case N.rotation:
        u = le;
        break;
      case N.translation:
      case N.scale:
        u = ce;
        break;
      default:
        n.itemSize === 1 ? u = ae : u = ce;
        break;
    }
    const l = s.interpolation !== void 0 ? jt[s.interpolation] : ye, p = this._getArrayFromAccessor(n);
    for (let d = 0, f = a.length; d < f; d++) {
      const T = new u(
        a[d] + "." + N[r.path],
        t.array,
        p,
        l
      );
      s.interpolation === "CUBICSPLINE" && this._createCubicSplineTrackInterpolant(T), o.push(T);
    }
    return o;
  }
  _getArrayFromAccessor(e) {
    let t = e.array;
    if (e.normalized) {
      const n = ne(t.constructor), s = new Float32Array(t.length);
      for (let r = 0, o = t.length; r < o; r++)
        s[r] = t[r] * n;
      t = s;
    }
    return t;
  }
  _createCubicSplineTrackInterpolant(e) {
    e.createInterpolant = function(t) {
      const n = this instanceof le ? Bt : be;
      return new n(this.times, this.values, this.getValueSize() / 3, t);
    }, e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0;
  }
}
function Yt(h, e, t) {
  const n = e.attributes, s = new ft();
  if (n.POSITION !== void 0) {
    const i = t.json.accessors[n.POSITION], a = i.min, c = i.max;
    if (a !== void 0 && c !== void 0) {
      if (s.set(
        new C(a[0], a[1], a[2]),
        new C(c[0], c[1], c[2])
      ), i.normalized) {
        const u = ne(F[i.componentType]);
        s.min.multiplyScalar(u), s.max.multiplyScalar(u);
      }
    } else {
      console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      return;
    }
  } else
    return;
  const r = e.targets;
  if (r !== void 0) {
    const i = new C(), a = new C();
    for (let c = 0, u = r.length; c < u; c++) {
      const l = r[c];
      if (l.POSITION !== void 0) {
        const p = t.json.accessors[l.POSITION], d = p.min, f = p.max;
        if (d !== void 0 && f !== void 0) {
          if (a.setX(Math.max(Math.abs(d[0]), Math.abs(f[0]))), a.setY(Math.max(Math.abs(d[1]), Math.abs(f[1]))), a.setZ(Math.max(Math.abs(d[2]), Math.abs(f[2]))), p.normalized) {
            const T = ne(F[p.componentType]);
            a.multiplyScalar(T);
          }
          i.max(a);
        } else
          console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      }
    }
    s.expandByVector(i);
  }
  h.boundingBox = s;
  const o = new mt();
  s.getCenter(o.center), o.radius = s.min.distanceTo(s.max) / 2, h.boundingSphere = o;
}
function ge(h, e, t) {
  const n = e.attributes, s = [];
  function r(o, i) {
    return t.getDependency("accessor", o).then(function(a) {
      h.setAttribute(i, a);
    });
  }
  for (const o in n) {
    const i = se[o] || o.toLowerCase();
    i in h.attributes || s.push(r(n[o], i));
  }
  if (e.indices !== void 0 && !h.index) {
    const o = t.getDependency("accessor", e.indices).then(function(i) {
      h.setIndex(i);
    });
    s.push(o);
  }
  return ue.workingColorSpace !== I && "COLOR_0" in n && console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ue.workingColorSpace}" not supported.`), S(h, e), Yt(h, e, t), Promise.all(s).then(function() {
    return e.targets !== void 0 ? Vt(h, e.targets, t) : h;
  });
}
const Qt = 1179937895, Zt = 1313821514;
function es(h) {
  let e;
  if (h.byteLength >= 4 && new DataView(h).getUint32(0, !0) === Qt) {
    if (h.byteLength < 20) throw new Error("Invalid GLB file: the header is truncated");
    const s = new DataView(h), r = s.getUint32(4, !0);
    if (r !== 2) throw new Error(`Unsupported GLB version: ${r} (only version 2 is supported)`);
    if (s.getUint32(8, !0) > h.byteLength) throw new Error("Invalid GLB file: the file is truncated");
    const o = s.getUint32(12, !0);
    if (s.getUint32(16, !0) !== Zt || 20 + o > h.byteLength)
      throw new Error("Invalid GLB file: the JSON chunk is missing or truncated");
    e = new TextDecoder().decode(new Uint8Array(h, 20, o));
  } else
    e = new TextDecoder().decode(h);
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    throw new Error("Invalid glTF file: it is neither a GLB nor a glTF JSON document");
  }
  const n = t?.asset?.version;
  if (typeof n != "string" || !n.startsWith("2"))
    throw new Error(`Unsupported glTF version: ${String(n)} (only glTF 2.0 is supported)`);
  return t;
}
function ts(h) {
  if ((h.extensionsUsed ?? []).includes("KHR_draco_mesh_compression"))
    throw new Error("Unsupported glTF compression: Draco (KHR_draco_mesh_compression). Re-export the model without Draco, or with Meshopt");
  if ((h.extensionsRequired ?? []).includes("KHR_texture_basisu"))
    throw new Error("Unsupported glTF compression: KTX2 / Basis Universal textures (KHR_texture_basisu). Re-export the model with PNG or JPEG textures");
}
const ss = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp"
};
function ns(h) {
  const e = new URL(h);
  return e.protocol === "data:" || e.protocol === "blob:" ? "" : new URL(".", e).href;
}
async function os({ bytes: h, url: e, signal: t, readBinary: n }) {
  const s = es(h);
  ts(s);
  const r = ns(e), o = /* @__PURE__ */ new Map(), i = [...s.buffers ?? [], ...s.images ?? []];
  for (const c of i) {
    if (!c.uri || /^data:/i.test(c.uri)) continue;
    const u = U.resolveURL(c.uri, r);
    /^blob:|^data:/i.test(u) || o.set(u, c.mimeType);
  }
  const a = /* @__PURE__ */ new Map();
  try {
    await Promise.all([...o].map(async ([d, f]) => {
      const T = d.replace(/[?#].*$/s, "").split(".").pop()?.toLowerCase() ?? "", m = await n(new URL(d, e).href);
      a.set(d, URL.createObjectURL(new Blob([m], {
        type: f ?? ss[T] ?? "application/octet-stream"
      })));
    })), t.throwIfAborted();
    const c = new xt(new Ie().setURLModifier((d) => a.get(d) ?? d));
    if ((s.extensionsUsed ?? []).includes("EXT_meshopt_compression")) {
      const { MeshoptDecoder: d } = await import("./meshopt_decoder.module-BeLT0s46-D28e5SBM.js");
      await d.ready, c.setMeshoptDecoder(d);
    }
    t.throwIfAborted();
    const u = await c.parseAsync(h, r), l = new j().add(u.scene), p = /* @__PURE__ */ new Set();
    return l.traverse((d) => {
      if (d instanceof b)
        for (const f of Array.isArray(d.material) ? d.material : [d.material]) p.add(f);
    }), { object: l, materials: p };
  } finally {
    for (const c of a.values()) URL.revokeObjectURL(c);
  }
}
function is(h) {
  const e = new gt(), t = new Ne(h);
  try {
    const n = t.fromScene(e, 0.04, 0.1, 100, { size: 64 });
    return h.toneMapping = Oe, h.toneMappingExposure = 1, { texture: n.texture, dispose: () => n.dispose() };
  } finally {
    t.dispose(), e.traverse((n) => n.isInstancedMesh && n.dispose()), e.dispose();
  }
}
export {
  is as createEnvironment,
  os as loadGltf,
  es as readGltfJson
};
