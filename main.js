"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => Hub3DPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian5 = require("obsidian");

// src/types.ts
var DEFAULT_SETTINGS = {
  targetFolder: "\u0417\u043D\u0430\u043D\u0438\u044F",
  virtualTopics: [],
  bubblePositions: {},
  bubbleLinks: [],
  clusterNames: {},
  noteStyles: {},
  bubbleStyles: {}
};
var AREA_NAME = "3D";
var PRESET_PROGRAMS = [
  "Blender",
  "Substance Painter",
  "Gaea",
  "SpeedTree",
  "RealityScan",
  "Photoshop",
  "DaVinci Resolve",
  "Audacity"
];
var PRESET_TOPICS = [
  "Geometry Nodes",
  "\u041C\u043E\u0434\u0435\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
  "\u0422\u0435\u043A\u0441\u0442\u0443\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
  "UV-\u0440\u0430\u0437\u0432\u0451\u0440\u0442\u043A\u0430",
  "\u0428\u0435\u0439\u0434\u0435\u0440\u044B",
  "\u041E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u0435",
  "\u041F\u0430\u0439\u043F\u043B\u0430\u0439\u043D",
  "\u0420\u0435\u043D\u0434\u0435\u0440 \u0438 \u0441\u0432\u0435\u0442",
  "\u0417\u0430\u043F\u0435\u043A\u0430\u043D\u0438\u0435",
  "\u0421\u043A\u0443\u043B\u044C\u043F\u0442\u0438\u043D\u0433",
  "\u0410\u043D\u0438\u043C\u0430\u0446\u0438\u044F"
];
var TOPIC_MAP = {
  "\u0412\u043E\u0434\u0430": "\u041E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u0435",
  "\u0422\u0443\u043C\u0430\u043D": "\u041E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u0435",
  "\u0420\u0430\u0441\u0442\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C": "\u041E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u0435",
  "\u041B\u0430\u043D\u0434\u0448\u0430\u0444\u0442": "\u041E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u0435",
  "\u0414\u0435\u0440\u0435\u0432\u044C\u044F": "\u041E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u0435",
  "\u0418\u043C\u043F\u043E\u0440\u0442": "\u041F\u0430\u0439\u043F\u043B\u0430\u0439\u043D",
  "\u042D\u043A\u0441\u043F\u043E\u0440\u0442": "\u041F\u0430\u0439\u043F\u043B\u0430\u0439\u043D",
  "\u041E\u043F\u0442\u0438\u043C\u0438\u0437\u0430\u0446\u0438\u044F": "\u041F\u0430\u0439\u043F\u043B\u0430\u0439\u043D",
  "\u0420\u0435\u0442\u043E\u043F\u043E\u043B\u043E\u0433\u0438\u044F": "\u041C\u043E\u0434\u0435\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
  "\u0420\u0430\u0437\u0432\u0451\u0440\u0442\u043A\u0430": "UV-\u0440\u0430\u0437\u0432\u0451\u0440\u0442\u043A\u0430",
  "\u0421\u0432\u0435\u0442": "\u0420\u0435\u043D\u0434\u0435\u0440 \u0438 \u0441\u0432\u0435\u0442",
  "\u0420\u0435\u043D\u0434\u0435\u0440": "\u0420\u0435\u043D\u0434\u0435\u0440 \u0438 \u0441\u0432\u0435\u0442",
  "\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B": "\u0428\u0435\u0439\u0434\u0435\u0440\u044B"
};
var PROGRAM_COLORS = {
  "Blender": "#e5a158",
  "Substance Painter": "#d85b57",
  "Gaea": "#4aab80",
  "SpeedTree": "#69b5aa",
  "RealityScan": "#9c83e8",
  "Photoshop": "#599ed6",
  "DaVinci Resolve": "#5c8df6",
  "Audacity": "#d69852"
};
function getProgramColor(name) {
  return PROGRAM_COLORS[name] || "#9c83e8";
}
function getTopicAccentColor(baseHex, seed) {
  const clean = baseHex.replace("#", "");
  if (clean.length !== 6) return baseHex;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h /= 6;
  }
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const hueShift = ((hash >>> 0) % 68 - 34) / 360;
  const satShift = ((hash >>> 8) % 16 - 8) / 100;
  const lightShift = ((hash >>> 16) % 12 - 5) / 100;
  const nh = (h + hueShift + 1) % 1;
  const ns = Math.max(0.35, Math.min(0.88, s + satShift));
  const nl = Math.max(0.5, Math.min(0.72, l + lightShift));
  const hue2rgb = (p2, q2, t) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p2 + (q2 - p2) * 6 * tt;
    if (tt < 1 / 2) return q2;
    if (tt < 2 / 3) return p2 + (q2 - p2) * (2 / 3 - tt) * 6;
    return p2;
  };
  const q = nl < 0.5 ? nl * (1 + ns) : nl + ns - nl * ns;
  const p = 2 * nl - q;
  const toHex = (x) => Math.round(x * 255).toString(16).padStart(2, "0");
  return `#${toHex(hue2rgb(p, q, nh + 1 / 3))}${toHex(hue2rgb(p, q, nh))}${toHex(hue2rgb(p, q, nh - 1 / 3))}`;
}
function topicParts(value) {
  return String(value || "").split("/").map((part) => part.trim()).filter(Boolean);
}
function mapTopic(value) {
  const parts = topicParts(value);
  const first = parts[0];
  if (!first) return "";
  parts[0] = TOPIC_MAP[first] || first;
  return parts.join("/");
}

// src/scanner.ts
var IMAGE_EXTENSIONS = /* @__PURE__ */ new Set(["png", "jpg", "jpeg", "webp", "gif", "svg"]);
var DEFAULT_TEMPLATE_FOLDERS = ["\u0448\u0430\u0431\u043B\u043E\u043D\u044B", "templates"];
var Vault3DScanner = class {
  constructor(app) {
    this.pendingPatches = /* @__PURE__ */ new Map();
    this.knownPaths = /* @__PURE__ */ new Set();
    this.app = app;
  }
  isKnownPath(path) {
    return this.knownPaths.has(path) || this.pendingPatches.has(path);
  }
  isRelevantFile(file) {
    if (file.extension !== "md") return false;
    if (this.isKnownPath(file.path)) return true;
    const cache = this.app.metadataCache.getFileCache(file);
    const fm = cache?.frontmatter;
    if (!fm) return false;
    return this.toList(fm["\u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435"]).includes(AREA_NAME);
  }
  setPending(path, patch) {
    const prev = this.pendingPatches.get(path) || {};
    this.pendingPatches.set(path, { ...prev, ...patch });
    window.setTimeout(() => {
      this.pendingPatches.delete(path);
    }, 1500);
  }
  scan() {
    const notes = [];
    const files = this.app.vault.getMarkdownFiles();
    for (const file of files) {
      const cache = this.app.metadataCache.getFileCache(file);
      const fm = {
        ...cache?.frontmatter || {},
        ...this.pendingPatches.get(file.path) || {}
      };
      if (!this.toList(fm["\u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435"]).includes(AREA_NAME)) continue;
      if (this.isTemplate(file, fm)) continue;
      const rawTopics = this.toList(fm["\u0442\u0435\u043C\u044B"]);
      const topicPaths = Array.from(
        new Set(rawTopics.map((v) => mapTopic(v)).filter(Boolean))
      );
      const topics = Array.from(
        new Set(
          topicPaths.map((p) => topicParts(p)[0] ?? "").filter((t) => t.length > 0)
        )
      );
      notes.push({
        file,
        path: file.path,
        title: file.basename,
        programs: this.toList(fm["\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B"]),
        rawTopics,
        topics,
        topicPaths,
        hasImages: this.checkHasImages(cache),
        hasSchema: this.checkHasSchema(fm),
        source: this.extractSource(fm["\u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A"]),
        pinned: fm["\u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u043E"] === true,
        mtime: file.stat.mtime
      });
    }
    this.knownPaths = new Set(notes.map((n) => n.path));
    return notes;
  }
  toList(value) {
    if (value == null) return [];
    const raw = Array.isArray(value) ? value : [value];
    const cleaned = raw.flat().map((v) => typeof v === "string" ? v.trim() : "").filter(Boolean);
    return Array.from(new Set(cleaned));
  }
  extractSource(value) {
    if (typeof value === "string") return value.trim();
    if (value && typeof value === "object" && "path" in value) {
      const p = value.path;
      if (typeof p === "string") return `[[${p}]]`;
    }
    if (Array.isArray(value)) {
      return value.map((v) => this.extractSource(v)).filter(Boolean).join("; ");
    }
    return "";
  }
  checkHasImages(cache) {
    const embeds = cache?.embeds || [];
    for (const em of embeds) {
      const rawLink = String(em.link || "");
      const beforeHash = rawLink.split("#")[0] ?? "";
      const cleanLink = (beforeHash.split("|")[0] ?? "").trim();
      const ext = (cleanLink.split(".").pop() ?? "").toLowerCase();
      if (IMAGE_EXTENSIONS.has(ext)) return true;
    }
    return false;
  }
  checkHasSchema(fm) {
    const raw = fm["\u0441\u0445\u0435\u043C\u044B_\u0430\u043D\u043D\u043E\u0442\u0430\u0446\u0438\u0438"];
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return false;
    return Object.values(raw).some(
      (entry) => Boolean(entry && typeof entry === "object" && entry["deleted"] !== true)
    );
  }
  isTemplate(file, fm) {
    const lowerPath = file.path.toLowerCase();
    for (const folder of DEFAULT_TEMPLATE_FOLDERS) {
      if (lowerPath.startsWith(`${folder}/`) || lowerPath.includes(`/${folder}/`)) {
        return true;
      }
    }
    if (fm["\u0448\u0430\u0431\u043B\u043E\u043D"] === true) return true;
    if ((typeof fm["\u0442\u0438\u043F"] === "string" ? fm["\u0442\u0438\u043F"] : "").toLowerCase() === "\u0448\u0430\u0431\u043B\u043E\u043D") return true;
    const tags = this.toList(fm["tags"]).map((t) => t.replace(/^#/, "").toLowerCase());
    return tags.includes("template") || tags.includes("\u0448\u0430\u0431\u043B\u043E\u043D");
  }
};

// src/view.ts
var import_obsidian4 = require("obsidian");

// ../packages/ecosystem-core/src/bus.ts
function getGlobalEcosystemRuntime() {
  const g = globalThis;
  const existing = g.__myEcosystemCore;
  if (!existing || typeof existing !== "object") {
    const fresh = {
      version: 2,
      writeQueues: /* @__PURE__ */ new Map(),
      quarantinedPaths: /* @__PURE__ */ new Map(),
      subscribers: /* @__PURE__ */ new Set(),
      recentEvents: []
    };
    g.__myEcosystemCore = fresh;
    return fresh;
  }
  if (typeof existing.version !== "number") {
    existing.version = 2;
  }
  if (!(existing.writeQueues instanceof Map)) {
    existing.writeQueues = /* @__PURE__ */ new Map();
  }
  if (!(existing.quarantinedPaths instanceof Map)) {
    existing.quarantinedPaths = /* @__PURE__ */ new Map();
  }
  if (!(existing.subscribers instanceof Set)) {
    existing.subscribers = /* @__PURE__ */ new Set();
  }
  if (!Array.isArray(existing.recentEvents)) {
    existing.recentEvents = [];
  }
  return existing;
}
function subscribeEcosystemEvents(handler, filterTypes) {
  const runtime = getGlobalEcosystemRuntime();
  const allowed = filterTypes && filterTypes.length > 0 ? new Set(filterTypes) : null;
  const wrapped = (ev) => {
    if (allowed && !allowed.has(ev.type)) return;
    handler(ev);
  };
  runtime.subscribers.add(wrapped);
  return () => {
    runtime.subscribers.delete(wrapped);
  };
}

// ../packages/ecosystem-core/src/write-coordinator.ts
function normalizeVaultPath(rawPath) {
  const replaced = String(rawPath || "").replace(/\\/g, "/").replace(/\/+/g, "/").replace(/^\/+|\/+$/g, "");
  return replaced || "/";
}

// ../packages/ecosystem-core/src/space-router.ts
var ECOSYSTEM_SPACES = [
  {
    id: "home",
    title: "\u0413\u043B\u0430\u0432\u043D\u0430\u044F",
    shortTitle: "\u0413\u043B\u0430\u0432\u043D\u0430\u044F",
    subtitle: "\u041A\u043E\u043C\u0430\u043D\u0434\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D \u0434\u043D\u044F, \u043F\u043B\u0430\u043D, \u043F\u0440\u0438\u0432\u044B\u0447\u043A\u0438 \u0438 \u0431\u044B\u0441\u0442\u0440\u044B\u0439 \u0434\u043E\u0441\u0442\u0443\u043F",
    icon: "home",
    kind: "dashboard-note",
    noteCandidates: ["\u{1F3E0}\u0413\u043B\u0430\u0432\u043D\u0430\u044F", "\u0413\u043B\u0430\u0432\u043D\u0430\u044F", "Home", "\u{1F3E0} \u0413\u043B\u0430\u0432\u043D\u0430\u044F"],
    codeblockTag: "home",
    pluginId: "my-dashboard-hubs",
    keywords: ["\u0434\u043E\u043C", "\u0433\u043B\u0430\u0432\u043D\u0430\u044F", "home", "\u0441\u0435\u0433\u043E\u0434\u043D\u044F", "\u043F\u043B\u0430\u043D"],
    showInTopBar: true
  },
  {
    id: "diary",
    title: "\u0414\u043D\u0435\u0432\u043D\u0438\u043A",
    shortTitle: "\u0414\u043D\u0435\u0432\u043D\u0438\u043A",
    subtitle: "3-\u043C\u0435\u0441\u044F\u0447\u043D\u044B\u0439 \u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C, 6 \u043F\u0440\u0438\u0432\u044B\u0447\u0435\u043A, \u043F\u0435\u0440\u0438\u043E\u0434\u044B \u0438 \u0441\u043D\u044B",
    icon: "book-open",
    kind: "dashboard-note",
    noteCandidates: ["\u{1F4D3}\u0414\u043D\u0435\u0432\u043D\u0438\u043A", "\u0414\u043D\u0435\u0432\u043D\u0438\u043A", "\u{1F4D3} \u0414\u043D\u0435\u0432\u043D\u0438\u043A"],
    codeblockTag: "diary",
    pluginId: "my-dashboard-hubs",
    keywords: ["\u0434\u043D\u0435\u0432\u043D\u0438\u043A", "\u0435\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u0438\u043A", "\u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C", "\u0441\u043D\u044B", "\u043F\u0440\u0438\u0432\u044B\u0447\u043A\u0438", "diary"],
    showInTopBar: true
  },
  {
    id: "study",
    title: "\u0423\u0447\u0451\u0431\u0430",
    shortTitle: "\u0423\u0447\u0451\u0431\u0430",
    subtitle: "\u0423\u0447\u0435\u0431\u043D\u044B\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u044B, \u0434\u0435\u0434\u043B\u0430\u0439\u043D\u044B \u0438 \u043A\u043E\u043B\u043E\u0434\u044B \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
    icon: "graduation-cap",
    kind: "dashboard-note",
    noteCandidates: ["\u{1F393}\u0423\u0447\u0451\u0431\u0430", "\u0423\u0447\u0451\u0431\u0430", "\u{1F393} \u0423\u0447\u0451\u0431\u0430", "\u0423\u0447\u0435\u0431\u0430"],
    codeblockTag: "study",
    pluginId: "my-dashboard-hubs",
    keywords: ["\u0443\u0447\u0451\u0431\u0430", "\u0443\u0447\u0435\u0431\u0430", "\u043F\u0440\u043E\u0435\u043A\u0442\u044B", "\u043B\u0430\u0431\u044B", "\u0434\u0435\u0434\u043B\u0430\u0439\u043D\u044B", "study"],
    showInTopBar: true
  },
  {
    id: "health",
    title: "\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435",
    shortTitle: "\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435",
    subtitle: "\u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0438, \u0440\u0435\u043A\u043E\u0440\u0434\u044B, \u0432\u0435\u0441, \u0441\u043E\u043D \u0438 \u043F\u0438\u0442\u0430\u043D\u0438\u0435",
    icon: "dumbbell",
    kind: "dashboard-note",
    noteCandidates: ["\u{1F4AA}\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435", "\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435", "\u{1F4AA} \u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435"],
    codeblockTag: "health",
    pluginId: "my-dashboard-hubs",
    keywords: ["\u0437\u0434\u043E\u0440\u043E\u0432\u044C\u0435", "\u0441\u043F\u043E\u0440\u0442", "\u0442\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0438", "\u0432\u0435\u0441", "\u043A\u0430\u043B\u043E\u0440\u0438\u0438", "health"],
    showInTopBar: true
  },
  {
    id: "english",
    title: "\u0410\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u0438\u0439 \u0438 \u043A\u043D\u0438\u0433\u0438",
    shortTitle: "\u0410\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u0438\u0439",
    subtitle: "\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0441\u043B\u043E\u0432, \u0433\u0440\u0430\u043C\u043C\u0430\u0442\u0438\u043A\u0430, \u043A\u043D\u0438\u0433\u0438 EPUB \u0438 \u0446\u0438\u0442\u0430\u0442\u044B",
    icon: "languages",
    kind: "dashboard-note",
    noteCandidates: [
      "\u{1F30E}\u0410\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u0438\u0439 \u0438 \u043A\u043D\u0438\u0433\u0438",
      "\u0410\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u0438\u0439 \u0438 \u043A\u043D\u0438\u0433\u0438",
      "\u{1F30E} \u0410\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u0438\u0439 \u0438 \u043A\u043D\u0438\u0433\u0438",
      "\u0410\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u0438\u0439"
    ],
    codeblockTag: "english",
    pluginId: "my-dashboard-hubs",
    keywords: ["\u0430\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u0438\u0439", "\u043A\u043D\u0438\u0433\u0438", "\u0447\u0442\u0435\u043D\u0438\u0435", "\u0441\u043B\u043E\u0432\u0430", "english", "epub"],
    showInTopBar: true
  },
  {
    id: "3d",
    title: "3D \u0411\u0430\u0437\u0430",
    shortTitle: "3D",
    subtitle: "\u041E\u0431\u0437\u043E\u0440 3D-\u0437\u0430\u043C\u0435\u0442\u043E\u043A, \u0440\u0435\u0444\u0435\u0440\u0435\u043D\u0441\u043E\u0432 \u0438 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C",
    icon: "box",
    kind: "dashboard-note",
    noteCandidates: ["\u{1F9CA}3D", "3D", "\u{1F9CA} 3D"],
    codeblockTag: "3d",
    pluginId: "my-dashboard-hubs",
    keywords: ["3d", "blender", "houdini", "\u0440\u0435\u0444\u0435\u0440\u0435\u043D\u0441\u044B", "\u043C\u043E\u0434\u0435\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435"],
    showInTopBar: true
  },
  {
    id: "media-hub",
    title: "\u041C\u0435\u0434\u0438\u0430\u0442\u0435\u043A\u0430",
    shortTitle: "\u041C\u0435\u0434\u0438\u0430\u0442\u0435\u043A\u0430",
    subtitle: "\u0424\u0438\u043B\u044C\u043C\u044B, \u0441\u0435\u0440\u0438\u0430\u043B\u044B, \u0438\u0433\u0440\u044B, \u043A\u043D\u0438\u0433\u0438, \u0434\u043D\u0435\u0432\u043D\u0438\u043A \u0432\u043F\u0435\u0447\u0430\u0442\u043B\u0435\u043D\u0438\u0439 \u0438 \u0441\u043F\u0438\u0441\u043A\u0438",
    icon: "clapperboard",
    kind: "plugin-view",
    viewType: "my-media-hub-view",
    pluginId: "my-media-hub",
    keywords: ["\u043C\u0435\u0434\u0438\u0430\u0442\u0435\u043A\u0430", "\u0444\u0438\u043B\u044C\u043C\u044B", "\u043A\u0438\u043D\u043E", "\u0441\u0435\u0440\u0438\u0430\u043B\u044B", "\u0438\u0433\u0440\u044B", "\u043A\u043D\u0438\u0433\u0438", "media", "letterboxd"],
    showInTopBar: true
  },
  {
    id: "values-compass",
    title: "\u041A\u043E\u043C\u043F\u0430\u0441 \u0446\u0435\u043D\u043D\u043E\u0441\u0442\u0435\u0439",
    shortTitle: "\u0426\u0435\u043D\u043D\u043E\u0441\u0442\u0438",
    subtitle: "ACT-\u043A\u0430\u0440\u0442\u0430 \u0436\u0438\u0437\u043D\u0435\u043D\u043D\u044B\u0445 \u0441\u0444\u0435\u0440, \u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440\u044B \u0438 \u043C\u043E\u043C\u0435\u043D\u0442\u044B \u043F\u0440\u0438\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u044F",
    icon: "compass",
    kind: "plugin-view",
    viewType: "values-compass-view",
    pluginId: "my-values-compass",
    keywords: ["\u0446\u0435\u043D\u043D\u043E\u0441\u0442\u0438", "\u043A\u043E\u043C\u043F\u0430\u0441", "act", "\u0441\u0444\u0435\u0440\u044B", "\u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440\u044B", "\u043F\u0440\u0438\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435"],
    showInTopBar: true
  },
  {
    id: "study-compiler",
    title: "\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u043E\u0440 \u0443\u0447\u0451\u0431\u044B",
    shortTitle: "\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u043E\u0440",
    subtitle: "\u0414\u0435\u0440\u0435\u0432\u043E \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432 \u043F\u0440\u043E\u0435\u043A\u0442\u0430, \u0433\u0440\u0430\u0444 \u0441\u0432\u044F\u0437\u0435\u0439 \u0438 \u0445\u043E\u043B\u0441\u0442 \u0441\u0445\u0435\u043C",
    icon: "network",
    kind: "plugin-view",
    viewType: "my-study-compiler-workspace",
    pluginId: "my-study-compiler",
    keywords: ["\u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u043E\u0440", "\u043A\u043E\u043C\u043F\u0438\u043B\u044F\u0442\u043E\u0440", "\u0441\u0445\u0435\u043C\u044B", "\u0433\u0440\u0430\u0444", "compiler"],
    showInTopBar: false
  },
  {
    id: "3d-canvas",
    title: "3D Spatial \u0425\u043E\u043B\u0441\u0442",
    shortTitle: "3D \u0425\u043E\u043B\u0441\u0442",
    subtitle: "\u0418\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u0445\u043E\u043B\u0441\u0442 \u043F\u0443\u0437\u044B\u0440\u0435\u0439 \u0438 \u0438\u043D\u0441\u043F\u0435\u043A\u0442\u043E\u0440 \u043D\u043E\u0434 3D",
    icon: "Orbit",
    kind: "plugin-view",
    viewType: "my-3d-hub-view",
    pluginId: "my-3d-hub",
    keywords: ["\u0445\u043E\u043B\u0441\u0442", "\u043F\u0443\u0437\u044B\u0440\u0438", "\u043D\u043E\u0434\u044B", "3d hub", "spatial"],
    showInTopBar: false
  },
  {
    id: "grammar-trainer",
    title: "\u0422\u0440\u0435\u043D\u0430\u0436\u0451\u0440 \u0433\u0440\u0430\u043C\u043C\u0430\u0442\u0438\u043A\u0438",
    shortTitle: "\u0413\u0440\u0430\u043C\u043C\u0430\u0442\u0438\u043A\u0430",
    subtitle: "\u0410\u0434\u0430\u043F\u0442\u0438\u0432\u043D\u044B\u0435 \u0443\u043F\u0440\u0430\u0436\u043D\u0435\u043D\u0438\u044F, \u0440\u0430\u0437\u0431\u043E\u0440 \u043B\u043E\u0432\u0443\u0448\u0435\u043A \u0438 \u043A\u0430\u0440\u0442\u0430 \u043F\u0440\u0430\u0432\u0438\u043B",
    icon: "spell-check",
    kind: "plugin-view",
    viewType: "my-grammar-trainer-view",
    pluginId: "my-grammar-trainer",
    keywords: ["\u0433\u0440\u0430\u043C\u043C\u0430\u0442\u0438\u043A\u0430", "\u043F\u0440\u0430\u0432\u0438\u043B\u0430", "\u0443\u043F\u0440\u0430\u0436\u043D\u0435\u043D\u0438\u044F", "grammar"],
    showInTopBar: false
  },
  {
    id: "correlation-analytics",
    title: "\u0410\u043D\u0430\u043B\u0438\u0442\u0438\u043A\u0430 \u0441\u0432\u044F\u0437\u0435\u0439",
    shortTitle: "\u0410\u043D\u0430\u043B\u0438\u0442\u0438\u043A\u0430",
    subtitle: "\u0422\u0438\u0445\u0438\u0439 \u0438\u043D\u0442\u0435\u043B\u043B\u0435\u043A\u0442 2.0: \u043A\u043E\u0440\u0440\u0435\u043B\u044F\u0446\u0438\u0438 \u043F\u0440\u0438\u0432\u044B\u0447\u0435\u043A, \u0441\u043D\u0430, \u0446\u0435\u043D\u043D\u043E\u0441\u0442\u0435\u0439 \u0438 \u0440\u0435\u043A\u043E\u0440\u0434\u043E\u0432 (p < 0,05)",
    icon: "trending-up",
    kind: "plugin-view",
    viewType: "my-correlation-analytics-view",
    pluginId: "my-correlation-analytics",
    keywords: ["\u0430\u043D\u0430\u043B\u0438\u0442\u0438\u043A\u0430", "\u043A\u043E\u0440\u0440\u0435\u043B\u044F\u0446\u0438\u0438", "\u0441\u0432\u044F\u0437\u0438", "\u0438\u043D\u0441\u0430\u0439\u0442\u044B", "\u0440\u0435\u043A\u043E\u0440\u0434\u044B", "\u0441\u043F\u0438\u0440\u043C\u0435\u043D", "analytics"],
    showInTopBar: false
  }
];
function stripLeadingEmojiAndSpaces(raw) {
  return raw.replace(/^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\s]+/u, "").trim().toLowerCase();
}
function resolveDashboardSpaceFile(app, spaceId) {
  const spec = ECOSYSTEM_SPACES.find((s) => s.id === spaceId);
  if (!spec || spec.kind !== "dashboard-note") return null;
  const files = app.vault.getMarkdownFiles();
  const candidates = spec.noteCandidates ?? [];
  for (const cand of candidates) {
    const cleanCand = cand.replace(/\.md$/i, "").trim();
    const direct = files.find(
      (f) => f.basename === cleanCand || f.path === `${cleanCand}.md`
    );
    if (direct) return direct;
  }
  const normalizedTargets = new Set(
    candidates.map((c) => stripLeadingEmojiAndSpaces(c)).filter(Boolean)
  );
  const byStripped = files.find(
    (f) => normalizedTargets.has(stripLeadingEmojiAndSpaces(f.basename))
  );
  if (byStripped) return byStripped;
  return null;
}
function getPluginsBag(app) {
  const holder = app;
  return holder.plugins?.plugins ?? {};
}
async function openEcosystemSpace(app, spaceId, opts) {
  const spec = ECOSYSTEM_SPACES.find((s) => s.id === spaceId);
  if (!spec) return false;
  const ws = app.workspace;
  const plugins = getPluginsBag(app);
  const win = typeof globalThis !== "undefined" ? globalThis : {};
  if (spec.kind === "dashboard-note") {
    const targetFile = resolveDashboardSpaceFile(app, spaceId);
    const linkTarget = targetFile ? targetFile.path : spec.noteCandidates?.[0] ?? spec.title;
    if (!opts?.newLeaf && targetFile && typeof ws?.getLeavesOfType === "function") {
      const mdLeaves = ws.getLeavesOfType("markdown") || [];
      const existingLeaf = mdLeaves.find(
        (lf) => lf?.view?.file?.path === targetFile.path
      );
      if (existingLeaf) {
        await ws.revealLeaf?.(existingLeaf);
        ws.setActiveLeaf?.(existingLeaf, { focus: true });
        return true;
      }
    }
    if (typeof ws?.openLinkText === "function") {
      await ws.openLinkText(
        linkTarget,
        opts?.sourcePath ?? "",
        Boolean(opts?.newLeaf)
      );
      return true;
    }
    return false;
  }
  if (spaceId === "media-hub") {
    const hook = win["__myMediaHub"];
    const pl = plugins["my-media-hub"];
    if (typeof hook?.activateView === "function") {
      await hook.activateView("profile");
      return true;
    }
    if (typeof pl?.activateView === "function") {
      await pl.activateView("profile");
      return true;
    }
    return false;
  }
  if (spaceId === "values-compass") {
    const pl = plugins["my-values-compass"];
    if (typeof pl?.activateView === "function") {
      await pl.activateView("map");
      return true;
    }
    return false;
  }
  if (spaceId === "3d-canvas") {
    const pl = plugins["my-3d-hub"];
    if (typeof pl?.activateView === "function") {
      await pl.activateView();
      return true;
    }
    return false;
  }
  if (spaceId === "study-compiler") {
    const pl = plugins["my-study-compiler"];
    if (typeof pl?.openCompiler === "function") {
      await pl.openCompiler({});
      return true;
    }
    return false;
  }
  if (spaceId === "grammar-trainer") {
    const pl = plugins["my-grammar-trainer"];
    if (typeof pl?.openTrainer === "function") {
      await pl.openTrainer("focus");
      return true;
    }
    return false;
  }
  if (spaceId === "correlation-analytics") {
    const hook = win["__myCorrelationAnalytics"];
    const pl = plugins["my-correlation-analytics"];
    const fn = hook?.openAnalyticsView ?? pl?.openAnalyticsView;
    if (typeof fn === "function") {
      await fn({ days: 30, tab: "overview" });
      return true;
    }
    return false;
  }
  return false;
}
var NAV_BRIDGE_KEY = "__myEcosystemNav";
function getGlobalEcosystemNavBridge() {
  const g = globalThis;
  return g[NAV_BRIDGE_KEY] ?? null;
}

// ../packages/ecosystem-core/src/symbiosis.ts
function shiftDateISOPure(baseISO, deltaDays) {
  const parts = baseISO.split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return baseISO;
  const dt = new Date(Date.UTC(parts[0], (parts[1] || 1) - 1, parts[2] || 1, 12, 0, 0));
  dt.setUTCDate(dt.getUTCDate() + deltaDays);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const d = String(dt.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function normalizeProjectKey(raw) {
  return raw.trim().replace(/\s+/g, " ").toLowerCase();
}
function formatCompactFocusMinutesPure(minutes) {
  const safe = Math.max(0, Math.round(minutes || 0));
  if (safe <= 0) return "0\u043C";
  if (safe < 60) return `${safe}\u043C`;
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  return m > 0 ? `${h}\u0447 ${m}\u043C` : `${h}\u0447`;
}
function aggregateFocusMinutesByProjectPure(snapshots, todayISO, activeSession, nowMs = Date.now()) {
  const weekCutoffISO = shiftDateISOPure(todayISO, -6);
  const byNormKey = {};
  const ensureSlot = (normKey) => {
    let slot = byNormKey[normKey];
    if (!slot) {
      slot = {
        todayMinutes: 0,
        weekMinutes: 0,
        totalMinutes: 0,
        isRunningNow: false
      };
      byNormKey[normKey] = slot;
    }
    return slot;
  };
  for (const snap of snapshots) {
    if (!snap || !/^\d{4}-\d{2}-\d{2}$/.test(snap.dateISO)) continue;
    const isToday = snap.dateISO === todayISO;
    const isInWeek = snap.dateISO >= weekCutoffISO && snap.dateISO <= todayISO;
    for (const [rawProj, rawMins] of Object.entries(snap.focusByGoal || {})) {
      const key = normalizeProjectKey(rawProj);
      const mins = Math.round(Number(rawMins) || 0);
      if (!key || mins <= 0) continue;
      const slot = ensureSlot(key);
      slot.totalMinutes += mins;
      if (isInWeek) slot.weekMinutes += mins;
      if (isToday) slot.todayMinutes += mins;
    }
  }
  if (activeSession?.isRunning && activeSession.project?.trim()) {
    const activeKey = normalizeProjectKey(activeSession.project);
    if (activeKey) {
      const slot = ensureSlot(activeKey);
      slot.isRunningNow = true;
      if (activeSession.startAt > 0 && nowMs >= activeSession.startAt) {
        const liveMin = Math.max(1, Math.floor((nowMs - activeSession.startAt) / 6e4));
        slot.todayMinutes += liveMin;
        slot.weekMinutes += liveMin;
        slot.totalMinutes += liveMin;
      }
    }
  }
  return byNormKey;
}
function lookupProjectFocusPure(aggregatesByNormKey, projectName) {
  const target = normalizeProjectKey(projectName);
  const empty = {
    todayMinutes: 0,
    weekMinutes: 0,
    totalMinutes: 0,
    isRunningNow: false
  };
  if (!target) return empty;
  const branchPrefixSlash = `${target} / `;
  const branchPrefixColon = `${target}: `;
  let todayMinutes = 0;
  let weekMinutes = 0;
  let totalMinutes = 0;
  let isRunningNow = false;
  for (const [key, agg] of Object.entries(aggregatesByNormKey)) {
    if (key === target || key.startsWith(branchPrefixSlash) || key.startsWith(branchPrefixColon)) {
      todayMinutes += agg.todayMinutes;
      weekMinutes += agg.weekMinutes;
      totalMinutes += agg.totalMinutes;
      if (agg.isRunningNow) isRunningNow = true;
    }
  }
  return { todayMinutes, weekMinutes, totalMinutes, isRunningNow };
}
function extractDateISOFromDailyFile(file, fm) {
  const rawDate = fm?.["\u0434\u0430\u0442\u0430"];
  if (rawDate !== void 0 && rawDate !== null) {
    const str = String(rawDate).trim().slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(file.basename)) return file.basename;
  return "";
}
function readGlobalActiveFocusSession() {
  try {
    const g = globalThis;
    const s = g.__myFocusTracker?.session;
    if (!s || typeof s !== "object") return null;
    return {
      isRunning: Boolean(s.isRunning),
      project: typeof s.project === "string" ? s.project : "",
      startAt: typeof s.startAt === "number" ? s.startAt : 0
    };
  } catch {
    return null;
  }
}
function readVaultProjectFocusSummary(app, projectName, todayISO, diaryFolder = "\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u0438\u043A") {
  const cleanRoot = normalizeVaultPath(diaryFolder).replace(/\/+$/, "");
  const prefix = `${cleanRoot}/`;
  const byDate = /* @__PURE__ */ new Map();
  for (const file of app.vault.getMarkdownFiles()) {
    const norm = normalizeVaultPath(file.path);
    if (!norm.startsWith(prefix)) continue;
    const fm = app.metadataCache.getFileCache(file)?.frontmatter;
    if (!fm) continue;
    const dateISO = extractDateISOFromDailyFile(file, fm);
    if (!dateISO) continue;
    const rawMap = fm["\u0444\u043E\u043A\u0443\u0441_\u043F\u043E_\u0446\u0435\u043B\u044F\u043C"];
    if (!rawMap || typeof rawMap !== "object" || Array.isArray(rawMap)) continue;
    const prev = byDate.get(dateISO);
    if (prev && prev.mtime > (file.stat?.mtime ?? 0)) continue;
    const cleanMap = {};
    for (const [k, v] of Object.entries(rawMap)) {
      const n = Math.round(Number(v) || 0);
      if (k.trim() && n > 0) cleanMap[k.trim()] = n;
    }
    byDate.set(dateISO, { mtime: file.stat?.mtime ?? 0, focusByGoal: cleanMap });
  }
  const snapshots = [];
  for (const [dateISO, val] of byDate.entries()) {
    snapshots.push({ dateISO, focusByGoal: val.focusByGoal });
  }
  const aggregates = aggregateFocusMinutesByProjectPure(
    snapshots,
    todayISO,
    readGlobalActiveFocusSession()
  );
  return lookupProjectFocusPure(aggregates, projectName);
}

// src/canvas.ts
var CLICK_MAX_DURATION_MS = 450;
var BubbleCanvasEngine = class {
  constructor(host, callbacks) {
    this.nodes = [];
    this.links = [];
    this.clusterNames = {};
    this.clusters = [];
    this.savedPositions = {};
    this.noteStyles = {};
    this.bubbleStyles = {};
    this.iconImages = /* @__PURE__ */ new Map();
    // Камера
    this.camX = 0;
    this.camY = 0;
    this.camZoom = 1;
    this.targetCamX = 0;
    this.targetCamY = 0;
    this.targetCamZoom = 1;
    // Взаимодействие
    this.activePointerId = null;
    this.lastPointerPos = { x: 0, y: 0 };
    this.dragMode = "none";
    this.draggedNode = null;
    this.draggedCluster = null;
    this.linkSourceNode = null;
    this.linkPointerWorld = { x: 0, y: 0 };
    this.hoveredNode = null;
    this.hoveredLinkIndex = -1;
    this.highlightedNodeId = null;
    this.highlightTimer = null;
    // Режим сцепления (для тач-экрана iPad или кнопки в панели)
    this.linkModeActive = false;
    this.pendingLinkFromId = null;
    this.pointerDownPos = { x: 0, y: 0 };
    this.pointerDownTime = 0;
    this.dragOffset = { x: 0, y: 0 };
    this.trashZoneEl = null;
    this.outsideZoneEl = null;
    this.topIslandEl = null;
    this.isOverTrash = false;
    this.activeDropTarget = null;
    this.dropHoverBubble = null;
    this.noteHalfHeights = /* @__PURE__ */ new Map();
    this.rafId = null;
    this.lastTime = 0;
    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.uiFontFamily = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    this.themeColors = {
      surface: "#1f2128",
      surfaceHover: "#282b34",
      surfaceAlt: "#181a20",
      border: "rgba(160, 166, 184, 0.22)",
      borderStrong: "rgba(160, 166, 184, 0.45)",
      textNormal: "#e6e8ef",
      textMuted: "#9aa0b2",
      textFaint: "#6c7285",
      accent: "#7c859e",
      green: "#4aab80",
      red: "#d85b57"
    };
    this.bubbleTextCache = /* @__PURE__ */ new Map();
    this.cardLayoutCache = /* @__PURE__ */ new Map();
    this.gridPattern = null;
    this.gridPatternStep = 0;
    this.paused = false;
    this.host = host;
    this.callbacks = callbacks;
    this.canvas = document.createElement("canvas");
    this.canvas.className = "hub3d-canvas";
    this.host.appendChild(this.canvas);
    const context = this.canvas.getContext("2d");
    if (!context) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u0442\u044C 2D-\u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442");
    this.ctx = context;
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.host);
    this.handleResize();
    this.bindEvents();
    this.scheduleRender();
  }
  setPaused(paused) {
    this.paused = paused;
    if (paused) {
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.lastTime = 0;
    } else {
      this.render();
      this.scheduleRender();
    }
  }
  requestRender() {
    this.scheduleRender();
  }
  destroy() {
    if (this.highlightTimer !== null) {
      window.clearTimeout(this.highlightTimer);
      this.highlightTimer = null;
    }
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.resizeObserver.disconnect();
    this.canvas.remove();
  }
  setLinkMode(active) {
    this.linkModeActive = active;
    if (!active) {
      this.pendingLinkFromId = null;
    }
    this.scheduleRender();
  }
  isLinkMode() {
    return this.linkModeActive;
  }
  setDropZoneElements(trashEl, outsideEl, topIslandEl) {
    this.trashZoneEl = trashEl;
    this.outsideZoneEl = outsideEl;
    this.topIslandEl = topIslandEl;
  }
  isPointInsideElement(el, clientX, clientY, pad = 10) {
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return false;
    return clientX >= rect.left - pad && clientX <= rect.right + pad && clientY >= rect.top - pad && clientY <= rect.bottom + pad;
  }
  findBubbleDropTarget(wx, wy, dragged) {
    for (let i = this.nodes.length - 1; i >= 0; i--) {
      const candidate = this.nodes[i];
      if (!candidate || candidate === dragged) continue;
      if (candidate.kind !== "topic" && candidate.kind !== "folder") continue;
      const dx = wx - candidate.x;
      const dy = wy - candidate.y;
      const catchRadius = candidate.radius + 14;
      if (dx * dx + dy * dy <= catchRadius * catchRadius) {
        return candidate;
      }
    }
    return null;
  }
  resolveNoteDropTarget(clientX, clientY, worldX, worldY, dragged) {
    if (this.isPointInsideElement(this.outsideZoneEl, clientX, clientY, 12)) {
      return {
        target: { kind: "outside", topicPath: "", label: "\u0412\u043D\u0435 \u0442\u0435\u043C (Outside)" },
        bubble: null
      };
    }
    if (this.topIslandEl && this.isPointInsideElement(this.topIslandEl, clientX, clientY, 8)) {
      const crumbs = Array.from(this.topIslandEl.querySelectorAll("[data-drop-topic]"));
      for (const crumb of crumbs) {
        if (this.isPointInsideElement(crumb, clientX, clientY, 4)) {
          const tp = crumb.dataset.dropTopic ?? "";
          const lbl = crumb.dataset.dropLabel ?? (tp || "\u0412\u043D\u0435 \u0442\u0435\u043C");
          return {
            target: { kind: "crumb", topicPath: tp, label: lbl },
            bubble: null
          };
        }
      }
    }
    const bubble = this.findBubbleDropTarget(worldX, worldY, dragged);
    if (bubble) {
      return {
        target: {
          kind: "bubble",
          topicPath: bubble.targetValue,
          label: bubble.label
        },
        bubble
      };
    }
    return { target: null, bubble: null };
  }
  setResourcePathResolver(resolver) {
    this.resolveResourcePath = resolver;
  }
  resetCamera() {
    this.targetCamX = 0;
    this.targetCamY = 0;
    this.targetCamZoom = 1;
    this.scheduleRender();
  }
  focusNote(notePath) {
    const target = this.nodes.find((n) => n.kind === "note" && n.note?.path === notePath);
    if (!target) {
      this.resetCamera();
      return;
    }
    this.targetCamX = target.x;
    this.targetCamY = target.y;
    this.targetCamZoom = 1;
    this.highlightedNodeId = target.id;
    if (this.highlightTimer !== null) {
      window.clearTimeout(this.highlightTimer);
    }
    this.highlightTimer = window.setTimeout(() => {
      this.highlightTimer = null;
      if (this.highlightedNodeId === target.id) {
        this.highlightedNodeId = null;
        this.scheduleRender();
      }
    }, 1500);
    this.scheduleRender();
  }
  setData(notes, virtualTopics, level, savedPositions, links, clusterNames, noteStyles = {}, bubbleStyles = {}) {
    this.savedPositions = savedPositions;
    this.links = links;
    this.clusterNames = clusterNames;
    this.noteStyles = noteStyles;
    this.bubbleStyles = bubbleStyles;
    this.bubbleTextCache.clear();
    this.cardLayoutCache.clear();
    const nextNodes = [];
    if (level.program === null) {
      const progMap = /* @__PURE__ */ new Map();
      const noProg = [];
      for (const n of notes) {
        if (!n.programs.length) {
          noProg.push(n);
        } else {
          for (const p of n.programs) {
            const arr = progMap.get(p) || [];
            arr.push(n);
            progMap.set(p, arr);
          }
        }
      }
      for (const vt of virtualTopics) {
        if (vt.program && !progMap.has(vt.program)) {
          progMap.set(vt.program, []);
        }
      }
      const entries = Array.from(progMap.entries()).sort(
        (a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], "ru")
      );
      entries.forEach(([prog, pNotes], idx) => {
        const id = `prog::${prog}`;
        const radius = this.calcBubbleRadius(pNotes.length, 48, 78);
        const pos = this.getInitialPos(id, idx, entries.length + (noProg.length ? 1 : 0), 175);
        const tCount = /* @__PURE__ */ new Map();
        for (const n of pNotes) {
          for (const t of n.topics) tCount.set(t, (tCount.get(t) || 0) + 1);
        }
        const topTopics = Array.from(tCount.entries()).sort((a, b) => b[1] - a[1]).slice(0, 2).map((x) => x[0]);
        nextNodes.push(this.createNode({
          id,
          kind: "program",
          label: prog,
          subLabel: `${pNotes.length} \u0437\u0430\u043C.`,
          detailLine: topTopics.join(" \xB7 "),
          count: pNotes.length,
          color: getProgramColor(prog),
          radius,
          x: pos.x,
          y: pos.y,
          phase: idx * 1.37,
          targetValue: prog
        }));
      });
      if (noProg.length > 0) {
        const id = "prog::__none__";
        const idx = entries.length;
        const radius = this.calcBubbleRadius(noProg.length, 44, 68);
        const pos = this.getInitialPos(id, idx, entries.length + 1, 185);
        nextNodes.push(this.createNode({
          id,
          kind: "program",
          label: "\u0412\u043D\u0435 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C",
          subLabel: `${noProg.length} \u0437\u0430\u043C.`,
          detailLine: "\u0431\u0435\u0437 \u0441\u043E\u0444\u0442\u0430",
          count: noProg.length,
          color: "#7f849c",
          radius,
          x: pos.x,
          y: pos.y,
          phase: idx * 1.37,
          targetValue: "__none__"
        }));
      }
    } else if (!level.topicPath) {
      const prog = level.program;
      const progColor = prog === "__none__" ? "#7f849c" : getProgramColor(prog);
      const progNotes = notes.filter(
        (n) => prog === "__none__" ? n.programs.length === 0 : n.programs.includes(prog)
      );
      const topicMap = /* @__PURE__ */ new Map();
      const untaggedNotes = [];
      for (const n of progNotes) {
        if (!n.topics.length) {
          untaggedNotes.push(n);
        } else {
          for (const t of n.topics) {
            const arr = topicMap.get(t) || [];
            arr.push(n);
            topicMap.set(t, arr);
          }
        }
      }
      for (const vt of virtualTopics) {
        if (vt.program === prog || vt.program === "") {
          const root = topicParts(vt.topicPath)[0];
          if (root && !topicMap.has(root)) {
            topicMap.set(root, []);
          }
        }
      }
      const topicEntries = Array.from(topicMap.entries()).sort(
        (a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], "ru")
      );
      topicEntries.forEach(([topicName, tNotes], idx) => {
        const id = `topic::${prog}::${topicName}`;
        const radius = this.calcBubbleRadius(tNotes.length, 46, 76);
        const pos = this.getInitialPos(id, idx, topicEntries.length, 165);
        const subFolders = /* @__PURE__ */ new Set();
        for (const n of tNotes) {
          for (const tp of n.topicPaths) {
            if (tp.startsWith(topicName + "/")) {
              const sub = topicParts(tp)[1];
              if (sub) subFolders.add(sub);
            }
          }
        }
        const subList = Array.from(subFolders).slice(0, 2);
        nextNodes.push(this.createNode({
          id,
          kind: "topic",
          label: topicName,
          subLabel: `${tNotes.length} \u0437\u0430\u043C.`,
          detailLine: subList.join(", "),
          count: tNotes.length,
          color: getTopicAccentColor(progColor, topicName),
          radius,
          x: pos.x,
          y: pos.y,
          phase: idx * 1.15,
          targetValue: topicName
        }));
      });
      untaggedNotes.forEach((note, idx) => {
        const id = `note::${prog}::root::${note.path}`;
        const pos = this.getInitialPos(id, idx, untaggedNotes.length, 290);
        nextNodes.push(this.createNode({
          id,
          kind: "note",
          label: note.title,
          subLabel: "\u0431\u0435\u0437 \u0442\u0435\u043C\u044B",
          detailLine: "",
          count: 1,
          color: "#d85b57",
          radius: 54,
          x: pos.x,
          y: pos.y,
          phase: idx * 0.9,
          targetValue: note.path,
          note
        }));
      });
    } else {
      const prog = level.program;
      const currentPrefix = level.topicPath;
      const prefixDepth = topicParts(currentPrefix).length;
      const progColor = prog === "__none__" ? "#7f849c" : getProgramColor(prog);
      const progNotes = notes.filter(
        (n) => prog === "__none__" ? n.programs.length === 0 : n.programs.includes(prog)
      );
      const subFolders = /* @__PURE__ */ new Map();
      const directNotes = /* @__PURE__ */ new Map();
      for (const n of progNotes) {
        for (const tp of n.topicPaths) {
          if (tp === currentPrefix) {
            directNotes.set(n.path, n);
          } else if (tp.startsWith(currentPrefix + "/")) {
            const parts = topicParts(tp);
            const childName = parts[prefixDepth];
            if (childName) {
              const set = subFolders.get(childName) || /* @__PURE__ */ new Set();
              set.add(n);
              subFolders.set(childName, set);
            }
          }
        }
      }
      for (const vt of virtualTopics) {
        if (vt.program === prog || vt.program === "") {
          if (vt.topicPath.startsWith(currentPrefix + "/")) {
            const parts = topicParts(vt.topicPath);
            const childName = parts[prefixDepth];
            if (childName && !subFolders.has(childName)) {
              subFolders.set(childName, /* @__PURE__ */ new Set());
            }
          }
        }
      }
      const folderEntries = Array.from(subFolders.entries()).sort(
        (a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0], "ru")
      );
      folderEntries.forEach(([folderName, fNotes], idx) => {
        const fullPath = `${currentPrefix}/${folderName}`;
        const id = `folder::${prog}::${fullPath}`;
        const radius = this.calcBubbleRadius(fNotes.size, 44, 70);
        const pos = this.getInitialPos(id, idx, folderEntries.length, 150);
        nextNodes.push(this.createNode({
          id,
          kind: "folder",
          label: folderName,
          subLabel: `${fNotes.size} \u0437\u0430\u043C.`,
          detailLine: "\u043F\u0430\u043F\u043A\u0430",
          count: fNotes.size,
          color: getTopicAccentColor(progColor, fullPath),
          radius,
          x: pos.x,
          y: pos.y,
          phase: idx * 1.25,
          targetValue: fullPath
        }));
      });
      const directList = Array.from(directNotes.values()).sort((a, b) => b.mtime - a.mtime);
      const noteRingRadius = folderEntries.length > 0 ? 275 : 175;
      directList.forEach((note, idx) => {
        const id = `note::${prog}::${currentPrefix}::${note.path}`;
        const pos = this.getInitialPos(id, idx, directList.length, noteRingRadius);
        nextNodes.push(this.createNode({
          id,
          kind: "note",
          label: note.title,
          subLabel: "",
          detailLine: "",
          count: 1,
          color: note.pinned ? "#e5a158" : progColor,
          radius: 54,
          x: pos.x,
          y: pos.y,
          phase: idx * 0.85,
          targetValue: note.path,
          note
        }));
      });
    }
    const prevMap = new Map(this.nodes.map((n) => [n.id, n]));
    for (const node of nextNodes) {
      const existing = prevMap.get(node.id);
      if (existing) {
        node.x = existing.x;
        node.y = existing.y;
        node.vx = existing.vx;
        node.vy = existing.vy;
      }
    }
    this.nodes = nextNodes;
    this.resolveAllOverlaps();
    this.recomputeClusters();
    this.scheduleRender();
  }
  createNode(base) {
    return {
      ...base,
      vx: 0,
      vy: 0,
      anchorX: base.x,
      anchorY: base.y
    };
  }
  calcBubbleRadius(count, minR, maxR) {
    if (count <= 0) return minR;
    const scaled = minR + Math.sqrt(count) * 7.2;
    return Math.min(maxR, Math.max(minR, scaled));
  }
  getInitialPos(id, index, total, ringRadius) {
    const saved = this.savedPositions[id];
    if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
      return { x: saved.x, y: saved.y };
    }
    if (total <= 1) return { x: 0, y: 0 };
    if (total > 7) {
      const innerCount = Math.min(6, Math.floor(total / 2));
      if (index < innerCount) {
        const angle3 = index / innerCount * Math.PI * 2 - Math.PI / 2;
        const r3 = Math.max(ringRadius, 175);
        return { x: Math.cos(angle3) * r3, y: Math.sin(angle3) * r3 };
      }
      const outerIdx = index - innerCount;
      const outerCount = total - innerCount;
      const angle2 = outerIdx / outerCount * Math.PI * 2 - Math.PI / 2 + Math.PI / outerCount;
      const r2 = Math.max(ringRadius * 2.15, 340);
      return { x: Math.cos(angle2) * r2, y: Math.sin(angle2) * r2 };
    }
    const angle = index / total * Math.PI * 2 - Math.PI / 2;
    const r = Math.max(ringRadius, total * 28);
    return {
      x: Math.cos(angle) * r,
      y: Math.sin(angle) * r
    };
  }
  getNodeBoundsHalf(node) {
    if (node.kind === "note") {
      let hh = this.noteHalfHeights.get(node.id);
      if (hh === void 0) {
        this.ctx.font = `500 13.5px ${this.uiFontFamily}`;
        const maxTextW = 248 - 66;
        const lines = this.wrapLines(this.ctx, node.label, maxTextW);
        const h = Math.max(52, lines.length * 17 + 20);
        hh = h / 2;
        this.noteHalfHeights.set(node.id, hh);
      }
      return { hw: 124, hh, isRect: true };
    }
    return { hw: node.radius, hh: node.radius, isRect: false };
  }
  computeSeparationVector(a, b, gap = 22) {
    const ba = this.getNodeBoundsHalf(a);
    const bb = this.getNodeBoundsHalf(b);
    if (!ba.isRect && !bb.isRect) {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      const minDist = a.radius + b.radius + gap;
      if (dist >= minDist) return null;
      const overlap = minDist - dist;
      if (dist < 1e-3) return { dx: overlap, dy: 0 };
      return { dx: dx / dist * overlap, dy: dy / dist * overlap };
    }
    const ox = ba.hw + bb.hw + gap - Math.abs(b.x - a.x);
    const oy = ba.hh + bb.hh + gap - Math.abs(b.y - a.y);
    if (ox <= 0 || oy <= 0) return null;
    if (ox < oy) {
      const sign2 = b.x >= a.x ? 1 : -1;
      return { dx: sign2 * ox, dy: 0 };
    }
    const sign = b.y >= a.y ? 1 : -1;
    return { dx: 0, dy: sign * oy };
  }
  resolveAllOverlaps() {
    const n = this.nodes.length;
    if (n < 2) return;
    for (let iter = 0; iter < 40; iter++) {
      let moved = false;
      for (let i = 0; i < n; i++) {
        const a = this.nodes[i];
        for (let j = i + 1; j < n; j++) {
          const b = this.nodes[j];
          const sep = this.computeSeparationVector(a, b, 22);
          if (!sep) continue;
          a.x -= sep.dx * 0.5;
          a.y -= sep.dy * 0.5;
          b.x += sep.dx * 0.5;
          b.y += sep.dy * 0.5;
          moved = true;
        }
      }
      if (!moved) break;
    }
    for (const node of this.nodes) {
      node.anchorX = node.x;
      node.anchorY = node.y;
    }
  }
  snapNodeToSafeZone(target) {
    for (let iter = 0; iter < 24; iter++) {
      let moved = false;
      for (const other of this.nodes) {
        if (other === target) continue;
        const sep = this.computeSeparationVector(other, target, 22);
        if (!sep) continue;
        target.x += sep.dx;
        target.y += sep.dy;
        moved = true;
      }
      if (!moved) break;
    }
    target.anchorX = target.x;
    target.anchorY = target.y;
  }
  /**
   * Вычисляет связные компоненты (кластеры) из сцепленных пузырей
   */
  recomputeClusters() {
    const nodeMap = new Map(this.nodes.map((n) => [n.id, n]));
    const adj = /* @__PURE__ */ new Map();
    for (const n of this.nodes) {
      adj.set(n.id, /* @__PURE__ */ new Set());
    }
    for (const link of this.links) {
      if (nodeMap.has(link.from) && nodeMap.has(link.to) && link.from !== link.to) {
        adj.get(link.from).add(link.to);
        adj.get(link.to).add(link.from);
      }
    }
    const prevByKey = new Map(this.clusters.map((c) => [c.key, c]));
    const visited = /* @__PURE__ */ new Set();
    const nextClusters = [];
    let autoIdx = 1;
    for (const n of this.nodes) {
      if (visited.has(n.id)) continue;
      const neighbors = adj.get(n.id);
      if (!neighbors || neighbors.size === 0) continue;
      const comp = [];
      const queue = [n.id];
      visited.add(n.id);
      while (queue.length > 0) {
        const curId = queue.shift();
        const curNode = nodeMap.get(curId);
        if (curNode) comp.push(curNode);
        for (const nxt of adj.get(curId) || []) {
          if (!visited.has(nxt)) {
            visited.add(nxt);
            queue.push(nxt);
          }
        }
      }
      if (comp.length >= 2) {
        const sortedIds = comp.map((c) => c.id).sort();
        const key = sortedIds.join("|");
        const customTitle = this.clusterNames[key];
        const title = customTitle || `\u0411\u043B\u043E\u043A ${autoIdx++}`;
        const prev = prevByKey.get(key);
        nextClusters.push({
          key,
          title,
          nodes: comp,
          headerX: prev?.headerX ?? 0,
          headerY: prev?.headerY ?? 0,
          headerW: prev?.headerW ?? 96,
          headerH: prev?.headerH ?? 24,
          color: comp[0]?.color || "#9c83e8"
        });
      }
    }
    this.clusters = nextClusters;
  }
  handleResize() {
    const rect = this.host.getBoundingClientRect();
    this.width = Math.max(1, rect.width);
    this.height = Math.max(1, rect.height);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cs = getComputedStyle(this.host);
    const computedFont = cs.fontFamily;
    if (computedFont && !computedFont.includes("var(") && computedFont !== this.uiFontFamily) {
      this.uiFontFamily = computedFont;
      this.bubbleTextCache.clear();
      this.cardLayoutCache.clear();
    }
    const pick = (v, fb) => cs.getPropertyValue(v).trim() || fb;
    this.themeColors = {
      surface: pick("--background-secondary", "#1f2128"),
      surfaceHover: pick("--background-modifier-hover", "#282b34"),
      surfaceAlt: pick("--background-primary", "#181a20"),
      border: pick("--background-modifier-border", "rgba(160, 166, 184, 0.22)"),
      borderStrong: pick("--background-modifier-border-hover", "rgba(160, 166, 184, 0.45)"),
      textNormal: pick("--text-normal", "#e6e8ef"),
      textMuted: pick("--text-muted", "#9aa0b2"),
      textFaint: pick("--text-faint", "#6c7285"),
      accent: pick("--interactive-accent", "#7c859e"),
      green: pick("--color-green", "#4aab80"),
      red: pick("--color-red", "#d85b57")
    };
    this.gridPattern = null;
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.scheduleRender();
  }
  screenToWorld(sx, sy) {
    return {
      x: (sx - this.width / 2) / this.camZoom + this.camX,
      y: (sy - this.height / 2) / this.camZoom + this.camY
    };
  }
  worldToScreen(wx, wy) {
    return {
      x: (wx - this.camX) * this.camZoom + this.width / 2,
      y: (wy - this.camY) * this.camZoom + this.height / 2
    };
  }
  hitTest(wx, wy) {
    for (let i = this.nodes.length - 1; i >= 0; i--) {
      const n = this.nodes[i];
      if (!n) continue;
      if (n.kind === "note") {
        const halfH = (this.noteHalfHeights.get(n.id) ?? 26) + 4;
        if (Math.abs(wx - n.x) <= 126 && Math.abs(wy - n.y) <= halfH) {
          return n;
        }
        continue;
      }
      const dx = wx - n.x;
      const dy = wy - n.y;
      if (dx * dx + dy * dy <= n.radius * n.radius) {
        return n;
      }
    }
    return null;
  }
  hitTestClusterHeader(wx, wy) {
    for (let i = this.clusters.length - 1; i >= 0; i--) {
      const c = this.clusters[i];
      if (!c) continue;
      if (wx >= c.headerX && wx <= c.headerX + c.headerW && wy >= c.headerY && wy <= c.headerY + c.headerH) {
        return c;
      }
    }
    return null;
  }
  getLinkPoints(a, b, _seed) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy) || 1e-3;
    const tx = dx / dist;
    const ty = dy / dist;
    const startPad = a.kind === "note" ? 36 : a.radius;
    const endPad = b.kind === "note" ? 36 : b.radius;
    if (dist <= startPad + endPad + 8) {
      return [{ x: a.x, y: a.y }, { x: b.x, y: b.y }];
    }
    return [
      { x: a.x + tx * startPad, y: a.y + ty * startPad },
      { x: b.x - tx * endPad, y: b.y - ty * endPad }
    ];
  }
  hitTestLink(wx, wy) {
    const nodeMap = new Map(this.nodes.map((n) => [n.id, n]));
    for (let i = 0; i < this.links.length; i++) {
      const l = this.links[i];
      if (!l) continue;
      const a = nodeMap.get(l.from);
      const b = nodeMap.get(l.to);
      if (!a || !b) continue;
      const pts = this.getLinkPoints(a, b, i + 1);
      for (let p = 0; p < pts.length - 1; p++) {
        const p0 = pts[p];
        const p1 = pts[p + 1];
        if (this.pointToSegmentDist(wx, wy, p0.x, p0.y, p1.x, p1.y) <= 10) {
          return i;
        }
      }
    }
    return -1;
  }
  pointToSegmentDist(px, py, x1, y1, x2, y2) {
    const l2 = (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1);
    if (l2 === 0) return Math.hypot(px - x1, py - y1);
    let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (x1 + t * (x2 - x1)), py - (y1 + t * (y2 - y1)));
  }
  bindEvents() {
    this.canvas.addEventListener("contextmenu", (e) => e.preventDefault());
    this.canvas.addEventListener("pointerdown", (e) => {
      this.canvas.setPointerCapture(e.pointerId);
      const rect = this.canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      this.activePointerId = e.pointerId;
      this.lastPointerPos = { x: sx, y: sy };
      this.pointerDownPos = { x: sx, y: sy };
      this.pointerDownTime = performance.now();
      const world = this.screenToWorld(sx, sy);
      const hit = this.hitTest(world.x, world.y);
      const isLinkGesture = e.button === 2 || e.shiftKey || this.linkModeActive;
      if (hit && isLinkGesture) {
        if (this.linkModeActive) {
          if (!this.pendingLinkFromId) {
            this.pendingLinkFromId = hit.id;
            this.scheduleRender();
            return;
          } else if (this.pendingLinkFromId !== hit.id) {
            this.callbacks.onToggleLink(this.pendingLinkFromId, hit.id);
            this.pendingLinkFromId = null;
            this.scheduleRender();
            return;
          }
        }
        this.dragMode = "link";
        this.linkSourceNode = hit;
        this.linkPointerWorld = { x: world.x, y: world.y };
        this.scheduleRender();
        return;
      }
      if (e.button !== 0) return;
      const hitCluster = this.hitTestClusterHeader(world.x, world.y);
      if (hitCluster) {
        this.dragMode = "cluster";
        this.draggedCluster = hitCluster;
        this.dragOffset = { x: world.x, y: world.y };
        this.scheduleRender();
        return;
      }
      if (hit) {
        this.dragMode = "bubble";
        this.draggedNode = hit;
        this.dragOffset = { x: world.x - hit.x, y: world.y - hit.y };
        this.scheduleRender();
        return;
      }
      const linkIdx = this.hitTestLink(world.x, world.y);
      if (linkIdx !== -1) {
        const l = this.links[linkIdx];
        if (l) {
          this.callbacks.onToggleLink(l.from, l.to);
          return;
        }
      }
      this.dragMode = "pan";
      this.draggedNode = null;
    });
    this.canvas.addEventListener("pointermove", (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const world = this.screenToWorld(sx, sy);
      let needsRender = false;
      if (e.pointerId === this.activePointerId) {
        const prev = this.lastPointerPos;
        this.lastPointerPos = { x: sx, y: sy };
        if (this.dragMode === "pan") {
          const dx = (sx - prev.x) / this.camZoom;
          const dy = (sy - prev.y) / this.camZoom;
          this.camX -= dx;
          this.camY -= dy;
          this.targetCamX = this.camX;
          this.targetCamY = this.camY;
          needsRender = true;
        } else if (this.dragMode === "bubble" && this.draggedNode) {
          this.draggedNode.x = world.x - this.dragOffset.x;
          this.draggedNode.y = world.y - this.dragOffset.y;
          this.draggedNode.anchorX = this.draggedNode.x;
          this.draggedNode.anchorY = this.draggedNode.y;
          this.draggedNode.vx = 0;
          this.draggedNode.vy = 0;
          const canTrash = this.draggedNode.kind === "topic" || this.draggedNode.kind === "folder" || this.draggedNode.kind === "note";
          const overTrash = canTrash && this.isPointInsideElement(this.trashZoneEl, e.clientX, e.clientY, 12);
          this.isOverTrash = overTrash;
          if (!overTrash && this.draggedNode.kind === "note") {
            const resolved = this.resolveNoteDropTarget(
              e.clientX,
              e.clientY,
              world.x,
              world.y,
              this.draggedNode
            );
            this.activeDropTarget = resolved.target;
            this.dropHoverBubble = resolved.bubble;
          } else {
            this.activeDropTarget = null;
            this.dropHoverBubble = null;
          }
          this.callbacks.onDragStateChange(
            canTrash ? this.draggedNode : null,
            overTrash,
            this.activeDropTarget
          );
          needsRender = true;
        } else if (this.dragMode === "cluster" && this.draggedCluster) {
          const dx = world.x - this.dragOffset.x;
          const dy = world.y - this.dragOffset.y;
          this.dragOffset = { x: world.x, y: world.y };
          for (const member of this.draggedCluster.nodes) {
            member.x += dx;
            member.y += dy;
            member.anchorX += dx;
            member.anchorY += dy;
            member.vx = 0;
            member.vy = 0;
          }
          needsRender = true;
        } else if (this.dragMode === "link") {
          this.linkPointerWorld = { x: world.x, y: world.y };
          needsRender = true;
        }
      }
      const nextHover = this.hitTest(world.x, world.y);
      const nextHoverLink = nextHover ? -1 : this.hitTestLink(world.x, world.y);
      if (nextHover !== this.hoveredNode || nextHoverLink !== this.hoveredLinkIndex) {
        this.hoveredNode = nextHover;
        this.hoveredLinkIndex = nextHoverLink;
        needsRender = true;
      }
      const hitHeader = this.hitTestClusterHeader(world.x, world.y);
      if (this.dragMode === "link") {
        this.canvas.style.cursor = "crosshair";
      } else if (this.dragMode !== "none") {
        this.canvas.style.cursor = "grabbing";
      } else if (this.hoveredNode || hitHeader || this.hoveredLinkIndex !== -1) {
        this.canvas.style.cursor = "pointer";
      } else {
        this.canvas.style.cursor = "grab";
      }
      if (needsRender) this.scheduleRender();
    });
    this.canvas.addEventListener("pointerleave", () => {
      if (this.dragMode === "none" && (this.hoveredNode !== null || this.hoveredLinkIndex !== -1)) {
        this.hoveredNode = null;
        this.hoveredLinkIndex = -1;
        this.scheduleRender();
      }
    });
    const endPointer = (e) => {
      if (e.pointerId !== this.activePointerId) return;
      const rect = this.canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const movedDist = Math.hypot(sx - this.pointerDownPos.x, sy - this.pointerDownPos.y);
      const elapsed = performance.now() - this.pointerDownTime;
      const world = this.screenToWorld(sx, sy);
      if (this.dragMode === "link" && this.linkSourceNode) {
        if (movedDist < 7 && elapsed < 450 && e.button === 2) {
          if (this.linkSourceNode.kind === "note" && this.linkSourceNode.note) {
            this.callbacks.onStyleNote(this.linkSourceNode.note, e.clientX, e.clientY);
          } else {
            this.callbacks.onStyleBubble(this.linkSourceNode, e.clientX, e.clientY);
          }
        } else {
          const targetNode = this.hitTest(world.x, world.y);
          if (targetNode && targetNode.id !== this.linkSourceNode.id) {
            this.callbacks.onToggleLink(this.linkSourceNode.id, targetNode.id);
          }
        }
      } else if (this.dragMode === "cluster" && this.draggedCluster) {
        if (movedDist < 7 && elapsed < 450) {
          this.callbacks.onRenameCluster(this.draggedCluster.key, this.draggedCluster.title);
        } else if (movedDist >= 7) {
          for (const member of this.draggedCluster.nodes) {
            this.callbacks.onSavePosition(member.id, Math.round(member.anchorX), Math.round(member.anchorY));
          }
        }
      } else if (this.dragMode === "bubble" && this.draggedNode) {
        const droppedNode = this.draggedNode;
        const wasOverTrash = this.isOverTrash;
        const dropTarget = this.activeDropTarget;
        this.isOverTrash = false;
        this.activeDropTarget = null;
        this.dropHoverBubble = null;
        this.callbacks.onDragStateChange(null, false, null);
        if (wasOverTrash && movedDist >= 7) {
          this.callbacks.onDropToTrash(droppedNode);
        } else if (dropTarget && droppedNode.kind === "note" && droppedNode.note && movedDist >= 7) {
          this.callbacks.onMoveNoteToTopic(droppedNode.note, dropTarget.topicPath);
        } else if (movedDist < 7 && elapsed < CLICK_MAX_DURATION_MS) {
          if (droppedNode.kind === "program") {
            this.callbacks.onNavigate({ program: droppedNode.targetValue, topicPath: "" });
          } else if (droppedNode.kind === "topic" || droppedNode.kind === "folder") {
            this.callbacks.onNavigate({ program: null, topicPath: droppedNode.targetValue });
          } else if (droppedNode.kind === "note" && droppedNode.note) {
            this.callbacks.onInspectNote(droppedNode.note);
          }
        } else if (movedDist >= 7) {
          this.snapNodeToSafeZone(droppedNode);
          this.callbacks.onSavePosition(
            droppedNode.id,
            Math.round(droppedNode.anchorX),
            Math.round(droppedNode.anchorY)
          );
        }
      }
      this.activePointerId = null;
      this.dragMode = "none";
      this.draggedNode = null;
      this.draggedCluster = null;
      this.linkSourceNode = null;
      this.scheduleRender();
    };
    this.canvas.addEventListener("pointerup", endPointer);
    this.canvas.addEventListener("pointercancel", endPointer);
    this.canvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const rect = this.canvas.getBoundingClientRect();
        const sx = e.clientX - rect.left;
        const sy = e.clientY - rect.top;
        const before = this.screenToWorld(sx, sy);
        const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;
        const nextZoom = Math.min(2.6, Math.max(0.4, this.targetCamZoom * zoomFactor));
        this.targetCamZoom = nextZoom;
        this.camZoom = nextZoom;
        const after = this.screenToWorld(sx, sy);
        this.camX += before.x - after.x;
        this.camY += before.y - after.y;
        this.targetCamX = this.camX;
        this.targetCamY = this.camY;
        this.scheduleRender();
      },
      { passive: false }
    );
  }
  scheduleRender() {
    if (this.paused || this.rafId !== null) return;
    this.rafId = requestAnimationFrame((now) => {
      this.rafId = null;
      if (this.paused || document.hidden || this.host.offsetParent === null) {
        this.lastTime = 0;
        return;
      }
      const dt = this.lastTime > 0 ? Math.min(0.033, Math.max(1e-3, (now - this.lastTime) / 1e3)) : 0.016;
      this.lastTime = now;
      const stillAnimating = this.stepCamera(dt);
      this.render();
      if (stillAnimating) {
        this.scheduleRender();
      } else {
        this.lastTime = 0;
      }
    });
  }
  stepCamera(dt) {
    const dx = this.targetCamX - this.camX;
    const dy = this.targetCamY - this.camY;
    const dz = this.targetCamZoom - this.camZoom;
    if (Math.abs(dx) <= 0.15 && Math.abs(dy) <= 0.15 && Math.abs(dz) <= 15e-4) {
      this.camX = this.targetCamX;
      this.camY = this.targetCamY;
      this.camZoom = this.targetCamZoom;
      return false;
    }
    const camLerp = 1 - Math.pow(1e-3, dt);
    this.camX += dx * camLerp;
    this.camY += dy * camLerp;
    this.camZoom += dz * camLerp;
    return true;
  }
  render() {
    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.clearRect(0, 0, this.width, this.height);
    this.drawGrid(ctx);
    ctx.translate(this.width / 2, this.height / 2);
    ctx.scale(this.camZoom, this.camZoom);
    ctx.translate(-this.camX, -this.camY);
    for (const cluster of this.clusters) {
      this.drawClusterBox(ctx, cluster);
    }
    this.drawLinks(ctx);
    for (const node of this.nodes) {
      if (node.kind === "note") {
        this.drawNoteCard(ctx, node);
      } else {
        this.drawBubble(ctx, node);
      }
    }
    ctx.restore();
  }
  drawGrid(ctx) {
    const step = 44 * this.camZoom;
    if (step < 12) return;
    const tileStep = Math.max(12, Math.round(step));
    if (!this.gridPattern || Math.abs(tileStep - this.gridPatternStep) >= 1) {
      const tile = document.createElement("canvas");
      tile.width = tileStep;
      tile.height = tileStep;
      const tCtx = tile.getContext("2d");
      if (tCtx) {
        tCtx.fillStyle = "rgba(155, 160, 180, 0.14)";
        tCtx.beginPath();
        tCtx.arc(1.5, 1.5, 1.2, 0, Math.PI * 2);
        tCtx.fill();
        this.gridPattern = ctx.createPattern(tile, "repeat");
        this.gridPatternStep = tileStep;
      }
    }
    if (!this.gridPattern) return;
    const offsetX = ((-this.camX * this.camZoom + this.width / 2) % tileStep + tileStep) % tileStep;
    const offsetY = ((-this.camY * this.camZoom + this.height / 2) % tileStep + tileStep) % tileStep;
    ctx.save();
    ctx.translate(offsetX - 1.5, offsetY - 1.5);
    ctx.fillStyle = this.gridPattern;
    ctx.fillRect(-tileStep, -tileStep, this.width + tileStep * 2, this.height + tileStep * 2);
    ctx.restore();
  }
  drawClusterBox(ctx, cluster) {
    if (cluster.nodes.length === 0) return;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const m of cluster.nodes) {
      const rx = m.kind === "note" ? 132 : m.radius + 12;
      const ry = m.kind === "note" ? (this.noteHalfHeights.get(m.id) ?? 28) + 12 : m.radius + 12;
      if (m.x - rx < minX) minX = m.x - rx;
      if (m.y - ry < minY) minY = m.y - ry;
      if (m.x + rx > maxX) maxX = m.x + rx;
      if (m.y + ry > maxY) maxY = m.y + ry;
    }
    const pad = 22;
    const bx = minX - pad;
    const by = minY - pad - 6;
    const bw = maxX - minX + pad * 2;
    const bh = maxY - minY + pad * 2 + 6;
    const cx = bx + bw / 2;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 18);
    ctx.globalAlpha = 0.45;
    ctx.fillStyle = this.themeColors.surface;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 1;
    ctx.strokeStyle = this.themeColors.border;
    ctx.stroke();
    ctx.font = `600 12px ${this.uiFontFamily}`;
    const labelW = Math.max(76, ctx.measureText(cluster.title).width + 24);
    const labelH = 24;
    const hx = cx - labelW / 2;
    const hy = by - labelH / 2;
    cluster.headerX = hx;
    cluster.headerY = hy;
    cluster.headerW = labelW;
    cluster.headerH = labelH;
    ctx.beginPath();
    ctx.roundRect(hx, hy, labelW, labelH, 12);
    ctx.fillStyle = this.themeColors.surface;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = this.themeColors.borderStrong;
    ctx.stroke();
    ctx.fillStyle = this.themeColors.textNormal;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(cluster.title, cx, hy + labelH / 2);
    ctx.restore();
  }
  drawLinks(ctx) {
    const nodeMap = new Map(this.nodes.map((n) => [n.id, n]));
    for (let i = 0; i < this.links.length; i++) {
      const l = this.links[i];
      if (!l) continue;
      const a = nodeMap.get(l.from);
      const b = nodeMap.get(l.to);
      if (!a || !b) continue;
      const pts = this.getLinkPoints(a, b, i + 1);
      if (pts.length < 2) continue;
      const isHovered = i === this.hoveredLinkIndex;
      const first = pts[0];
      const last = pts[pts.length - 1];
      ctx.save();
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(first.x, first.y);
      ctx.lineTo(last.x, last.y);
      if (isHovered) {
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = this.themeColors.red;
      } else {
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = this.themeColors.borderStrong;
      }
      ctx.stroke();
      ctx.restore();
    }
    if (this.dragMode === "link" && this.linkSourceNode) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(this.linkSourceNode.x, this.linkSourceNode.y);
      ctx.lineTo(this.linkPointerWorld.x, this.linkPointerWorld.y);
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = this.themeColors.accent;
      ctx.stroke();
      ctx.restore();
    }
  }
  drawBubble(ctx, node) {
    const isPendingSource = this.pendingLinkFromId === node.id;
    const isDropCatch = this.dropHoverBubble === node;
    const isHover = this.hoveredNode === node || this.draggedNode === node || isPendingSource || isDropCatch;
    const r = node.radius;
    const bStyle = this.bubbleStyles[node.id];
    const logoImg = bStyle?.iconImage ? this.getCachedIconImage(bStyle.iconImage) : null;
    const hasLogoImg = Boolean(logoImg && logoImg.complete && logoImg.naturalWidth > 0);
    ctx.save();
    if (isHover || isDropCatch) {
      ctx.beginPath();
      ctx.arc(node.x, node.y, r + 3.5, 0, Math.PI * 2);
      ctx.strokeStyle = isDropCatch ? this.themeColors.green : this.themeColors.borderStrong;
      ctx.globalAlpha = 0.25;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.beginPath();
    ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
    ctx.fillStyle = isHover ? this.themeColors.surfaceHover : this.themeColors.surface;
    ctx.fill();
    if (hasLogoImg && logoImg) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(node.x, node.y, Math.max(1, r - 0.5), 0, Math.PI * 2);
      ctx.clip();
      const iw = logoImg.naturalWidth;
      const ih = logoImg.naturalHeight;
      const fit = bStyle?.fit ?? "logo";
      if (fit === "cover") {
        const diam = r * 2;
        const scale = Math.max(diam / iw, diam / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        ctx.globalAlpha = isHover ? 0.34 : 0.24;
        ctx.drawImage(logoImg, node.x - dw / 2, node.y - dh / 2, dw, dh);
      } else {
        const maxBox = r * 1.28;
        const scale = Math.min(maxBox / iw, maxBox / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        ctx.globalAlpha = isHover ? 0.3 : 0.18;
        ctx.drawImage(logoImg, node.x - dw / 2, node.y - dh / 2, dw, dh);
      }
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
    ctx.lineWidth = isDropCatch ? 2 : isPendingSource ? 2 : isHover ? 1.4 : 1;
    ctx.strokeStyle = isDropCatch ? this.themeColors.green : isPendingSource ? this.themeColors.accent : isHover ? this.themeColors.textMuted : this.themeColors.border;
    ctx.stroke();
    ctx.restore();
    if (isDropCatch) {
      ctx.save();
      const pillText = "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u0441\u044E\u0434\u0430";
      ctx.font = `600 11px ${this.uiFontFamily}`;
      const pw = ctx.measureText(pillText).width + 16;
      const py = node.y - r - 18;
      ctx.beginPath();
      ctx.roundRect(node.x - pw / 2, py - 10, pw, 20, 10);
      ctx.fillStyle = this.themeColors.green;
      ctx.fill();
      ctx.fillStyle = "#141619";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(pillText, node.x, py);
      ctx.restore();
    }
    const hasGlyph = hasLogoImg ? false : this.drawBubbleGlyph(ctx, node, r, isHover);
    let layout = this.bubbleTextCache.get(node.id);
    if (!layout) {
      const maxTextW = node.radius * 1.62;
      let fontSize = node.kind === "program" ? Math.max(15, Math.min(20, Math.round(node.radius * 0.29))) : Math.max(13.5, Math.min(18, Math.round(node.radius * 0.27)));
      const words = node.label.split(/\s+/).filter(Boolean);
      while (fontSize > 9.5) {
        ctx.font = `600 ${fontSize}px ${this.uiFontFamily}`;
        const widestWord = words.reduce((max, w) => Math.max(max, ctx.measureText(w).width), 0);
        if (widestWord <= maxTextW) break;
        fontSize -= 0.5;
      }
      ctx.font = `600 ${fontSize}px ${this.uiFontFamily}`;
      const rawLines = this.wrapLines(ctx, node.label, maxTextW);
      const visible = rawLines.slice(0, 3);
      if (rawLines.length > 3 && visible[2]) {
        visible[2] = this.clipText(ctx, visible[2], maxTextW);
      }
      layout = { fontSize, lines: visible, lineHeight: fontSize + 4 };
      this.bubbleTextCache.set(node.id, layout);
    }
    const textCenterY = hasGlyph ? node.y + Math.round(r * 0.1) : node.y - (node.subLabel ? 5 : 0);
    const startY = textCenterY - (layout.lines.length - 1) * layout.lineHeight / 2;
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (hasLogoImg) {
      ctx.shadowColor = isHover ? this.themeColors.surfaceHover : this.themeColors.surface;
      ctx.shadowBlur = 8;
    }
    ctx.font = `600 ${layout.fontSize}px ${this.uiFontFamily}`;
    ctx.fillStyle = this.themeColors.textNormal;
    for (let i = 0; i < layout.lines.length; i++) {
      ctx.fillText(layout.lines[i], node.x, startY + i * layout.lineHeight);
    }
    if (node.subLabel && layout.lines.length <= 2) {
      ctx.font = `500 11px ${this.uiFontFamily}`;
      ctx.fillStyle = this.themeColors.textMuted;
      ctx.fillText(node.subLabel, node.x, startY + layout.lines.length * layout.lineHeight + 3);
    }
    ctx.restore();
  }
  drawBubbleGlyph(ctx, node, r, isHover) {
    if (node.kind === "program" || node.kind === "note") return false;
    const key = node.label.toLowerCase();
    const gx = node.x;
    const gy = node.y - Math.max(15, Math.round(r * 0.34));
    ctx.save();
    ctx.translate(gx, gy);
    ctx.strokeStyle = isHover ? this.themeColors.textNormal : this.themeColors.textMuted;
    ctx.fillStyle = isHover ? this.themeColors.textNormal : this.themeColors.textMuted;
    ctx.lineWidth = 1.55;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (node.kind === "folder") {
      ctx.beginPath();
      ctx.moveTo(-6.5, -4.5);
      ctx.lineTo(-1.5, -4.5);
      ctx.lineTo(0.5, -2.5);
      ctx.lineTo(6.5, -2.5);
      ctx.lineTo(6.5, 4.5);
      ctx.lineTo(-6.5, 4.5);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
      return true;
    }
    if (key.includes("\u043D\u043E\u0434") || key.includes("node")) {
      ctx.beginPath();
      ctx.moveTo(-4, -3);
      ctx.lineTo(4, 0);
      ctx.lineTo(-3, 4);
      ctx.stroke();
      for (const [cx, cy] of [[-5, -3], [4.5, 0], [-3.5, 4]]) {
        ctx.beginPath();
        ctx.arc(cx, cy, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (key.includes("\u043C\u043E\u0434\u0435\u043B") || key.includes("\u0441\u043A\u0443\u043B\u044C\u043F\u0442") || key.includes("\u043C\u0435\u0448") || key.includes("\u0440\u0435\u0442\u043E\u043F\u043E\u043B")) {
      ctx.beginPath();
      ctx.moveTo(0, -6.5);
      ctx.lineTo(5.8, -3.2);
      ctx.lineTo(5.8, 3.2);
      ctx.lineTo(0, 6.5);
      ctx.lineTo(-5.8, 3.2);
      ctx.lineTo(-5.8, -3.2);
      ctx.closePath();
      ctx.moveTo(-5.8, -3.2);
      ctx.lineTo(0, 0);
      ctx.lineTo(5.8, -3.2);
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 6.5);
      ctx.stroke();
    } else if (key.includes("uv") || key.includes("\u0440\u0430\u0437\u0432\u0451\u0440\u0442") || key.includes("\u0440\u0430\u0437\u0432\u0435\u0440\u0442")) {
      ctx.strokeRect(-5.5, -5.5, 11, 11);
      ctx.beginPath();
      ctx.moveTo(0, -5.5);
      ctx.lineTo(0, 5.5);
      ctx.moveTo(-5.5, 0);
      ctx.lineTo(5.5, 0);
      ctx.stroke();
    } else if (key.includes("\u0442\u0435\u043A\u0441\u0442\u0443\u0440") || key.includes("\u0448\u0435\u0439\u0434\u0435\u0440") || key.includes("\u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B") || key.includes("\u0441\u0442\u0435\u043A\u043B")) {
      ctx.beginPath();
      ctx.arc(-2.5, 0, 4.3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(2.5, 0, 4.3, 0, Math.PI * 2);
      ctx.stroke();
    } else if (key.includes("\u043E\u043A\u0440\u0443\u0436") || key.includes("\u043B\u0430\u043D\u0434\u0448\u0430\u0444\u0442") || key.includes("\u0430\u0442\u043C\u043E\u0441\u0444\u0435\u0440") || key.includes("\u043B\u0443\u0436") || key.includes("\u0432\u043E\u0434") || key.includes("\u0434\u0435\u0440\u0435\u0432")) {
      ctx.beginPath();
      ctx.moveTo(-6.5, 3.5);
      ctx.lineTo(-2, -3.5);
      ctx.lineTo(2, 1.5);
      ctx.lineTo(4, -1.5);
      ctx.lineTo(6.5, 3.5);
      ctx.stroke();
    } else if (key.includes("\u0441\u0432\u0435\u0442") || key.includes("\u0440\u0435\u043D\u0434\u0435\u0440") || key.includes("hdri") || key.includes("\u0433\u043E\u043B\u043E\u0433\u0440\u0430\u043C")) {
      ctx.beginPath();
      ctx.arc(0, 0, 2.8, 0, Math.PI * 2);
      ctx.stroke();
      for (let a = 0; a < 4; a++) {
        const ang = a * Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * 4.8, Math.sin(ang) * 4.8);
        ctx.lineTo(Math.cos(ang) * 6.8, Math.sin(ang) * 6.8);
        ctx.stroke();
      }
    } else if (key.includes("\u0430\u043D\u0438\u043C\u0430\u0446")) {
      ctx.beginPath();
      ctx.moveTo(0, -5.5);
      ctx.lineTo(5.5, 0);
      ctx.lineTo(0, 5.5);
      ctx.lineTo(-5.5, 0);
      ctx.closePath();
      ctx.stroke();
    } else if (key.includes("\u0434\u0435\u043A\u0430\u043B") || key.includes("\u0437\u0430\u043F\u0435\u043A") || key.includes("\u043F\u0430\u0439\u043F\u043B\u0430\u0439\u043D")) {
      ctx.beginPath();
      ctx.moveTo(-6, -1.5);
      ctx.lineTo(0, -5);
      ctx.lineTo(6, -1.5);
      ctx.lineTo(0, 2);
      ctx.closePath();
      ctx.moveTo(-6, 2);
      ctx.lineTo(0, 5.5);
      ctx.lineTo(6, 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }
  wrapLines(ctx, text, maxWidth) {
    const words = text.split(/\s+/).filter(Boolean);
    const lines = [];
    let current = "";
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        if (current) {
          lines.push(current);
          current = "";
        }
        if (ctx.measureText(word).width > maxWidth) {
          let chunk = "";
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) lines.push(chunk);
              chunk = ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }
    if (current) lines.push(current);
    return lines.length ? lines : [text];
  }
  getCachedIconImage(vaultPath) {
    const cached = this.iconImages.get(vaultPath);
    if (cached) return cached;
    if (!this.resolveResourcePath) return null;
    const img = new Image();
    img.onload = () => this.scheduleRender();
    img.src = this.resolveResourcePath(vaultPath);
    this.iconImages.set(vaultPath, img);
    return img;
  }
  drawNoteCard(ctx, node) {
    const isHighlight = this.highlightedNodeId === node.id;
    const isHover = this.hoveredNode === node || this.draggedNode === node;
    const style = node.note ? this.noteStyles[node.note.path] : void 0;
    const w = 248;
    const lineHeight = 17;
    const maxTextW = w - 66;
    ctx.save();
    ctx.font = `500 13.5px ${this.uiFontFamily}`;
    let cardLayout = this.cardLayoutCache.get(node.id);
    if (!cardLayout) {
      const lines2 = this.wrapLines(ctx, node.label, maxTextW);
      const h2 = Math.max(52, lines2.length * lineHeight + 20);
      cardLayout = { lines: lines2, h: h2 };
      this.cardLayoutCache.set(node.id, cardLayout);
      this.noteHalfHeights.set(node.id, h2 / 2);
    }
    const { lines, h } = cardLayout;
    const x = node.x - w / 2;
    const y = node.y - h / 2;
    const rad = 14;
    if (isHighlight || isHover) {
      ctx.beginPath();
      ctx.roundRect(x - 3, y - 3, w + 6, h + 6, rad + 3);
      ctx.strokeStyle = isHighlight ? this.themeColors.accent : this.themeColors.borderStrong;
      ctx.globalAlpha = isHighlight ? 0.45 : 0.25;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, rad);
    ctx.fillStyle = isHover ? this.themeColors.surfaceHover : this.themeColors.surface;
    ctx.fill();
    ctx.lineWidth = isHighlight ? 1.8 : isHover ? 1.4 : 1;
    ctx.strokeStyle = isHighlight ? this.themeColors.accent : isHover ? this.themeColors.textMuted : this.themeColors.border;
    ctx.stroke();
    const iconSize = 32;
    const ix = x + 11;
    const iy = node.y - iconSize / 2;
    ctx.beginPath();
    ctx.roundRect(ix, iy, iconSize, iconSize, 8);
    ctx.fillStyle = this.themeColors.surfaceAlt;
    ctx.fill();
    ctx.lineWidth = 0.8;
    ctx.strokeStyle = this.themeColors.border;
    ctx.stroke();
    const iconImg = style?.iconImage ? this.getCachedIconImage(style.iconImage) : null;
    if (iconImg && iconImg.complete && iconImg.naturalWidth > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(ix + 1, iy + 1, iconSize - 2, iconSize - 2, 7);
      ctx.clip();
      const iw = iconImg.naturalWidth;
      const ih = iconImg.naturalHeight;
      const side = Math.min(iw, ih);
      ctx.drawImage(iconImg, (iw - side) / 2, (ih - side) / 2, side, side, ix + 1, iy + 1, iconSize - 2, iconSize - 2);
      ctx.restore();
    } else if (style?.icon) {
      ctx.font = `16px ${this.uiFontFamily}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(style.icon, ix + iconSize / 2, node.y + 1);
    } else {
      ctx.beginPath();
      ctx.arc(ix + iconSize / 2, node.y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = this.themeColors.textMuted;
      ctx.fill();
    }
    ctx.font = `500 13.5px ${this.uiFontFamily}`;
    ctx.fillStyle = this.themeColors.textNormal;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    const startY = node.y - (lines.length - 1) * lineHeight / 2;
    lines.forEach((line, idx) => {
      ctx.fillText(line, x + 52, startY + idx * lineHeight);
    });
    ctx.restore();
  }
  clipText(ctx, text, maxWidth) {
    if (ctx.measureText(text).width <= maxWidth) return text;
    let clipped = text;
    while (clipped.length > 1 && ctx.measureText(clipped + "\u2026").width > maxWidth) {
      clipped = clipped.slice(0, -1);
    }
    return clipped + "\u2026";
  }
};

// src/inspector/canvasOverlay.ts
var import_obsidian3 = require("obsidian");

// src/inspector/sceneTypes.ts
function createDefaultStyle(accentColor = "#9c83e8") {
  return {
    strokeColor: accentColor,
    backgroundColor: "transparent",
    fillStyle: "solid",
    strokeWidth: 2,
    strokeStyle: "solid",
    roughness: 0,
    opacity: 100,
    roundness: 8,
    fontFamily: "normal",
    fontSize: 20,
    textAlign: "left",
    verticalAlign: "middle",
    startArrowhead: "none",
    endArrowhead: "arrow",
    curved: false,
    elbowed: false
  };
}
function createDefaultAppState(accentColor = "#9c83e8") {
  return {
    scrollX: 0,
    scrollY: 0,
    zoom: 1,
    grid: true,
    gridSize: 24,
    snapToObjects: true,
    keepToolActive: false,
    activeTool: "select",
    currentStyle: createDefaultStyle(accentColor)
  };
}
function createEmptyScene(accentColor = "#9c83e8") {
  return {
    version: 2,
    elements: [],
    appState: createDefaultAppState(accentColor)
  };
}
function cloneSceneElement(el) {
  return {
    ...el,
    points: el.points ? el.points.map((p) => ({ ...p })) : void 0,
    startBinding: el.startBinding ? { ...el.startBinding } : el.startBinding,
    endBinding: el.endBinding ? { ...el.endBinding } : el.endBinding
  };
}
function generateElementId(prefix = "el") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
function hashStringSeed(id) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) || 1;
}

// src/inspector/text.ts
var TEXT_LINE_HEIGHT = 1.3;
var TEXT_FONT_WEIGHT = 500;
var MIN_FONT_SIZE = 8;
var MAX_FONT_SIZE = 300;
var MIN_TEXT_WRAP_WIDTH = 24;
var CONTAINER_TEXT_PADDING = 12;
var FONT_SIZE_PRESETS = { S: 16, M: 20, L: 28, XL: 36 };
function clampFontSize(size) {
  if (!Number.isFinite(size)) return FONT_SIZE_PRESETS.M;
  return Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, size));
}
function getCanvasFontFamily(family) {
  switch (family) {
    case "hand":
      return '"Virgil", "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive, sans-serif';
    case "mono":
      return '"JetBrains Mono", "Cascadia Code", "Fira Code", Consolas, monospace';
    default:
      return '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif';
  }
}
function getTextFont(fontSize, family) {
  return `${TEXT_FONT_WEIGHT} ${clampFontSize(fontSize)}px ${getCanvasFontFamily(family)}`;
}
function isAutoSizeText(el) {
  return el.type === "text" && !el.containerId && el.autoResize === true;
}
function getTextWrapWidth(width) {
  return Math.max(MIN_TEXT_WRAP_WIDTH, width);
}
function wrapMultilineText(ctx, text, maxWidth) {
  const rawLines = text.split(/\r?\n/);
  const out = [];
  if (maxWidth <= 20) return rawLines;
  for (const paragraph of rawLines) {
    if (!paragraph) {
      out.push("");
      continue;
    }
    const words = paragraph.split(/\s+/);
    let currentLine = "";
    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        currentLine = candidate;
      } else {
        if (currentLine) out.push(currentLine);
        if (ctx.measureText(word).width > maxWidth) {
          let chunk = "";
          for (const ch of Array.from(word)) {
            if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
              out.push(chunk);
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          currentLine = chunk;
        } else {
          currentLine = word;
        }
      }
    }
    if (currentLine) out.push(currentLine);
  }
  return out.length > 0 ? out : [""];
}
function measureTextBlock(ctx, text, fontSize, family, wrapWidth = null) {
  const size = clampFontSize(fontSize);
  ctx.font = getTextFont(size, family);
  const lines = wrapWidth === null ? text.split(/\r?\n/) : wrapMultilineText(ctx, text, getTextWrapWidth(wrapWidth));
  let longest = 0;
  for (const line of lines) {
    longest = Math.max(longest, ctx.measureText(line).width);
  }
  const lineHeight = size * TEXT_LINE_HEIGHT;
  return {
    lines,
    width: wrapWidth === null ? longest : getTextWrapWidth(wrapWidth),
    height: lines.length * lineHeight,
    lineHeight,
    fontSize: size
  };
}
var measureContexts = /* @__PURE__ */ new WeakMap();
function getMeasureContext(doc) {
  if (measureContexts.has(doc)) return measureContexts.get(doc) ?? null;
  const ctx = doc.createElement("canvas").getContext("2d");
  measureContexts.set(doc, ctx);
  return ctx;
}
function getTextAnchor(el) {
  return { left: el.x, center: el.x + el.width / 2, right: el.x + el.width };
}
function getAnchoredTextX(anchor, align, width) {
  if (align === "center") return anchor.center - width / 2;
  if (align === "right") return anchor.right - width;
  return anchor.left;
}
function fitTextElementToContent(ctx, el, anchor) {
  if (el.type !== "text" || el.containerId) return;
  const fixedWidth = el.autoResize === true ? null : getTextWrapWidth(el.width);
  const metrics = measureTextBlock(ctx, el.text ?? "", el.fontSize, el.fontFamily, fixedWidth);
  if (fixedWidth === null && anchor) {
    el.x = getAnchoredTextX(anchor, el.textAlign, metrics.width);
  }
  el.width = metrics.width;
  el.height = metrics.height;
}
function getContainerTextBox(container) {
  const pad = container.type === "diamond" ? Math.min(24, container.width * 0.18) : CONTAINER_TEXT_PADDING;
  return {
    x: container.x + pad,
    y: container.y + pad,
    width: Math.max(20, container.width - pad * 2),
    height: Math.max(20, container.height - pad * 2)
  };
}
var CARET_SLACK_PX = 2;
var ARM_DELAY_MS = 80;
var CanvasTextEditor = class {
  constructor(host) {
    this.textarea = null;
    this.options = null;
    this.armTimer = null;
    this.armed = false;
    this.onKeyDown = (event) => {
      if (event.isComposing) return;
      const commit = event.key === "Escape" || event.key === "Enter" && (event.ctrlKey || event.metaKey);
      if (!commit) return;
      event.preventDefault();
      event.stopPropagation();
      this.finish(true, "keyboard");
    };
    this.onBlur = () => {
      const textarea = this.textarea;
      if (!textarea) return;
      if (!this.armed) {
        this.win.setTimeout(() => {
          if (this.textarea === textarea) textarea.focus({ preventScroll: true });
        }, 0);
        return;
      }
      this.finish(true, "blur");
    };
    this.onInput = () => {
      this.applyLayout();
    };
    this.onWheel = (event) => {
      this.options?.onWheel?.(event);
    };
    this.host = host;
  }
  get win() {
    const win = this.host.ownerDocument.defaultView;
    if (!win) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0438\u0442\u044C \u043E\u043A\u043D\u043E \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440\u0430 \u0442\u0435\u043A\u0441\u0442\u0430");
    return win;
  }
  open(options) {
    this.finish(true, "api");
    const doc = this.host.ownerDocument;
    const textarea = doc.createElement("textarea");
    textarea.className = "hub3d-insp-text-overlay";
    textarea.value = options.initialText;
    textarea.rows = 1;
    textarea.spellcheck = false;
    const style = textarea.style;
    style.fontFamily = getCanvasFontFamily(options.fontFamily);
    style.fontWeight = String(TEXT_FONT_WEIGHT);
    style.lineHeight = String(TEXT_LINE_HEIGHT);
    style.textAlign = options.textAlign;
    style.color = options.color;
    style.caretColor = options.color;
    this.textarea = textarea;
    this.options = options;
    this.armed = false;
    textarea.addEventListener("keydown", this.onKeyDown);
    textarea.addEventListener("blur", this.onBlur);
    textarea.addEventListener("input", this.onInput);
    textarea.addEventListener("wheel", this.onWheel, { passive: false });
    this.host.appendChild(textarea);
    this.applyLayout();
    textarea.focus({ preventScroll: true });
    textarea.setSelectionRange(textarea.value.length, textarea.value.length);
    this.armTimer = this.win.setTimeout(() => {
      this.armTimer = null;
      if (this.textarea !== textarea) return;
      this.armed = true;
      if (doc.activeElement !== textarea) textarea.focus({ preventScroll: true });
    }, ARM_DELAY_MS);
    return textarea;
  }
  isOpen() {
    return this.textarea !== null;
  }
  reposition() {
    this.applyLayout();
  }
  close(commit) {
    this.finish(commit, "api");
  }
  applyLayout() {
    const textarea = this.textarea;
    const options = this.options;
    if (!textarea || !options) return;
    const layout = options.computeLayout(textarea.value);
    if (!layout) return;
    const slack = layout.wrap ? 0 : CARET_SLACK_PX;
    const shift = options.textAlign === "right" ? slack : options.textAlign === "center" ? slack / 2 : 0;
    const style = textarea.style;
    style.left = `${layout.left - shift}px`;
    style.top = `${layout.top}px`;
    style.width = `${Math.max(1, layout.width + slack)}px`;
    style.height = `${Math.max(1, layout.height)}px`;
    style.fontSize = `${layout.fontSize}px`;
    style.whiteSpace = layout.wrap ? "pre-wrap" : "pre";
    style.overflowWrap = layout.wrap ? "break-word" : "normal";
    style.transformOrigin = layout.originX !== void 0 && layout.originY !== void 0 ? `${layout.originX + shift}px ${layout.originY}px` : "50% 50%";
    style.transform = layout.angle ? `rotate(${layout.angle}rad)` : "";
    textarea.setAttribute("wrap", layout.wrap ? "soft" : "off");
  }
  finish(commit, reason) {
    const textarea = this.textarea;
    const options = this.options;
    if (!textarea || !options) return;
    const value = textarea.value;
    this.detach();
    if (commit) options.onCommit(value, reason);
  }
  detach() {
    const textarea = this.textarea;
    if (!textarea) return;
    textarea.removeEventListener("keydown", this.onKeyDown);
    textarea.removeEventListener("blur", this.onBlur);
    textarea.removeEventListener("input", this.onInput);
    textarea.removeEventListener("wheel", this.onWheel);
    if (this.armTimer !== null) {
      this.win.clearTimeout(this.armTimer);
      this.armTimer = null;
    }
    textarea.remove();
    this.textarea = null;
    this.options = null;
    this.armed = false;
  }
};

// src/inspector/shapes.ts
var SeededRandom = class {
  constructor(seed) {
    this.state = seed || 1;
  }
  next() {
    let t = this.state += 1831565813;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  offset(maxAmp) {
    return (this.next() - 0.5) * 2 * maxAmp;
  }
};
function drawRoughLine(ctx, x1, y1, x2, y2, roughness, rng) {
  if (roughness <= 0.05) {
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    return;
  }
  const len = Math.hypot(x2 - x1, y2 - y1);
  const amp = Math.min(roughness * 1.4, Math.max(0.6, len * 0.02));
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;
  ctx.moveTo(x1 + rng.offset(amp * 0.5), y1 + rng.offset(amp * 0.5));
  ctx.quadraticCurveTo(midX + rng.offset(amp), midY + rng.offset(amp), x2 + rng.offset(amp * 0.5), y2 + rng.offset(amp * 0.5));
  ctx.moveTo(x1 + rng.offset(amp * 0.4), y1 + rng.offset(amp * 0.4));
  ctx.quadraticCurveTo(midX + rng.offset(amp * 0.8), midY + rng.offset(amp * 0.8), x2 + rng.offset(amp * 0.4), y2 + rng.offset(amp * 0.4));
}
var patternPathCache = /* @__PURE__ */ new Map();
function getCachedHatchPath(w, h, fillStyle, strokeWidth, roughness, seed) {
  if (typeof Path2D === "undefined") return null;
  const key = `${Math.round(w)}|${Math.round(h)}|${fillStyle}|${strokeWidth}|${roughness}|${seed}`;
  const existing = patternPathCache.get(key);
  if (existing) return existing;
  const path = new Path2D();
  const rng = new SeededRandom(seed + 101);
  const step = Math.max(6, 9 + strokeWidth * 1.2);
  const diag = Math.hypot(w, h);
  const addLines = (angleRad) => {
    const cos = Math.cos(angleRad);
    const sin = Math.sin(angleRad);
    const tx = (px, py) => px * cos - py * sin;
    const ty = (px, py) => px * sin + py * cos;
    for (let pos = -diag; pos <= diag; pos += step) {
      if (roughness > 0) {
        const amp = Math.min(roughness * 0.84, Math.max(0.4, diag * 0.03));
        const x1 = -diag + rng.offset(amp * 0.5);
        const y1 = pos + rng.offset(amp * 0.5);
        const mx = rng.offset(amp);
        const my = pos + rng.offset(amp);
        const x2 = diag + rng.offset(amp * 0.5);
        const y2 = pos + rng.offset(amp * 0.5);
        path.moveTo(tx(x1, y1), ty(x1, y1));
        path.quadraticCurveTo(tx(mx, my), ty(mx, my), tx(x2, y2), ty(x2, y2));
      } else {
        path.moveTo(tx(-diag, pos), ty(-diag, pos));
        path.lineTo(tx(diag, pos), ty(diag, pos));
      }
    }
  };
  addLines(-Math.PI / 4);
  if (fillStyle === "cross-hatch") addLines(Math.PI / 4);
  if (patternPathCache.size >= 400) patternPathCache.clear();
  patternPathCache.set(key, path);
  return path;
}
function renderPatternFill(ctx, x, y, w, h, fillStyle, color, strokeWidth, roughness, seed) {
  if (fillStyle === "none" || !color || color === "transparent") return;
  if (fillStyle === "solid") {
    ctx.fillStyle = color;
    ctx.fill();
    return;
  }
  const cached = getCachedHatchPath(w, h, fillStyle, strokeWidth, roughness, seed);
  if (!cached) return;
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, strokeWidth * 0.65);
  ctx.setLineDash([]);
  ctx.translate(x + w / 2, y + h / 2);
  ctx.stroke(cached);
  ctx.restore();
}
function applyStrokeDash(ctx, style, strokeWidth) {
  if (style === "dashed") ctx.setLineDash([strokeWidth * 3.5, strokeWidth * 2.2]);
  else if (style === "dotted") ctx.setLineDash([strokeWidth * 1.1, strokeWidth * 2]);
  else ctx.setLineDash([]);
}
function buildRoundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  if (radius <= 0.5) {
    ctx.rect(x, y, w, h);
    return;
  }
  ctx.roundRect(x, y, w, h, radius);
}
function drawArrowhead(ctx, type, tipX, tipY, fromX, fromY, strokeColor, strokeWidth) {
  if (!type || type === "none") return;
  const angle = Math.atan2(tipY - fromY, tipX - fromX);
  const size = Math.max(9, strokeWidth * 3.6);
  ctx.save();
  ctx.translate(tipX, tipY);
  ctx.rotate(angle);
  ctx.setLineDash([]);
  ctx.strokeStyle = strokeColor;
  ctx.fillStyle = strokeColor;
  ctx.lineWidth = Math.max(1.5, strokeWidth);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (type === "arrow") {
    ctx.beginPath();
    ctx.moveTo(-size, -size * 0.55);
    ctx.lineTo(0, 0);
    ctx.lineTo(-size, size * 0.55);
    ctx.stroke();
  } else if (type === "triangle") {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-size, -size * 0.58);
    ctx.lineTo(-size, size * 0.58);
    ctx.closePath();
    ctx.fill();
  } else if (type === "circle") {
    const r = size * 0.42;
    ctx.beginPath();
    ctx.arc(-r, 0, r, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === "diamond") {
    const d = size * 0.55;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-d, -d * 0.65);
    ctx.lineTo(-d * 2, 0);
    ctx.lineTo(-d, d * 0.65);
    ctx.closePath();
    ctx.fill();
  } else if (type === "bar") {
    ctx.beginPath();
    ctx.moveTo(-2, -size * 0.6);
    ctx.lineTo(-2, size * 0.6);
    ctx.stroke();
  }
  ctx.restore();
}
function getElementWorldPoints(el) {
  if (!el.points || el.points.length === 0) {
    return [
      { x: el.x, y: el.y },
      { x: el.x + el.width, y: el.y + el.height }
    ];
  }
  return el.points.map((p) => ({ x: el.x + p.x, y: el.y + p.y }));
}
function getConnectorPolyline(el) {
  const points = getElementWorldPoints(el);
  if (points.length < 2) return points;
  if (el.curved) {
    if (points.length === 2) {
      const s = points[0];
      const e = points[1];
      const dx = e.x - s.x;
      const dy = e.y - s.y;
      const len = Math.max(1, Math.hypot(dx, dy));
      const off = Math.min(120, len * 0.2);
      const nx = -dy / len;
      const ny = dx / len;
      const c1 = { x: s.x + dx / 3 + nx * off, y: s.y + dy / 3 + ny * off };
      const c2 = { x: s.x + dx * 2 / 3 + nx * off, y: s.y + dy * 2 / 3 + ny * off };
      const out2 = [s];
      for (let i = 1; i <= 24; i++) {
        const t = i / 24;
        const inv = 1 - t;
        out2.push({
          x: inv ** 3 * s.x + 3 * inv ** 2 * t * c1.x + 3 * inv * t ** 2 * c2.x + t ** 3 * e.x,
          y: inv ** 3 * s.y + 3 * inv ** 2 * t * c1.y + 3 * inv * t ** 2 * c2.y + t ** 3 * e.y
        });
      }
      return out2;
    }
    const out = [points[0]];
    let cursor = points[0];
    for (let i = 1; i < points.length - 1; i++) {
      const ctrl = points[i];
      const next = points[i + 1];
      const end = { x: (ctrl.x + next.x) / 2, y: (ctrl.y + next.y) / 2 };
      for (let step = 1; step <= 12; step++) {
        const t = step / 12;
        const inv = 1 - t;
        out.push({
          x: inv * inv * cursor.x + 2 * inv * t * ctrl.x + t * t * end.x,
          y: inv * inv * cursor.y + 2 * inv * t * ctrl.y + t * t * end.y
        });
      }
      cursor = end;
    }
    const last = points[points.length - 1];
    const prev = points[points.length - 2];
    for (let step = 1; step <= 12; step++) {
      const t = step / 12;
      const inv = 1 - t;
      out.push({
        x: inv * inv * cursor.x + 2 * inv * t * prev.x + t * t * last.x,
        y: inv * inv * cursor.y + 2 * inv * t * prev.y + t * t * last.y
      });
    }
    return out;
  }
  if (el.elbowed && points.length === 2) {
    const s = points[0];
    const e = points[1];
    const midX = (s.x + e.x) / 2;
    return [s, { x: midX, y: s.y }, { x: midX, y: e.y }, e];
  }
  return points;
}
function renderTextContent(ctx, el, bx, by, bw, bh, textStr, colorOverride) {
  if (!textStr) return;
  ctx.save();
  const fontPx = clampFontSize(el.fontSize || 20);
  const lineHeight = fontPx * TEXT_LINE_HEIGHT;
  ctx.font = getTextFont(fontPx, el.fontFamily);
  ctx.fillStyle = colorOverride || el.strokeColor || "#ffffff";
  ctx.textBaseline = "middle";
  const lines = isAutoSizeText(el) ? textStr.split(/\r?\n/) : wrapMultilineText(ctx, textStr, getTextWrapWidth(bw));
  const totalH = lines.length * lineHeight;
  let startY = by;
  if (el.verticalAlign === "middle") startY = by + (bh - totalH) / 2;
  else if (el.verticalAlign === "bottom") startY = by + bh - totalH;
  let tx = bx;
  if (el.textAlign === "center") {
    ctx.textAlign = "center";
    tx = bx + bw / 2;
  } else if (el.textAlign === "right") {
    ctx.textAlign = "right";
    tx = bx + bw;
  } else {
    ctx.textAlign = "left";
  }
  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i], tx, startY + i * lineHeight + lineHeight / 2);
  }
  ctx.restore();
}
function renderSceneElement(ctx, el, opts) {
  if (el.isDeleted) return;
  ctx.save();
  ctx.globalAlpha = Math.max(0.05, Math.min(1, (el.opacity ?? 100) / 100));
  const cx = el.x + el.width / 2;
  const cy = el.y + el.height / 2;
  if (el.angle) {
    ctx.translate(cx, cy);
    ctx.rotate(el.angle);
    ctx.translate(-cx, -cy);
  }
  const rng = new SeededRandom(el.seed ?? 1);
  ctx.strokeStyle = el.strokeColor || "#9c83e8";
  ctx.lineWidth = Math.max(1, el.strokeWidth || 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  applyStrokeDash(ctx, el.strokeStyle, ctx.lineWidth);
  if (el.type === "rectangle") {
    const r = el.roundness ?? 0;
    buildRoundedRectPath(ctx, el.x, el.y, el.width, el.height, r);
    renderPatternFill(ctx, el.x, el.y, el.width, el.height, el.fillStyle, el.backgroundColor, el.strokeWidth, el.roughness, el.seed ?? 1);
    if (el.roughness > 0 && r <= 2) {
      ctx.beginPath();
      drawRoughLine(ctx, el.x, el.y, el.x + el.width, el.y, el.roughness, rng);
      drawRoughLine(ctx, el.x + el.width, el.y, el.x + el.width, el.y + el.height, el.roughness, rng);
      drawRoughLine(ctx, el.x + el.width, el.y + el.height, el.x, el.y + el.height, el.roughness, rng);
      drawRoughLine(ctx, el.x, el.y + el.height, el.x, el.y, el.roughness, rng);
      ctx.stroke();
    } else {
      buildRoundedRectPath(ctx, el.x, el.y, el.width, el.height, r);
      ctx.stroke();
    }
  } else if (el.type === "diamond") {
    const top = { x: cx, y: el.y };
    const right = { x: el.x + el.width, y: cy };
    const bottom = { x: cx, y: el.y + el.height };
    const left = { x: el.x, y: cy };
    ctx.beginPath();
    ctx.moveTo(top.x, top.y);
    ctx.lineTo(right.x, right.y);
    ctx.lineTo(bottom.x, bottom.y);
    ctx.lineTo(left.x, left.y);
    ctx.closePath();
    renderPatternFill(ctx, el.x, el.y, el.width, el.height, el.fillStyle, el.backgroundColor, el.strokeWidth, el.roughness, el.seed ?? 1);
    if (el.roughness > 0) {
      ctx.beginPath();
      drawRoughLine(ctx, top.x, top.y, right.x, right.y, el.roughness, rng);
      drawRoughLine(ctx, right.x, right.y, bottom.x, bottom.y, el.roughness, rng);
      drawRoughLine(ctx, bottom.x, bottom.y, left.x, left.y, el.roughness, rng);
      drawRoughLine(ctx, left.x, left.y, top.x, top.y, el.roughness, rng);
      ctx.stroke();
    } else {
      ctx.stroke();
    }
  } else if (el.type === "ellipse") {
    const rx = Math.max(1, el.width / 2);
    const ry = Math.max(1, el.height / 2);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    renderPatternFill(ctx, el.x, el.y, el.width, el.height, el.fillStyle, el.backgroundColor, el.strokeWidth, el.roughness, el.seed ?? 1);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    if (el.roughness > 0) {
      const off = el.roughness * 1.1;
      ctx.beginPath();
      ctx.ellipse(cx + rng.offset(off), cy + rng.offset(off), Math.max(1, rx + rng.offset(off)), Math.max(1, ry + rng.offset(off)), rng.offset(0.04), 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (el.type === "arrow" || el.type === "line") {
    const pts = getConnectorPolyline(el);
    if (pts.length >= 2) {
      ctx.beginPath();
      if (el.roughness > 0) {
        for (let i = 0; i < pts.length - 1; i++) {
          drawRoughLine(ctx, pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y, el.roughness, rng);
        }
        ctx.stroke();
      } else {
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.stroke();
      }
      if (el.type === "arrow") {
        const first = pts[0];
        const second = pts[1];
        const last = pts[pts.length - 1];
        const beforeLast = pts[pts.length - 2];
        drawArrowhead(ctx, el.startArrowhead, first.x, first.y, second.x, second.y, el.strokeColor, el.strokeWidth);
        drawArrowhead(ctx, el.endArrowhead ?? "arrow", last.x, last.y, beforeLast.x, beforeLast.y, el.strokeColor, el.strokeWidth);
      }
    }
  } else if (el.type === "image") {
    const img = opts.getImage?.(el) ?? null;
    const r = Math.max(0, el.roundness ?? 10);
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.save();
      buildRoundedRectPath(ctx, el.x, el.y, el.width, el.height, r);
      ctx.clip();
      ctx.drawImage(img, el.x, el.y, el.width, el.height);
      ctx.restore();
      ctx.save();
      buildRoundedRectPath(ctx, el.x, el.y, el.width, el.height, r);
      ctx.lineWidth = Math.max(1, el.strokeWidth || 1.5);
      ctx.strokeStyle = el.strokeColor || "rgba(255, 255, 255, 0.22)";
      ctx.stroke();
      ctx.restore();
    } else {
      buildRoundedRectPath(ctx, el.x, el.y, el.width, el.height, r);
      ctx.fillStyle = "rgba(26, 29, 38, 0.78)";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = el.strokeColor || "rgba(156, 131, 232, 0.45)";
      ctx.stroke();
    }
  } else if (el.type === "text" && !el.containerId && !opts.isEditingText) {
    renderTextContent(ctx, el, el.x, el.y, el.width, el.height, el.text ?? "", el.strokeColor || "#ffffff");
  }
  if ((el.type === "rectangle" || el.type === "diamond" || el.type === "ellipse") && !opts.isEditingText) {
    const textSource = opts.boundTextElement ?? (el.text ? el : null);
    if (textSource?.text) {
      const box = getContainerTextBox(el);
      renderTextContent(ctx, textSource, box.x, box.y, box.width, box.height, textSource.text, textSource.strokeColor || "#ffffff");
    }
  }
  ctx.restore();
}

// src/inspector/geometry.ts
var ROTATE_HANDLE_OFFSET_PX = 26;
var HANDLE_HIT_RADIUS_PX = 12;
var MIN_RESIZE_SIZE = 4;
var BINDING_SNAP_DISTANCE = 24;
var OBJECT_SNAP_THRESHOLD = 6;
var RESIZE_HANDLES = /* @__PURE__ */ new Set(["nw", "n", "ne", "e", "se", "s", "sw", "w"]);
function isResizeHandle(kind) {
  return RESIZE_HANDLES.has(kind);
}
function rotatePoint(px, py, cx, cy, angleRad) {
  if (!angleRad) return { x: px, y: py };
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);
  const dx = px - cx;
  const dy = py - cy;
  return { x: cx + dx * cos - dy * sin, y: cy + dx * sin + dy * cos };
}
function unrotatePoint(px, py, cx, cy, angleRad) {
  return rotatePoint(px, py, cx, cy, -angleRad);
}
function distanceToSegment(px, py, x1, y1, x2, y2) {
  const l2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
  if (l2 === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * (x2 - x1)), py - (y1 + t * (y2 - y1)));
}
function isPathElement(el) {
  return el.type === "arrow" || el.type === "line";
}
function normalizeElementBounds(el) {
  if (!el.points || el.points.length === 0) return;
  const worldPoints = getElementWorldPoints(el);
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const p of worldPoints) {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  }
  if (!Number.isFinite(minX) || !Number.isFinite(minY)) return;
  el.x = minX;
  el.y = minY;
  el.width = Math.max(1, maxX - minX);
  el.height = Math.max(1, maxY - minY);
  el.points = worldPoints.map((p) => ({ x: p.x - minX, y: p.y - minY }));
}
function getElementAABB(el) {
  if (isPathElement(el) && el.points && el.points.length > 0) {
    const points = getConnectorPolyline(el);
    let minX2 = Infinity;
    let minY2 = Infinity;
    let maxX2 = -Infinity;
    let maxY2 = -Infinity;
    for (const pt of points) {
      if (pt.x < minX2) minX2 = pt.x;
      if (pt.y < minY2) minY2 = pt.y;
      if (pt.x > maxX2) maxX2 = pt.x;
      if (pt.y > maxY2) maxY2 = pt.y;
    }
    if (!Number.isFinite(minX2)) {
      minX2 = el.x;
      minY2 = el.y;
      maxX2 = el.x + el.width;
      maxY2 = el.y + el.height;
    }
    const w = Math.max(1, maxX2 - minX2);
    const h = Math.max(1, maxY2 - minY2);
    return { minX: minX2, minY: minY2, maxX: maxX2, maxY: maxY2, width: w, height: h, cx: minX2 + w / 2, cy: minY2 + h / 2 };
  }
  const cx = el.x + el.width / 2;
  const cy = el.y + el.height / 2;
  if (!el.angle) {
    return {
      minX: el.x,
      minY: el.y,
      maxX: el.x + el.width,
      maxY: el.y + el.height,
      width: el.width,
      height: el.height,
      cx,
      cy
    };
  }
  const corners = [
    rotatePoint(el.x, el.y, cx, cy, el.angle),
    rotatePoint(el.x + el.width, el.y, cx, cy, el.angle),
    rotatePoint(el.x + el.width, el.y + el.height, cx, cy, el.angle),
    rotatePoint(el.x, el.y + el.height, cx, cy, el.angle)
  ];
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const c of corners) {
    if (c.x < minX) minX = c.x;
    if (c.y < minY) minY = c.y;
    if (c.x > maxX) maxX = c.x;
    if (c.y > maxY) maxY = c.y;
  }
  return { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY, cx, cy };
}
function getSelectionAABB(elements) {
  if (elements.length === 0) return null;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const el of elements) {
    const b = getElementAABB(el);
    if (b.minX < minX) minX = b.minX;
    if (b.minY < minY) minY = b.minY;
    if (b.maxX > maxX) maxX = b.maxX;
    if (b.maxY > maxY) maxY = b.maxY;
  }
  if (!Number.isFinite(minX)) return null;
  const width = Math.max(1, maxX - minX);
  const height = Math.max(1, maxY - minY);
  return { minX, minY, maxX, maxY, width, height, cx: minX + width / 2, cy: minY + height / 2 };
}
function isTransparentColor(color) {
  if (!color) return true;
  const v = color.trim().toLowerCase();
  return v === "" || v === "transparent" || v === "none";
}
function hasVisibleFill(el) {
  return el.fillStyle !== "none" && !isTransparentColor(el.backgroundColor);
}
function isOutlineOnlyShape(el) {
  return (el.type === "rectangle" || el.type === "ellipse" || el.type === "diamond") && !hasVisibleFill(el);
}
function isInsideShape(el, local, margin) {
  const halfW = el.width / 2 + margin;
  const halfH = el.height / 2 + margin;
  if (halfW <= 0 || halfH <= 0) return false;
  const dx = local.x - (el.x + el.width / 2);
  const dy = local.y - (el.y + el.height / 2);
  if (el.type === "ellipse") return dx * dx / (halfW * halfW) + dy * dy / (halfH * halfH) <= 1;
  if (el.type === "diamond") return Math.abs(dx) / halfW + Math.abs(dy) / halfH <= 1;
  return Math.abs(dx) <= halfW && Math.abs(dy) <= halfH;
}
function hitTestSolid(el, pt, zoom) {
  if (el.isDeleted) return false;
  const threshold = el.strokeWidth / 2 + 8 / Math.max(0.1, zoom);
  if (isPathElement(el)) {
    const pts = getConnectorPolyline(el);
    for (let i = 0; i < pts.length - 1; i++) {
      const p1 = pts[i];
      const p2 = pts[i + 1];
      if (distanceToSegment(pt.x, pt.y, p1.x, p1.y, p2.x, p2.y) <= threshold) return true;
    }
    return false;
  }
  const local = unrotatePoint(pt.x, pt.y, el.x + el.width / 2, el.y + el.height / 2, el.angle || 0);
  if (isOutlineOnlyShape(el)) {
    return isInsideShape(el, local, threshold) && !isInsideShape(el, local, -threshold);
  }
  return isInsideShape(el, local, threshold);
}
function getElementAtPoint(elements, pt, zoom = 1, includeEmptyInterior = true) {
  for (let i = elements.length - 1; i >= 0; i--) {
    const el = elements[i];
    if (el.isDeleted || el.containerId) continue;
    if (hitTestSolid(el, pt, zoom)) return el;
  }
  if (!includeEmptyInterior) return null;
  for (let i = elements.length - 1; i >= 0; i--) {
    const el = elements[i];
    if (el.isDeleted || el.containerId || !isOutlineOnlyShape(el)) continue;
    const local = unrotatePoint(pt.x, pt.y, el.x + el.width / 2, el.y + el.height / 2, el.angle || 0);
    if (isInsideShape(el, local, el.strokeWidth / 2 + 6 / Math.max(0.1, zoom))) return el;
  }
  return null;
}
function getSelectionFrameElements(selected) {
  const ids = new Set(selected.map((el) => el.id));
  return selected.filter((el) => !(el.containerId && ids.has(el.containerId)));
}
function getTransformHandles(selectedElements, zoom = 1) {
  const targets = getSelectionFrameElements(selectedElements);
  if (targets.length === 0) return [];
  if (targets.length === 1) {
    const el = targets[0];
    if (el.locked) return [];
    if (isPathElement(el)) {
      const pts = getElementWorldPoints(el);
      const handles = [];
      for (let i = 0; i < pts.length; i++) {
        handles.push({ kind: "point", x: pts[i].x, y: pts[i].y, pointIndex: i, elementId: el.id });
        if (i < pts.length - 1) {
          const next = pts[i + 1];
          handles.push({
            kind: "midpoint",
            x: (pts[i].x + next.x) / 2,
            y: (pts[i].y + next.y) / 2,
            pointIndex: i + 1,
            elementId: el.id
          });
        }
      }
      return handles;
    }
    const cx = el.x + el.width / 2;
    const cy = el.y + el.height / 2;
    const angle = el.angle || 0;
    const rotOffset2 = ROTATE_HANDLE_OFFSET_PX / Math.max(0.1, zoom);
    const showNS = el.width * zoom >= 24;
    const showEW = el.height * zoom >= 24;
    const raw = [
      { kind: "nw", x: el.x, y: el.y },
      ...showNS ? [{ kind: "n", x: cx, y: el.y }] : [],
      { kind: "ne", x: el.x + el.width, y: el.y },
      ...showEW ? [{ kind: "e", x: el.x + el.width, y: cy }] : [],
      { kind: "se", x: el.x + el.width, y: el.y + el.height },
      ...showNS ? [{ kind: "s", x: cx, y: el.y + el.height }] : [],
      { kind: "sw", x: el.x, y: el.y + el.height },
      ...showEW ? [{ kind: "w", x: el.x, y: cy }] : [],
      { kind: "rotate", x: cx, y: el.y - rotOffset2 }
    ];
    return raw.map((h) => {
      const r = rotatePoint(h.x, h.y, cx, cy, angle);
      return { kind: h.kind, x: r.x, y: r.y, elementId: el.id };
    });
  }
  const box = getSelectionAABB(targets);
  if (!box) return [];
  const rotOffset = ROTATE_HANDLE_OFFSET_PX / Math.max(0.1, zoom);
  return [
    { kind: "nw", x: box.minX, y: box.minY },
    { kind: "n", x: box.cx, y: box.minY },
    { kind: "ne", x: box.maxX, y: box.minY },
    { kind: "e", x: box.maxX, y: box.cy },
    { kind: "se", x: box.maxX, y: box.maxY },
    { kind: "s", x: box.cx, y: box.maxY },
    { kind: "sw", x: box.minX, y: box.maxY },
    { kind: "w", x: box.minX, y: box.cy },
    { kind: "rotate", x: box.cx, y: box.minY - rotOffset }
  ];
}
var HANDLE_PRIORITY = {
  rotate: 0,
  point: 0,
  nw: 1,
  ne: 1,
  se: 1,
  sw: 1,
  midpoint: 2,
  n: 2,
  e: 2,
  s: 2,
  w: 2
};
function hitTestHandles(handles, pt, zoom = 1) {
  const radius = (HANDLE_HIT_RADIUS_PX + 2) / Math.max(0.1, zoom);
  let best = null;
  let bestPriority = Infinity;
  let bestDist = Infinity;
  for (const handle of handles) {
    const dist = Math.hypot(pt.x - handle.x, pt.y - handle.y);
    if (dist > radius) continue;
    const prio = HANDLE_PRIORITY[handle.kind] ?? 3;
    if (prio < bestPriority || prio === bestPriority && dist < bestDist) {
      best = handle;
      bestPriority = prio;
      bestDist = dist;
    }
  }
  return best;
}
function placeBox(start, angle, left, top, width, height) {
  const center = rotatePoint(
    left + width / 2,
    top + height / 2,
    start.x + start.width / 2,
    start.y + start.height / 2,
    angle
  );
  return { x: center.x - width / 2, y: center.y - height / 2, width, height };
}
function resizeBoxFromHandle(start, angle, handle, pointer, options = {}) {
  const minSize = options.minSize ?? MIN_RESIZE_SIZE;
  const startCx = start.x + start.width / 2;
  const startCy = start.y + start.height / 2;
  const local = unrotatePoint(pointer.x, pointer.y, startCx, startCy, angle);
  let left = start.x;
  let right = start.x + start.width;
  let top = start.y;
  let bottom = start.y + start.height;
  if (handle.includes("w")) left = Math.min(local.x, right - minSize);
  if (handle.includes("e")) right = Math.max(local.x, left + minSize);
  if (handle.includes("n")) top = Math.min(local.y, bottom - minSize);
  if (handle.includes("s")) bottom = Math.max(local.y, top + minSize);
  if (options.keepRatio) {
    const ratio = start.width / Math.max(1, start.height);
    const width = right - left;
    const height = bottom - top;
    if (handle === "n" || handle === "s") {
      const nw = height * ratio;
      left = startCx - nw / 2;
      right = startCx + nw / 2;
    } else if (handle === "e" || handle === "w") {
      const nh = width / ratio;
      top = startCy - nh / 2;
      bottom = startCy + nh / 2;
    } else if (width / Math.max(1, height) > ratio) {
      const nh = width / ratio;
      if (handle.includes("n")) top = bottom - nh;
      else bottom = top + nh;
    } else {
      const nw = height * ratio;
      if (handle.includes("w")) left = right - nw;
      else right = left + nw;
    }
  }
  return placeBox(start, angle, left, top, right - left, bottom - top);
}
function resizeTextFromHandle(ctx, snapshot, kind, pointer) {
  const start = { x: snapshot.x, y: snapshot.y, width: snapshot.width, height: snapshot.height };
  const angle = snapshot.angle || 0;
  const text = snapshot.text ?? "";
  if (kind === "e" || kind === "w") {
    const next2 = resizeBoxFromHandle(start, angle, kind, pointer, { minSize: MIN_TEXT_WRAP_WIDTH });
    const metrics2 = measureTextBlock(ctx, text, snapshot.fontSize, snapshot.fontFamily, next2.width);
    const left2 = kind === "w" ? start.x + start.width - metrics2.width : start.x;
    const placed2 = placeBox(start, angle, left2, start.y, metrics2.width, metrics2.height);
    return { x: placed2.x, y: placed2.y, width: metrics2.width, height: metrics2.height, fontSize: snapshot.fontSize, autoResize: false };
  }
  const next = resizeBoxFromHandle(start, angle, kind, pointer, { keepRatio: true });
  const fontSize = clampFontSize(snapshot.fontSize * (next.height / Math.max(1, start.height)));
  const factor = fontSize / Math.max(1, snapshot.fontSize);
  const autoResize = snapshot.autoResize === true;
  const metrics = measureTextBlock(
    ctx,
    text,
    fontSize,
    snapshot.fontFamily,
    autoResize ? null : getTextWrapWidth(snapshot.width * factor)
  );
  const left = kind.includes("w") ? start.x + start.width - metrics.width : kind.includes("e") ? start.x : start.x + (start.width - metrics.width) / 2;
  const top = kind.includes("n") ? start.y + start.height - metrics.height : start.y;
  const placed = placeBox(start, angle, left, top, metrics.width, metrics.height);
  return { x: placed.x, y: placed.y, width: metrics.width, height: metrics.height, fontSize, autoResize };
}
function computeShapePerimeterPoint(target, externalPt, gap = 4) {
  const cx = target.x + target.width / 2;
  const cy = target.y + target.height / 2;
  const localExt = unrotatePoint(externalPt.x, externalPt.y, cx, cy, target.angle || 0);
  const dx = localExt.x - cx;
  const dy = localExt.y - cy;
  if (Math.hypot(dx, dy) < 1e-3) return { x: cx, y: target.y - gap };
  const hw = target.width / 2 + gap;
  const hh = target.height / 2 + gap;
  let localHit;
  if (target.type === "ellipse") {
    const a = Math.atan2(dy, dx);
    localHit = { x: cx + hw * Math.cos(a), y: cy + hh * Math.sin(a) };
  } else if (target.type === "diamond") {
    const t = 1 / (Math.abs(dx) / Math.max(1, hw) + Math.abs(dy) / Math.max(1, hh));
    localHit = { x: cx + dx * t, y: cy + dy * t };
  } else {
    const t = Math.min(hw / Math.max(1e-4, Math.abs(dx)), hh / Math.max(1e-4, Math.abs(dy)));
    localHit = { x: cx + dx * t, y: cy + dy * t };
  }
  return rotatePoint(localHit.x, localHit.y, cx, cy, target.angle || 0);
}
function findNearestBindingTarget(pt, elements, excludeId, maxDist = BINDING_SNAP_DISTANCE) {
  let bestDist = maxDist;
  let best = null;
  for (let i = elements.length - 1; i >= 0; i--) {
    const el = elements[i];
    if (el.isDeleted || el.id === excludeId || el.containerId || isPathElement(el)) continue;
    const cx = el.x + el.width / 2;
    const cy = el.y + el.height / 2;
    const perim = computeShapePerimeterPoint(el, pt, 4);
    const local = unrotatePoint(pt.x, pt.y, cx, cy, el.angle || 0);
    const inside = el.type !== "image" && local.x >= el.x && local.x <= el.x + el.width && local.y >= el.y && local.y <= el.y + el.height;
    const dist = inside ? 0 : Math.hypot(pt.x - perim.x, pt.y - perim.y);
    if (dist < bestDist) {
      bestDist = dist;
      best = { element: el, binding: { elementId: el.id, focus: 0, gap: 4 }, snapPoint: perim };
    }
  }
  return best;
}
function updateBoundElements(elements) {
  const byId = /* @__PURE__ */ new Map();
  for (const el of elements) {
    if (!el.isDeleted) byId.set(el.id, el);
  }
  for (const el of elements) {
    if (el.isDeleted) continue;
    if (el.type === "text" && el.containerId) {
      const container = byId.get(el.containerId);
      if (!container) {
        el.containerId = null;
        continue;
      }
      const box = getContainerTextBox(container);
      el.x = box.x;
      el.y = box.y;
      el.width = box.width;
      el.height = box.height;
      el.angle = container.angle;
      continue;
    }
    if (el.boundTextId && !byId.has(el.boundTextId)) el.boundTextId = null;
    if (isPathElement(el) && el.points && el.points.length >= 2) {
      const pts = el.points;
      const firstW = { x: el.x + pts[0].x, y: el.y + pts[0].y };
      const lastIdx = pts.length - 1;
      const lastW = { x: el.x + pts[lastIdx].x, y: el.y + pts[lastIdx].y };
      let newFirst = firstW;
      let newLast = lastW;
      const startTarget = el.startBinding ? byId.get(el.startBinding.elementId) : void 0;
      const endTarget = el.endBinding ? byId.get(el.endBinding.elementId) : void 0;
      if (el.startBinding && !startTarget) el.startBinding = null;
      if (el.endBinding && !endTarget) el.endBinding = null;
      if (startTarget) {
        const ref = pts.length > 2 ? { x: el.x + pts[1].x, y: el.y + pts[1].y } : endTarget ? { x: endTarget.x + endTarget.width / 2, y: endTarget.y + endTarget.height / 2 } : lastW;
        newFirst = computeShapePerimeterPoint(startTarget, ref, el.startBinding?.gap ?? 4);
      }
      if (endTarget) {
        const ref = pts.length > 2 ? { x: el.x + pts[lastIdx - 1].x, y: el.y + pts[lastIdx - 1].y } : startTarget ? { x: startTarget.x + startTarget.width / 2, y: startTarget.y + startTarget.height / 2 } : firstW;
        newLast = computeShapePerimeterPoint(endTarget, ref, el.endBinding?.gap ?? 4);
      }
      if (startTarget || endTarget) {
        const worldPts = pts.map(
          (p, i) => i === 0 ? newFirst : i === lastIdx ? newLast : { x: el.x + p.x, y: el.y + p.y }
        );
        if (el.elbowed && worldPts.length === 4) {
          const midX = (newFirst.x + newLast.x) / 2;
          worldPts[1] = { x: midX, y: newFirst.y };
          worldPts[2] = { x: midX, y: newLast.y };
        }
        el.points = worldPts.map((wp) => ({ x: wp.x - el.x, y: wp.y - el.y }));
        normalizeElementBounds(el);
      }
    }
  }
}
function computeSnapOffset(movingAABB, staticElements, movingIds, zoom) {
  const guides = [];
  const threshold = OBJECT_SNAP_THRESHOLD / Math.max(0.25, zoom);
  let dx = 0;
  let dy = 0;
  let bestX = threshold;
  let bestY = threshold;
  let guideX = null;
  let guideY = null;
  const mXs = [movingAABB.minX, movingAABB.cx, movingAABB.maxX];
  const mYs = [movingAABB.minY, movingAABB.cy, movingAABB.maxY];
  for (const el of staticElements) {
    if (el.isDeleted || movingIds.has(el.id) || el.containerId) continue;
    const b = getElementAABB(el);
    for (const mx of mXs) {
      for (const tx of [b.minX, b.cx, b.maxX]) {
        const d = Math.abs(mx - tx);
        if (d < bestX) {
          bestX = d;
          dx = tx - mx;
          guideX = { type: "vertical", x1: tx, y1: Math.min(movingAABB.minY, b.minY) - 14, x2: tx, y2: Math.max(movingAABB.maxY, b.maxY) + 14 };
        }
      }
    }
    for (const my of mYs) {
      for (const ty of [b.minY, b.cy, b.maxY]) {
        const d = Math.abs(my - ty);
        if (d < bestY) {
          bestY = d;
          dy = ty - my;
          guideY = { type: "horizontal", x1: Math.min(movingAABB.minX, b.minX) - 14, y1: ty, x2: Math.max(movingAABB.maxX, b.maxX) + 14, y2: ty };
        }
      }
    }
  }
  if (guideX) guides.push(guideX);
  if (guideY) guides.push(guideY);
  return { dx, dy, guides };
}
var TOOL_TO_TYPE = {
  rectangle: "rectangle",
  diamond: "diamond",
  ellipse: "ellipse",
  arrow: "arrow",
  line: "line",
  text: "text"
};
function getElementTypeForTool(tool) {
  return TOOL_TO_TYPE[tool] ?? null;
}
function createSceneElement(type, point, style, zIndex) {
  const id = generateElementId(type);
  const isPath = type === "arrow" || type === "line";
  const isText = type === "text";
  return {
    id,
    type,
    x: point.x,
    y: point.y,
    width: 1,
    height: isText ? style.fontSize * TEXT_LINE_HEIGHT : 1,
    angle: 0,
    strokeColor: style.strokeColor,
    backgroundColor: style.backgroundColor,
    fillStyle: isPath || isText ? "none" : style.fillStyle,
    strokeWidth: style.strokeWidth,
    strokeStyle: style.strokeStyle,
    roughness: style.roughness,
    opacity: style.opacity,
    roundness: style.roundness,
    points: isPath ? [{ x: 0, y: 0 }] : void 0,
    startBinding: null,
    endBinding: null,
    startArrowhead: style.startArrowhead,
    endArrowhead: type === "arrow" ? style.endArrowhead : "none",
    curved: style.curved,
    elbowed: style.elbowed,
    fontFamily: style.fontFamily,
    fontSize: style.fontSize,
    textAlign: isText ? style.textAlign : "center",
    verticalAlign: isText ? "top" : "middle",
    autoResize: isText ? true : void 0,
    locked: false,
    isDeleted: false,
    zIndex,
    updated: Date.now(),
    seed: hashStringSeed(id)
  };
}
function updateElementFromDrag(element, start, current, shiftKey) {
  if (isPathElement(element)) {
    let end = current;
    if (shiftKey) {
      const dx = current.x - start.x;
      const dy = current.y - start.y;
      const len = Math.hypot(dx, dy);
      if (len > 1e-3) {
        const a = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
        end = { x: start.x + Math.cos(a) * len, y: start.y + Math.sin(a) * len };
      }
    }
    element.x = start.x;
    element.y = start.y;
    element.points = [{ x: 0, y: 0 }, { x: end.x - start.x, y: end.y - start.y }];
    element.width = Math.max(1, Math.abs(end.x - start.x));
    element.height = Math.max(1, Math.abs(end.y - start.y));
    return;
  }
  let endX = current.x;
  let endY = current.y;
  if (shiftKey) {
    const side = Math.max(Math.abs(endX - start.x), Math.abs(endY - start.y), 1);
    endX = start.x + Math.sign(endX - start.x || 1) * side;
    endY = start.y + Math.sign(endY - start.y || 1) * side;
  }
  element.x = Math.min(start.x, endX);
  element.y = Math.min(start.y, endY);
  element.width = Math.max(1, Math.abs(endX - start.x));
  element.height = Math.max(1, Math.abs(endY - start.y));
  element.updated = Date.now();
}
function finalizeElementSize(element, start, didDrag) {
  if (isPathElement(element)) {
    if (!didDrag) {
      element.x = start.x;
      element.y = start.y;
      element.points = [{ x: 0, y: 0 }, { x: 120, y: 0 }];
    }
    normalizeElementBounds(element);
    element.updated = Date.now();
    return;
  }
  if (didDrag) {
    element.width = Math.max(6, element.width);
    element.height = Math.max(6, element.height);
    return;
  }
  element.x = start.x;
  element.y = start.y;
  element.width = element.type === "text" ? 180 : 120;
  element.height = element.type === "text" ? 44 : 90;
  element.updated = Date.now();
}

// src/inspector/history.ts
var MAX_HISTORY = 150;
function elementsEqual(a, b) {
  if (a === b) return true;
  if (!a || !b) return false;
  return JSON.stringify(a) === JSON.stringify(b);
}
var SceneHistory = class {
  constructor() {
    this.undoStack = [];
    this.redoStack = [];
    this.pendingSnapshot = null;
    this.pendingSelection = [];
  }
  clear() {
    this.undoStack = [];
    this.redoStack = [];
    this.pendingSnapshot = null;
    this.pendingSelection = [];
  }
  canUndo() {
    return this.undoStack.length > 0;
  }
  canRedo() {
    return this.redoStack.length > 0;
  }
  hasPendingTransaction() {
    return this.pendingSnapshot !== null;
  }
  beginTransaction(elements, selectedIds) {
    const snap = /* @__PURE__ */ new Map();
    for (const el of elements) snap.set(el.id, cloneSceneElement(el));
    this.pendingSnapshot = snap;
    this.pendingSelection = Array.from(selectedIds);
  }
  cancelTransaction() {
    this.pendingSnapshot = null;
    this.pendingSelection = [];
  }
  commitTransaction(elements, selectedIds) {
    if (!this.pendingSnapshot) return false;
    const beforeMap = this.pendingSnapshot;
    this.pendingSnapshot = null;
    const afterMap = /* @__PURE__ */ new Map();
    for (const el of elements) afterMap.set(el.id, el);
    const allIds = /* @__PURE__ */ new Set([...beforeMap.keys(), ...afterMap.keys()]);
    const deltas = [];
    for (const id of allIds) {
      const before = beforeMap.get(id) ?? null;
      const after = afterMap.get(id) ?? null;
      if (!elementsEqual(before, after)) {
        deltas.push({
          id,
          before: before ? cloneSceneElement(before) : null,
          after: after ? cloneSceneElement(after) : null
        });
      }
    }
    if (deltas.length === 0) return false;
    this.undoStack.push({
      deltas,
      selectionBefore: this.pendingSelection,
      selectionAfter: Array.from(selectedIds)
    });
    if (this.undoStack.length > MAX_HISTORY) this.undoStack.shift();
    this.redoStack = [];
    return true;
  }
  undo(current) {
    const batch = this.undoStack.pop();
    if (!batch) return null;
    this.redoStack.push(batch);
    return { elements: this.applyDeltas(current, batch.deltas, "before"), selection: new Set(batch.selectionBefore) };
  }
  redo(current) {
    const batch = this.redoStack.pop();
    if (!batch) return null;
    this.undoStack.push(batch);
    return { elements: this.applyDeltas(current, batch.deltas, "after"), selection: new Set(batch.selectionAfter) };
  }
  applyDeltas(current, deltas, side) {
    const map = /* @__PURE__ */ new Map();
    for (const el of current) map.set(el.id, cloneSceneElement(el));
    for (const d of deltas) {
      const target = d[side];
      if (target === null) map.delete(d.id);
      else map.set(d.id, cloneSceneElement(target));
    }
    return Array.from(map.values()).sort((a, b) => a.zIndex - b.zIndex);
  }
};

// src/inspector/propertiesPanel.ts
var import_obsidian = require("obsidian");
var SVG_NS = "http://www.w3.org/2000/svg";
var STROKE_SWATCHES = [
  "#ffffff",
  "#cbd5e1",
  "#e5a158",
  "#e06c75",
  "#4aab80",
  "#599ed6",
  "#9c83e8",
  "#d882b6"
];
var BG_SWATCHES = [
  { value: "transparent", preview: "transparent" },
  { value: "rgba(229, 161, 88, 0.20)", preview: "#e5a158" },
  { value: "rgba(224, 108, 117, 0.20)", preview: "#e06c75" },
  { value: "rgba(74, 171, 128, 0.20)", preview: "#4aab80" },
  { value: "rgba(89, 158, 214, 0.20)", preview: "#599ed6" },
  { value: "rgba(156, 131, 232, 0.20)", preview: "#9c83e8" },
  { value: "rgba(255, 255, 255, 0.10)", preview: "#cbd5e1" },
  { value: "rgba(24, 27, 35, 0.78)", preview: "#2d3340" }
];
function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}
function normalizeHex(color) {
  const c = color.trim().toLowerCase();
  if (/^#[0-9a-f]{6}$/.test(c)) return c;
  return "#9c83e8";
}
function hexToRgba(hex, alpha) {
  const clean = normalizeHex(hex).slice(1);
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
var InspectorPropertiesController = class {
  constructor(api) {
    this.panelOpen = false;
    this.api = api;
    this.doc = api.rootEl.ownerDocument;
    this.selBarEl = this.doc.createElement("div");
    this.selBarEl.className = "hub3d-insp-sel-bar is-hidden";
    api.rootEl.appendChild(this.selBarEl);
    this.panelEl = this.doc.createElement("div");
    this.panelEl.className = "hub3d-insp-props-panel is-hidden";
    api.rootEl.appendChild(this.panelEl);
  }
  destroy() {
    this.selBarEl.remove();
    this.panelEl.remove();
  }
  refresh() {
    const selected = this.api.getSelected();
    const primaryList = selected.filter((e) => !e.containerId);
    const display = primaryList.length > 0 ? primaryList : selected;
    if (display.length === 0 || this.api.isBusy()) {
      this.selBarEl.classList.add("is-hidden");
      if (display.length === 0) {
        this.panelOpen = false;
        this.panelEl.classList.add("is-hidden");
      }
      return;
    }
    this.renderSelectionBar(display);
    if (this.panelOpen) {
      this.renderPanel(display, selected);
      this.panelEl.classList.remove("is-hidden");
    } else {
      this.panelEl.classList.add("is-hidden");
    }
  }
  renderSelectionBar(display) {
    const bounds = getSelectionAABB(getSelectionFrameElements(display));
    const vpRect = this.api.viewportEl.getBoundingClientRect();
    if (!bounds || vpRect.width <= 0 || vpRect.height <= 0) {
      this.selBarEl.classList.add("is-hidden");
      return;
    }
    this.selBarEl.replaceChildren();
    const makeBtn = (icon, title, onClick, active = false, danger = false) => {
      const btn = this.doc.createElement("button");
      btn.type = "button";
      btn.className = "hub3d-insp-sel-btn" + (active ? " is-active" : "") + (danger ? " is-danger" : "");
      btn.title = title;
      (0, import_obsidian.setIcon)(btn, icon);
      btn.addEventListener("pointerdown", (e) => e.stopPropagation());
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        onClick();
      });
      this.selBarEl.appendChild(btn);
    };
    makeBtn(
      "palette",
      this.panelOpen ? "\u0421\u043A\u0440\u044B\u0442\u044C \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u0430" : "\u0421\u0432\u043E\u0439\u0441\u0442\u0432\u0430 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430",
      () => {
        this.panelOpen = !this.panelOpen;
        this.refresh();
      },
      this.panelOpen
    );
    makeBtn("copy", "\u0414\u0443\u0431\u043B\u0438\u0440\u043E\u0432\u0430\u0442\u044C (Ctrl+D)", () => this.api.onDuplicate());
    makeBtn("layers-2", "\u041D\u0430 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u043F\u043B\u0430\u043D", () => this.api.onLayer("front"));
    makeBtn("layers", "\u041D\u0430 \u0437\u0430\u0434\u043D\u0438\u0439 \u043F\u043B\u0430\u043D", () => this.api.onLayer("back"));
    makeBtn("trash-2", "\u0423\u0434\u0430\u043B\u0438\u0442\u044C (Del)", () => this.api.onDelete(), false, true);
    this.selBarEl.classList.remove("is-hidden");
    const { scrollX, scrollY, zoom } = this.api.getScene().appState;
    const z = Math.max(0.1, zoom);
    const cx = (bounds.cx + scrollX) * z;
    const topY = (bounds.minY + scrollY) * z;
    const botY = (bounds.maxY + scrollY) * z;
    const barW = this.selBarEl.offsetWidth || 180;
    const barH = this.selBarEl.offsetHeight || 36;
    const left = clamp(cx - barW / 2, 12, Math.max(12, vpRect.width - barW - 12));
    let top = topY - barH - 28;
    if (top < 62) top = Math.min(vpRect.height - barH - 72, botY + 18);
    top = clamp(top, 60, Math.max(60, vpRect.height - barH - 72));
    this.selBarEl.style.left = `${Math.round(left)}px`;
    this.selBarEl.style.top = `${Math.round(top)}px`;
  }
  renderPanel(display, allSelected) {
    this.panelEl.replaceChildren();
    const primary = display[0];
    const textSample = allSelected.find((e) => e.type === "text" || Boolean(e.text)) ?? primary;
    const hasFill = display.some((e) => e.type === "rectangle" || e.type === "diamond" || e.type === "ellipse");
    const hasLineGeom = display.some((e) => e.type !== "text");
    const hasRound = display.some((e) => e.type === "rectangle" || e.type === "image");
    const hasPath = display.some((e) => e.type === "arrow" || e.type === "line");
    const hasArrowheads = display.some((e) => e.type === "arrow");
    const hasText = allSelected.some(
      (e) => e.type === "text" || e.type === "rectangle" || e.type === "diamond" || e.type === "ellipse"
    );
    const head = this.doc.createElement("div");
    head.className = "hub3d-insp-prop-head";
    const title = this.doc.createElement("span");
    title.textContent = display.length > 1 ? `\u042D\u043B\u0435\u043C\u0435\u043D\u0442\u044B (${display.length})` : this.getTitle(primary.type);
    const closeBtn = this.doc.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "hub3d-insp-prop-close";
    (0, import_obsidian.setIcon)(closeBtn, "x");
    closeBtn.addEventListener("click", () => {
      this.panelOpen = false;
      this.refresh();
    });
    head.append(title, closeBtn);
    this.panelEl.appendChild(head);
    this.addStrokeSwatches(
      display.every((e) => e.type === "text") ? "\u0426\u0432\u0435\u0442 \u0442\u0435\u043A\u0441\u0442\u0430" : "\u041E\u0431\u0432\u043E\u0434\u043A\u0430",
      primary.strokeColor,
      (color) => {
        this.api.updateSelected(
          (el) => {
            if (!el.containerId || display.every((d) => d.type === "text")) el.strokeColor = color;
          },
          (st) => {
            st.strokeColor = color;
          }
        );
      }
    );
    if (hasFill) {
      this.addBgSwatches(primary.fillStyle === "none" ? "transparent" : primary.backgroundColor, (color) => {
        this.api.updateSelected(
          (el) => {
            if (el.containerId) return;
            el.backgroundColor = color;
            if (color === "transparent") el.fillStyle = "none";
            else if (el.fillStyle === "none") el.fillStyle = "solid";
          },
          (st) => {
            st.backgroundColor = color;
            if (color === "transparent") st.fillStyle = "none";
            else if (st.fillStyle === "none") st.fillStyle = "solid";
          }
        );
      });
      this.addSeg(
        "\u0417\u0430\u043B\u0438\u0432\u043A\u0430",
        primary.fillStyle,
        [
          { value: "solid", title: "\u0421\u043F\u043B\u043E\u0448\u043D\u0430\u044F", path: "M4 4h12v12H4z", fill: "currentColor" },
          { value: "hachure", title: "\u0428\u0442\u0440\u0438\u0445\u043E\u0432\u043A\u0430", path: "M4 4h12v12H4z M5 14L14 5 M8 16l8-8 M4 10l6-6" },
          { value: "cross-hatch", title: "\u0421\u0435\u0442\u043A\u0430", path: "M4 4h12v12H4z M5 15L15 5 M5 5l10 10" },
          { value: "none", title: "\u041D\u0435\u0442", path: "M4 4h12v12H4z M5 15L15 5" }
        ],
        (fillStyle) => {
          this.api.updateSelected(
            (el) => {
              if (el.containerId) return;
              el.fillStyle = fillStyle;
              if (fillStyle !== "none" && (!el.backgroundColor || el.backgroundColor === "transparent")) {
                el.backgroundColor = hexToRgba(this.api.accentColor, 0.2);
              }
            },
            (st) => {
              st.fillStyle = fillStyle;
            }
          );
        }
      );
    }
    if (hasLineGeom) {
      const wVal = primary.strokeWidth <= 1.5 ? 1 : primary.strokeWidth <= 3 ? 2 : 4;
      this.addSeg(
        "\u0422\u043E\u043B\u0449\u0438\u043D\u0430",
        wVal,
        [
          { value: 1, title: "\u0422\u043E\u043D\u043A\u0430\u044F", label: "S" },
          { value: 2, title: "\u0421\u0440\u0435\u0434\u043D\u044F\u044F", label: "M" },
          { value: 4, title: "\u0422\u043E\u043B\u0441\u0442\u0430\u044F", label: "L" }
        ],
        (strokeWidth) => {
          this.api.updateSelected(
            (el) => {
              if (!el.containerId) el.strokeWidth = strokeWidth;
            },
            (st) => {
              st.strokeWidth = strokeWidth;
            }
          );
        }
      );
      this.addSeg(
        "\u0421\u0442\u0438\u043B\u044C \u043B\u0438\u043D\u0438\u0438",
        primary.strokeStyle,
        [
          { value: "solid", title: "\u0421\u043F\u043B\u043E\u0448\u043D\u0430\u044F", label: "\u2014" },
          { value: "dashed", title: "\u0428\u0442\u0440\u0438\u0445", label: "- -" },
          { value: "dotted", title: "\u0422\u043E\u0447\u043A\u0438", label: "\xB7\xB7\xB7" }
        ],
        (strokeStyle) => {
          this.api.updateSelected(
            (el) => {
              if (!el.containerId) el.strokeStyle = strokeStyle;
            },
            (st) => {
              st.strokeStyle = strokeStyle;
            }
          );
        }
      );
      const rVal = primary.roughness <= 0.2 ? 0 : primary.roughness <= 1.3 ? 1 : 2;
      this.addSeg(
        "\u0420\u0438\u0441\u043E\u0432\u043A\u0430",
        rVal,
        [
          { value: 0, title: "\u0427\u0451\u0442\u043A\u0430\u044F", path: "M3 14L17 6" },
          { value: 1, title: "\u041E\u0442 \u0440\u0443\u043A\u0438", path: "M3 13C7 8 13 12 17 7" },
          { value: 2, title: "\u042D\u0441\u043A\u0438\u0437", path: "M3 12C7 6 13 14 17 6 M3 15C8 9 12 16 17 9" }
        ],
        (roughness) => {
          this.api.updateSelected(
            (el) => {
              if (!el.containerId) el.roughness = roughness;
            },
            (st) => {
              st.roughness = roughness;
            }
          );
        }
      );
    }
    if (hasRound) {
      const radVal = primary.roundness <= 2 ? 0 : primary.roundness <= 12 ? 8 : 20;
      this.addSeg(
        "\u0423\u0433\u043B\u044B",
        radVal,
        [
          { value: 0, title: "\u041E\u0441\u0442\u0440\u044B\u0435", path: "M5 15V5h10" },
          { value: 8, title: "\u041C\u044F\u0433\u043A\u0438\u0435", path: "M5 15V9a4 4 0 0 1 4-4h6" },
          { value: 20, title: "\u0421\u043A\u0440\u0443\u0433\u043B\u0451\u043D\u043D\u044B\u0435", path: "M5 15V13a8 8 0 0 1 8-8h2" }
        ],
        (roundness) => {
          this.api.updateSelected(
            (el) => {
              if (!el.containerId) el.roundness = roundness;
            },
            (st) => {
              st.roundness = roundness;
            }
          );
        }
      );
    }
    if (hasPath) {
      const route = primary.curved ? "curved" : primary.elbowed ? "elbowed" : "straight";
      this.addSeg(
        "\u0422\u0440\u0430\u0435\u043A\u0442\u043E\u0440\u0438\u044F",
        route,
        [
          { value: "straight", title: "\u041F\u0440\u044F\u043C\u0430\u044F", path: "M4 15L16 5" },
          { value: "curved", title: "\u0414\u0443\u0433\u0430", path: "M4 15C5 6 15 14 16 5" },
          { value: "elbowed", title: "90\xB0", path: "M4 15h6V5h6" }
        ],
        (mode) => {
          this.api.updateSelected(
            (el) => {
              el.curved = mode === "curved";
              el.elbowed = mode === "elbowed";
            },
            (st) => {
              st.curved = mode === "curved";
              st.elbowed = mode === "elbowed";
            }
          );
        }
      );
    }
    if (hasArrowheads) {
      const heads = [
        { value: "none", title: "\u041D\u0435\u0442", label: "\u2014" },
        { value: "arrow", title: "\u0421\u0442\u0440\u0435\u043B\u043A\u0430", label: "\u2192" },
        { value: "triangle", title: "\u0422\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A", label: "\u25B6" },
        { value: "circle", title: "\u0422\u043E\u0447\u043A\u0430", label: "\u25CF" },
        { value: "bar", title: "\u0417\u0430\u0441\u0435\u0447\u043A\u0430", label: "\u22A3" }
      ];
      this.addSeg("\u041D\u0430\u0447\u0430\u043B\u043E", primary.startArrowhead ?? "none", heads, (h) => {
        this.api.updateSelected(
          (el) => {
            el.startArrowhead = h;
          },
          (st) => {
            st.startArrowhead = h;
          }
        );
      });
      this.addSeg("\u041A\u043E\u043D\u0435\u0446", primary.endArrowhead ?? "arrow", heads, (h) => {
        this.api.updateSelected(
          (el) => {
            el.endArrowhead = h;
          },
          (st) => {
            st.endArrowhead = h;
          }
        );
      });
    }
    if (hasText) {
      this.addSeg(
        "\u0428\u0440\u0438\u0444\u0442",
        textSample.fontFamily,
        [
          { value: "normal", title: "\u041E\u0431\u044B\u0447\u043D\u044B\u0439", label: "\u0410\u0430" },
          { value: "hand", title: "\u0420\u0443\u043A\u043E\u043F\u0438\u0441\u043D\u044B\u0439", icon: "pen-tool" },
          { value: "mono", title: "\u041C\u043E\u043D\u043E\u0448\u0438\u0440\u0438\u043D\u043D\u044B\u0439", label: "{}" }
        ],
        (fontFamily) => {
          this.api.updateSelected(
            (el) => {
              el.fontFamily = fontFamily;
            },
            (st) => {
              st.fontFamily = fontFamily;
            }
          );
        }
      );
      const fSize = textSample.fontSize <= 17 ? 16 : textSample.fontSize <= 24 ? 20 : textSample.fontSize <= 32 ? 28 : 36;
      this.addSeg(
        "\u0420\u0430\u0437\u043C\u0435\u0440",
        fSize,
        [
          { value: 16, title: "16 px", label: "S" },
          { value: 20, title: "20 px", label: "M" },
          { value: 28, title: "28 px", label: "L" },
          { value: 36, title: "36 px", label: "XL" }
        ],
        (fontSize) => {
          this.api.updateSelected(
            (el) => {
              el.fontSize = fontSize;
            },
            (st) => {
              st.fontSize = fontSize;
            }
          );
        }
      );
      this.addSeg(
        "\u0412\u044B\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u043D\u0438\u0435",
        textSample.textAlign,
        [
          { value: "left", title: "\u0421\u043B\u0435\u0432\u0430", icon: "align-left" },
          { value: "center", title: "\u041F\u043E \u0446\u0435\u043D\u0442\u0440\u0443", icon: "align-center" },
          { value: "right", title: "\u0421\u043F\u0440\u0430\u0432\u0430", icon: "align-right" }
        ],
        (textAlign) => {
          this.api.updateSelected(
            (el) => {
              el.textAlign = textAlign;
            },
            (st) => {
              st.textAlign = textAlign;
            }
          );
        }
      );
    }
    this.addOpacityRow(primary.opacity);
  }
  getTitle(type) {
    const map = {
      rectangle: "\u041F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A",
      diamond: "\u0420\u043E\u043C\u0431",
      ellipse: "\u042D\u043B\u043B\u0438\u043F\u0441",
      arrow: "\u0421\u0442\u0440\u0435\u043B\u043A\u0430",
      line: "\u041B\u0438\u043D\u0438\u044F",
      text: "\u0422\u0435\u043A\u0441\u0442",
      image: "\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0430"
    };
    return map[type];
  }
  createSection(label) {
    const sec = this.doc.createElement("div");
    sec.className = "hub3d-insp-prop-sec";
    const lbl = this.doc.createElement("div");
    lbl.className = "hub3d-insp-prop-lbl";
    lbl.textContent = label;
    sec.appendChild(lbl);
    this.panelEl.appendChild(sec);
    return sec;
  }
  addStrokeSwatches(label, current, onSelect) {
    const sec = this.createSection(label);
    const grid = this.doc.createElement("div");
    grid.className = "hub3d-insp-swatch-grid";
    const palette = Array.from(/* @__PURE__ */ new Set([this.api.accentColor, ...STROKE_SWATCHES])).slice(0, 5);
    const norm = current.trim().toLowerCase();
    for (const c of palette) {
      const btn = this.doc.createElement("button");
      btn.type = "button";
      btn.className = "hub3d-insp-swatch" + (c.toLowerCase() === norm ? " is-active" : "");
      btn.style.setProperty("--sw-color", c);
      btn.style.backgroundColor = c;
      btn.addEventListener("click", () => onSelect(c));
      grid.appendChild(btn);
    }
    const picker = this.doc.createElement("label");
    picker.className = "hub3d-insp-swatch is-picker";
    picker.style.setProperty("--sw-color", normalizeHex(current));
    const input = this.doc.createElement("input");
    input.type = "color";
    input.value = normalizeHex(current);
    input.addEventListener("change", () => onSelect(input.value));
    picker.appendChild(input);
    grid.appendChild(picker);
    sec.appendChild(grid);
  }
  addBgSwatches(current, onSelect) {
    const sec = this.createSection("\u0424\u043E\u043D");
    const grid = this.doc.createElement("div");
    grid.className = "hub3d-insp-swatch-grid";
    const norm = (current || "transparent").trim().toLowerCase();
    for (const item of BG_SWATCHES.slice(0, 5)) {
      const btn = this.doc.createElement("button");
      btn.type = "button";
      btn.className = "hub3d-insp-swatch" + (item.value === "transparent" ? " is-transparent" : "") + (item.value.toLowerCase() === norm ? " is-active" : "");
      if (item.value !== "transparent") {
        btn.style.setProperty("--sw-color", item.preview);
        btn.style.backgroundColor = item.preview;
      }
      btn.addEventListener("click", () => onSelect(item.value));
      grid.appendChild(btn);
    }
    const picker = this.doc.createElement("label");
    picker.className = "hub3d-insp-swatch is-picker";
    picker.style.setProperty("--sw-color", normalizeHex(current));
    const input = this.doc.createElement("input");
    input.type = "color";
    input.value = normalizeHex(current);
    input.addEventListener("change", () => onSelect(hexToRgba(input.value, 0.22)));
    picker.appendChild(input);
    grid.appendChild(picker);
    sec.appendChild(grid);
  }
  addSeg(label, active, opts, onSelect) {
    const sec = this.createSection(label);
    const grp = this.doc.createElement("div");
    grp.className = "hub3d-insp-seg-grp";
    for (const o of opts) {
      const btn = this.doc.createElement("button");
      btn.type = "button";
      btn.className = "hub3d-insp-seg-btn" + (o.value === active ? " is-active" : "");
      btn.title = o.title;
      if (o.icon) {
        (0, import_obsidian.setIcon)(btn, o.icon);
      } else if (o.path) {
        const svg = this.doc.createElementNS(SVG_NS, "svg");
        svg.setAttribute("viewBox", "0 0 20 20");
        svg.setAttribute("class", "hub3d-insp-seg-svg");
        const p = this.doc.createElementNS(SVG_NS, "path");
        p.setAttribute("d", o.path);
        p.setAttribute("stroke", "currentColor");
        p.setAttribute("stroke-width", "1.7");
        p.setAttribute("stroke-linecap", "round");
        p.setAttribute("stroke-linejoin", "round");
        p.setAttribute("fill", o.fill ?? "none");
        svg.appendChild(p);
        btn.appendChild(svg);
      } else if (o.label) {
        btn.textContent = o.label;
      }
      btn.addEventListener("click", () => onSelect(o.value));
      grp.appendChild(btn);
    }
    sec.appendChild(grp);
  }
  addOpacityRow(current) {
    const sec = this.createSection("\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C");
    const row = this.doc.createElement("div");
    row.className = "hub3d-insp-opacity-row";
    const slider = this.doc.createElement("input");
    slider.type = "range";
    slider.min = "10";
    slider.max = "100";
    slider.step = "5";
    const val = clamp(Math.round(current), 10, 100);
    slider.value = String(val);
    const badge = this.doc.createElement("span");
    badge.className = "hub3d-insp-opacity-val";
    badge.textContent = `${val}%`;
    slider.addEventListener("input", () => {
      const next = clamp(Number(slider.value), 10, 100);
      badge.textContent = `${next}%`;
      this.api.onOpacityInput(next);
    });
    slider.addEventListener("change", () => this.api.onOpacityCommit());
    row.append(slider, badge);
    sec.appendChild(row);
  }
};

// src/inspector/sceneStore.ts
var import_obsidian2 = require("obsidian");
var IMAGE_EXTENSIONS2 = /* @__PURE__ */ new Set(["png", "jpg", "jpeg", "webp", "gif", "svg"]);
function isFiniteNum(v) {
  return typeof v === "number" && Number.isFinite(v);
}
function toNum(v, fallback = 0) {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  const parsed = Number(v);
  return Number.isFinite(parsed) ? parsed : fallback;
}
function extractImagesFromNote(app, file) {
  const items = [];
  const seen = /* @__PURE__ */ new Set();
  const cache = app.metadataCache.getFileCache(file);
  const embeds = cache?.embeds || [];
  for (const em of embeds) {
    const raw = String(em.link || "");
    const linkPath = (raw.split("#")[0] ?? "").split("|")[0]?.trim();
    if (!linkPath) continue;
    const target = app.metadataCache.getFirstLinkpathDest(linkPath, file.path);
    if (target instanceof import_obsidian2.TFile && IMAGE_EXTENSIONS2.has(target.extension.toLowerCase())) {
      if (!seen.has(target.path)) {
        seen.add(target.path);
        items.push({
          file: target,
          path: target.path,
          name: target.name,
          resourcePath: app.vault.adapter.getResourcePath(target.path)
        });
      }
    }
  }
  return items;
}
function normalizePathBounds(el) {
  if (!el.points || el.points.length === 0) return;
  const worldPts = el.points.map((p) => ({ x: el.x + p.x, y: el.y + p.y }));
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const p of worldPts) {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  }
  if (!Number.isFinite(minX) || !Number.isFinite(minY)) return;
  el.x = minX;
  el.y = minY;
  el.width = Math.max(1, maxX - minX);
  el.height = Math.max(1, maxY - minY);
  el.points = worldPts.map((p) => ({ x: p.x - minX, y: p.y - minY }));
}
function normalizeElement(raw, idx, accentColor) {
  const rawType = String(raw["type"] ?? "rectangle");
  const validTypes = [
    "rectangle",
    "diamond",
    "ellipse",
    "arrow",
    "line",
    "text",
    "image"
  ];
  let type = "rectangle";
  if (rawType === "rect") type = "rectangle";
  else if (validTypes.includes(rawType)) type = rawType;
  else return null;
  const id = typeof raw["id"] === "string" && raw["id"].trim().length > 0 ? raw["id"].trim() : generateElementId(type);
  if ((type === "arrow" || type === "line") && !Array.isArray(raw["points"]) && (isFiniteNum(raw["x1"]) || isFiniteNum(raw["x2"]))) {
    const x1 = toNum(raw["x1"], 0);
    const y1 = toNum(raw["y1"], 0);
    const x2 = toNum(raw["x2"], 100);
    const y2 = toNum(raw["y2"], 100);
    const routing = String(raw["routing"] ?? "straight");
    const pts = [{ x: 0, y: 0 }];
    if (routing === "curved" && isFiniteNum(raw["cx1"]) && isFiniteNum(raw["cy1"])) {
      const cx1 = toNum(raw["cx1"], (x1 + x2) / 2);
      const cy1 = toNum(raw["cy1"], y1);
      const cx2 = toNum(raw["cx2"], (x1 + x2) / 2);
      const cy2 = toNum(raw["cy2"], y2);
      pts.push({ x: Math.round((cx1 + cx2) / 2 - x1), y: Math.round((cy1 + cy2) / 2 - y1) });
    } else if (routing === "orthogonal" && Math.abs(x2 - x1) > 8 && Math.abs(y2 - y1) > 8) {
      const midX = Math.round((x2 - x1) / 2);
      pts.push({ x: midX, y: 0 }, { x: midX, y: Math.round(y2 - y1) });
    }
    pts.push({ x: Math.round(x2 - x1), y: Math.round(y2 - y1) });
    const el2 = {
      id,
      type,
      x: Math.round(x1),
      y: Math.round(y1),
      width: Math.max(4, Math.abs(x2 - x1)),
      height: Math.max(4, Math.abs(y2 - y1)),
      angle: 0,
      strokeColor: String(raw["stroke"] || raw["strokeColor"] || accentColor),
      backgroundColor: "transparent",
      fillStyle: "none",
      strokeWidth: toNum(raw["strokeWidth"], 2),
      strokeStyle: "solid",
      roughness: toNum(raw["roughness"], 0),
      opacity: toNum(raw["opacity"], 100),
      roundness: routing === "curved" ? 16 : 0,
      points: pts,
      startBinding: typeof raw["startElementId"] === "string" && raw["startElementId"] ? { elementId: String(raw["startElementId"]), focus: 0, gap: 4 } : null,
      endBinding: typeof raw["endElementId"] === "string" && raw["endElementId"] ? { elementId: String(raw["endElementId"]), focus: 0, gap: 4 } : null,
      startArrowhead: raw["startHead"] === "arrow" ? "arrow" : "none",
      endArrowhead: raw["endHead"] === "none" ? "none" : "arrow",
      curved: routing === "curved",
      elbowed: routing === "orthogonal",
      fontFamily: "normal",
      fontSize: 16,
      textAlign: "center",
      verticalAlign: "middle",
      locked: false,
      isDeleted: false,
      zIndex: isFiniteNum(raw["zIndex"]) ? raw["zIndex"] : idx,
      updated: toNum(raw["updated"], Date.now()),
      seed: hashStringSeed(id)
    };
    normalizePathBounds(el2);
    return el2;
  }
  const textVal = typeof raw["text"] === "string" ? raw["text"] : void 0;
  if (type === "text" && !textVal?.trim()) return null;
  let points;
  if (Array.isArray(raw["points"])) {
    points = raw["points"].map((pt) => {
      if (pt && typeof pt === "object") {
        const r = pt;
        return { x: toNum(r["x"], 0), y: toNum(r["y"], 0) };
      }
      return null;
    }).filter((p) => p !== null);
  }
  const rawFill = String(raw["fillStyle"] ?? "solid");
  const fillStyle = ["solid", "hachure", "cross-hatch", "none"].includes(rawFill) ? rawFill : "solid";
  const rawStrokeStyle = String(raw["strokeStyle"] ?? "solid");
  const strokeStyle = ["solid", "dashed", "dotted"].includes(rawStrokeStyle) ? rawStrokeStyle : "solid";
  const rawFont = String(raw["fontFamily"] ?? "normal");
  const fontFamily = ["hand", "normal", "mono"].includes(rawFont) ? rawFont : "normal";
  const rawTextAlign = String(raw["textAlign"] ?? (type === "text" ? "left" : "center"));
  const textAlign = ["left", "center", "right"].includes(rawTextAlign) ? rawTextAlign : "left";
  const rawVAlign = String(raw["verticalAlign"] ?? (type === "text" ? "top" : "middle"));
  const verticalAlign = ["top", "middle", "bottom"].includes(rawVAlign) ? rawVAlign : "middle";
  const el = {
    id,
    type,
    x: toNum(raw["x"], 0),
    y: toNum(raw["y"], 0),
    width: Math.max(4, toNum(raw["width"], type === "text" ? 160 : 120)),
    height: Math.max(4, toNum(raw["height"], type === "text" ? 40 : 80)),
    angle: toNum(raw["angle"], 0),
    strokeColor: String(
      raw["strokeColor"] ?? raw["stroke"] ?? raw["color"] ?? (type === "text" ? "#ffffff" : accentColor)
    ),
    backgroundColor: String(raw["backgroundColor"] ?? raw["fill"] ?? "transparent"),
    fillStyle,
    strokeWidth: toNum(raw["strokeWidth"], 2),
    strokeStyle,
    roughness: toNum(raw["roughness"], 0),
    opacity: Math.max(10, Math.min(100, toNum(raw["opacity"], 100))),
    roundness: toNum(raw["roundness"] ?? raw["borderRadius"], type === "rectangle" ? 8 : 0),
    points,
    startBinding: raw["startBinding"] ?? null,
    endBinding: raw["endBinding"] ?? null,
    startArrowhead: raw["startArrowhead"] ?? "none",
    endArrowhead: raw["endArrowhead"] ?? (type === "arrow" ? "arrow" : "none"),
    curved: Boolean(raw["curved"]),
    elbowed: Boolean(raw["elbowed"]),
    text: textVal,
    fontFamily,
    fontSize: Math.max(8, toNum(raw["fontSize"], 18)),
    textAlign,
    verticalAlign,
    autoResize: typeof raw["autoResize"] === "boolean" ? raw["autoResize"] : void 0,
    containerId: typeof raw["containerId"] === "string" ? raw["containerId"] : null,
    boundTextId: typeof raw["boundTextId"] === "string" ? raw["boundTextId"] : null,
    imagePath: typeof raw["imagePath"] === "string" ? raw["imagePath"] : void 0,
    aspectRatio: isFiniteNum(raw["aspectRatio"]) ? raw["aspectRatio"] : void 0,
    locked: Boolean(raw["locked"]),
    isDeleted: Boolean(raw["isDeleted"]),
    zIndex: isFiniteNum(raw["zIndex"]) ? raw["zIndex"] : idx,
    updated: toNum(raw["updated"], Date.now()),
    seed: isFiniteNum(raw["seed"]) ? raw["seed"] : hashStringSeed(id)
  };
  if (type === "arrow" || type === "line") normalizePathBounds(el);
  return el;
}
function migrateBoardEntry(rawBoard, accentColor) {
  if (!rawBoard) return createEmptyScene(accentColor);
  if (typeof rawBoard === "object" && !Array.isArray(rawBoard) && rawBoard.version === 2) {
    const rec = rawBoard;
    const rawElements = Array.isArray(rec["elements"]) ? rec["elements"] : [];
    const elements2 = [];
    rawElements.forEach((item, i) => {
      if (item && typeof item === "object") {
        const parsed = normalizeElement(item, i, accentColor);
        if (parsed && !parsed.isDeleted) elements2.push(parsed);
      }
    });
    const baseState = createDefaultAppState(accentColor);
    if (rec["appState"] && typeof rec["appState"] === "object") {
      const st = rec["appState"];
      if (isFiniteNum(st.scrollX)) baseState.scrollX = st.scrollX;
      if (isFiniteNum(st.scrollY)) baseState.scrollY = st.scrollY;
      if (isFiniteNum(st.zoom)) baseState.zoom = Math.max(0.1, Math.min(10, st.zoom));
      if (typeof st.grid === "boolean") baseState.grid = st.grid;
      if (isFiniteNum(st.gridSize)) baseState.gridSize = st.gridSize;
      if (typeof st.snapToObjects === "boolean") baseState.snapToObjects = st.snapToObjects;
      if (typeof st.keepToolActive === "boolean") baseState.keepToolActive = st.keepToolActive;
      if (typeof st.activeTool === "string") baseState.activeTool = st.activeTool;
      if (st.currentStyle && typeof st.currentStyle === "object") {
        baseState.currentStyle = { ...baseState.currentStyle, ...st.currentStyle };
      }
    }
    return {
      version: 2,
      title: typeof rec["title"] === "string" ? rec["title"] : void 0,
      deleted: rec["deleted"] === true ? true : void 0,
      elements: elements2,
      appState: baseState
    };
  }
  const rawList = Array.isArray(rawBoard) ? rawBoard : typeof rawBoard === "object" && Array.isArray(rawBoard.elements) ? rawBoard.elements : [];
  const elements = [];
  rawList.forEach((item, i) => {
    if (item && typeof item === "object") {
      const parsed = normalizeElement(item, i, accentColor);
      if (parsed && !parsed.isDeleted) elements.push(parsed);
    }
  });
  return { version: 2, elements, appState: createDefaultAppState(accentColor) };
}
var SceneStore = class {
  constructor(app, file, accentColor, win) {
    this.debounceTimer = null;
    this.pendingMap = null;
    this.saveQueue = Promise.resolve();
    this.app = app;
    this.file = file;
    this.accentColor = accentColor;
    this.win = win;
  }
  loadScenes() {
    const cache = this.app.metadataCache.getFileCache(this.file);
    const fm = cache?.frontmatter ?? {};
    const raw = fm["\u0441\u0445\u0435\u043C\u044B_\u0430\u043D\u043D\u043E\u0442\u0430\u0446\u0438\u0438"];
    const map = /* @__PURE__ */ new Map();
    if (raw && typeof raw === "object" && !Array.isArray(raw)) {
      for (const [key, entry] of Object.entries(raw)) {
        map.set(key, migrateBoardEntry(entry, this.accentColor));
      }
    }
    return map;
  }
  scheduleSave(scenesMap, delayMs = 450) {
    this.pendingMap = this.cloneMap(scenesMap);
    if (this.debounceTimer !== null) {
      this.win.clearTimeout(this.debounceTimer);
    }
    this.debounceTimer = this.win.setTimeout(() => {
      this.debounceTimer = null;
      const toWrite = this.pendingMap;
      this.pendingMap = null;
      if (toWrite) {
        void this.writeScenes(toWrite).catch((e) => this.reportError(e));
      }
    }, delayMs);
  }
  async flushSave(scenesMap) {
    if (this.debounceTimer !== null) {
      this.win.clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    const toWrite = scenesMap ? this.cloneMap(scenesMap) : this.pendingMap;
    this.pendingMap = null;
    if (toWrite) {
      await this.writeScenes(toWrite);
    } else {
      await this.saveQueue;
    }
  }
  cloneMap(map) {
    const out = /* @__PURE__ */ new Map();
    for (const [k, s] of map.entries()) {
      out.set(k, {
        version: 2,
        title: s.title,
        deleted: s.deleted,
        elements: s.elements.map((el) => cloneSceneElement(el)),
        appState: { ...s.appState, currentStyle: { ...s.appState.currentStyle } }
      });
    }
    return out;
  }
  serializeScene(scene) {
    if (scene.deleted) {
      return { version: 2, deleted: true };
    }
    const activeElements = scene.elements.filter((el) => !el.isDeleted).sort((a, b) => a.zIndex - b.zIndex).map((el, idx) => {
      const clean = {
        id: el.id,
        type: el.type,
        x: Math.round(el.x * 100) / 100,
        y: Math.round(el.y * 100) / 100,
        width: Math.max(1, Math.round(el.width * 100) / 100),
        height: Math.max(1, Math.round(el.height * 100) / 100),
        angle: Math.round((el.angle || 0) * 1e4) / 1e4,
        strokeColor: el.strokeColor,
        backgroundColor: el.backgroundColor,
        fillStyle: el.fillStyle,
        strokeWidth: el.strokeWidth,
        strokeStyle: el.strokeStyle,
        roughness: el.roughness,
        opacity: el.opacity,
        roundness: el.roundness,
        fontFamily: el.fontFamily,
        fontSize: el.fontSize,
        textAlign: el.textAlign,
        verticalAlign: el.verticalAlign,
        locked: Boolean(el.locked),
        zIndex: idx,
        updated: el.updated || Date.now()
      };
      if (el.points && el.points.length > 0) {
        clean["points"] = el.points.map((p) => ({
          x: Math.round(p.x * 100) / 100,
          y: Math.round(p.y * 100) / 100
        }));
      }
      if (el.startBinding) clean["startBinding"] = el.startBinding;
      if (el.endBinding) clean["endBinding"] = el.endBinding;
      if (el.startArrowhead && el.startArrowhead !== "none") clean["startArrowhead"] = el.startArrowhead;
      if (el.endArrowhead && el.endArrowhead !== "none") clean["endArrowhead"] = el.endArrowhead;
      if (el.curved) clean["curved"] = true;
      if (el.elbowed) clean["elbowed"] = true;
      if (typeof el.text === "string" && el.text.length > 0) clean["text"] = el.text;
      if (typeof el.autoResize === "boolean") clean["autoResize"] = el.autoResize;
      if (el.containerId) clean["containerId"] = el.containerId;
      if (el.boundTextId) clean["boundTextId"] = el.boundTextId;
      if (el.imagePath) clean["imagePath"] = el.imagePath;
      if (typeof el.aspectRatio === "number" && el.aspectRatio > 0) clean["aspectRatio"] = Number(el.aspectRatio.toFixed(4));
      return clean;
    });
    const out = {
      version: 2,
      elements: activeElements,
      appState: {
        scrollX: Math.round(scene.appState.scrollX),
        scrollY: Math.round(scene.appState.scrollY),
        zoom: Number(scene.appState.zoom.toFixed(3)),
        grid: scene.appState.grid,
        gridSize: scene.appState.gridSize,
        snapToObjects: scene.appState.snapToObjects,
        keepToolActive: scene.appState.keepToolActive,
        activeTool: scene.appState.activeTool,
        currentStyle: { ...scene.appState.currentStyle }
      }
    };
    if (scene.title?.trim()) out["title"] = scene.title.trim();
    return out;
  }
  async writeScenes(scenesMap) {
    const singleEmptyDefaultBoard = scenesMap.size === 1 && scenesMap.has("__board_1__") && !scenesMap.get("__board_1__")?.deleted && !scenesMap.get("__board_1__")?.title?.trim() && !scenesMap.get("__board_1__")?.elements.some((el) => !el.isDeleted);
    const payload = {};
    if (!singleEmptyDefaultBoard) {
      for (const [key, scene] of scenesMap.entries()) {
        if (scene.deleted || key.startsWith("__board_") || Boolean(scene.title?.trim()) || scene.elements.some((el) => !el.isDeleted)) {
          payload[key] = this.serializeScene(scene);
        }
      }
    }
    const op = this.saveQueue.then(async () => {
      if (Object.keys(payload).length === 0) {
        const existingFm = this.app.metadataCache.getFileCache(this.file)?.frontmatter;
        if (!existingFm || existingFm["\u0441\u0445\u0435\u043C\u044B_\u0430\u043D\u043D\u043E\u0442\u0430\u0446\u0438\u0438"] === void 0) return;
      }
      await this.app.fileManager.processFrontMatter(this.file, (fm) => {
        if (Object.keys(payload).length === 0) {
          delete fm["\u0441\u0445\u0435\u043C\u044B_\u0430\u043D\u043D\u043E\u0442\u0430\u0446\u0438\u0438"];
        } else {
          fm["\u0441\u0445\u0435\u043C\u044B_\u0430\u043D\u043D\u043E\u0442\u0430\u0446\u0438\u0438"] = payload;
        }
      });
    });
    this.saveQueue = op.catch(() => void 0);
    await op;
  }
  reportError(e) {
    new import_obsidian2.Notice("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0441\u0445\u0435\u043C\u044B: " + (e instanceof Error ? e.message : String(e)));
  }
};

// src/inspector/canvasOverlay.ts
function clamp2(v, min, max) {
  return Math.min(max, Math.max(min, v));
}
function isTextContainer(el) {
  return el.type === "rectangle" || el.type === "diamond" || el.type === "ellipse";
}
var SCHEMA_IMAGE_EXTS = /* @__PURE__ */ new Set(["png", "jpg", "jpeg", "webp", "gif", "svg"]);
var VaultImagePickerModal = class extends import_obsidian3.FuzzySuggestModal {
  constructor(app, onChoose) {
    super(app);
    this.onChoose = onChoose;
    this.setPlaceholder("\u0412\u044B\u0431\u0435\u0440\u0438 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443 \u0438\u0437 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430\u2026");
  }
  getItems() {
    return this.app.vault.getFiles().filter((f) => SCHEMA_IMAGE_EXTS.has(f.extension.toLowerCase())).sort((a, b) => b.stat.mtime - a.stat.mtime);
  }
  getItemText(item) {
    return item.path;
  }
  onChooseItem(item) {
    this.onChoose(item);
  }
};
var NoteSchemaOverlay = class {
  constructor(app, parentEl, file, onClose) {
    this.toolBtns = /* @__PURE__ */ new Map();
    this.arrowMagnetEnabled = false;
    this.images = [];
    this.slides = [];
    this.activeIndex = 0;
    this.accentColor = "#9c83e8";
    this.scenes = /* @__PURE__ */ new Map();
    this.bgImages = /* @__PURE__ */ new Map();
    this.elementImages = /* @__PURE__ */ new Map();
    this.selectedIds = /* @__PURE__ */ new Set();
    this.history = new SceneHistory();
    this.editingElementId = null;
    this.textSession = null;
    this.activeTool = "hand";
    this.interaction = null;
    this.marqueeBox = null;
    this.snapGuides = [];
    this.bindingHighlight = null;
    this.eraserTrail = [];
    this.rafId = null;
    this.floatRafId = null;
    this.floatOffsetY = 0;
    this.vpWidth = 1;
    this.vpHeight = 1;
    this.dpr = 1;
    this.spacePressed = false;
    this.gridPattern = null;
    this.gridPatternStep = 0;
    this.resizeObserver = null;
    this.propsCtrl = null;
    this.app = app;
    this.parentEl = parentEl;
    this.file = file;
    this.onCloseCallback = onClose;
    this.doc = parentEl.ownerDocument;
    const win = this.doc.defaultView;
    if (!win) throw new Error("\u041D\u0435\u0442 \u043E\u043A\u043D\u0430 \u0434\u043B\u044F \u0438\u043D\u0441\u043F\u0435\u043A\u0442\u043E\u0440\u0430");
    this.win = win;
    this.accentColor = this.resolveAccentColor();
    this.images = extractImagesFromNote(app, file);
    this.store = new SceneStore(app, file, this.accentColor, win);
  }
  open() {
    this.rootEl = this.parentEl.createDiv({ cls: "hub3d-insp-overlay" });
    this.rootEl.style.setProperty("--hub3d-accent", this.accentColor);
    this.scenes = this.store.loadScenes();
    this.rebuildSlides();
    this.topIslandEl = this.rootEl.createDiv({ cls: "hub3d-insp-top-island" });
    this.renderTopIsland();
    this.viewportEl = this.rootEl.createDiv({ cls: "hub3d-insp-viewport" });
    if (this.slides.length === 0) {
      this.rootEl.createDiv({ cls: "hub3d-insp-empty", text: "\u0412 \u044D\u0442\u043E\u0439 \u0437\u0430\u043C\u0435\u0442\u043A\u0435 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442\u043E\u0432" });
      return;
    }
    this.canvasEl = this.viewportEl.createEl("canvas", { cls: "hub3d-insp-canvas" });
    const context = this.canvasEl.getContext("2d");
    if (!context) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0437\u0434\u0430\u0442\u044C 2D \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442");
    this.ctx = context;
    this.textEditor = new CanvasTextEditor(this.viewportEl);
    this.emptyCtaEl = this.rootEl.createDiv({ cls: "hub3d-insp-empty-cta is-hidden" });
    this.renderEmptyCta();
    this.imgPopoverEl = this.rootEl.createDiv({ cls: "hub3d-insp-img-popover is-hidden" });
    this.renderBottomDock();
    this.initSubPanels();
    this.bindCanvasEvents();
    this.bindKeyboardEvents();
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.viewportEl);
    this.handleResize();
    void this.loadActiveSlide();
  }
  initSubPanels() {
    this.propsCtrl = new InspectorPropertiesController({
      rootEl: this.rootEl,
      viewportEl: this.viewportEl,
      accentColor: this.accentColor,
      getScene: () => this.scene,
      getSelected: () => this.getSelectedElements(),
      isBusy: () => this.editingElementId !== null || this.interaction !== null,
      updateSelected: (mEl, mSt) => this.updateSelected(mEl, mSt),
      onOpacityInput: (val) => {
        if (!this.history.hasPendingTransaction()) {
          this.history.beginTransaction(this.scene.elements, this.selectedIds);
        }
        for (const el of this.getSelectedElements()) {
          el.opacity = val;
          el.updated = Date.now();
        }
        this.scene.appState.currentStyle.opacity = val;
        this.scheduleRender();
      },
      onOpacityCommit: () => this.commitScene(),
      onDuplicate: () => this.duplicateSelection(),
      onLayer: (dir) => this.changeLayerOrder(dir),
      onDelete: () => this.deleteSelection()
    });
  }
  onSelectionOrSceneUpdated() {
    this.updateHistoryButtons();
    this.propsCtrl?.refresh();
    this.updateEmptyCta();
  }
  destroy() {
    this.propsCtrl?.destroy();
    this.propsCtrl = null;
    if (this.keyHandler) this.win.removeEventListener("keydown", this.keyHandler);
    if (this.keyUpHandler) this.win.removeEventListener("keyup", this.keyUpHandler);
    if (this.pasteHandler) this.doc.removeEventListener("paste", this.pasteHandler, true);
    if (this.rafId !== null) this.win.cancelAnimationFrame(this.rafId);
    if (this.floatRafId !== null) this.win.cancelAnimationFrame(this.floatRafId);
    this.resizeObserver?.disconnect();
    if (this.textEditor?.isOpen()) this.textEditor.close(true);
    void this.store.flushSave(this.scenes);
    this.rootEl?.remove();
  }
  close() {
    this.destroy();
    this.onCloseCallback();
  }
  resolveAccentColor() {
    const fm = this.app.metadataCache.getFileCache(this.file)?.frontmatter ?? {};
    const progs = Array.isArray(fm["\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B"]) ? fm["\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B"] : fm["\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B"] ? [fm["\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B"]] : [];
    const firstProg = typeof progs[0] === "string" ? progs[0].trim() : "";
    const baseColor = firstProg ? getProgramColor(firstProg) : "#9c83e8";
    const topics = Array.isArray(fm["\u0442\u0435\u043C\u044B"]) ? fm["\u0442\u0435\u043C\u044B"] : fm["\u0442\u0435\u043C\u044B"] ? [fm["\u0442\u0435\u043C\u044B"]] : [];
    const rawTopic = typeof topics[0] === "string" ? mapTopic(topics[0]) : "";
    const rootTopic = topicParts(rawTopic)[0] ?? "";
    return rootTopic ? getTopicAccentColor(baseColor, rootTopic) : baseColor;
  }
  rebuildSlides() {
    const next = [];
    const seen = /* @__PURE__ */ new Set();
    for (const img of this.images) {
      const sc = this.scenes.get(img.name);
      if (sc?.deleted) continue;
      seen.add(img.name);
      next.push({
        key: img.name,
        label: sc?.title || String(next.length + 1),
        kind: "image",
        image: img
      });
    }
    for (const [key, sc] of this.scenes.entries()) {
      if (sc.deleted || seen.has(key)) continue;
      next.push({
        key,
        label: sc.title || String(next.length + 1),
        kind: "board"
      });
    }
    if (next.length === 0) {
      const key = "__board_1__";
      if (!this.scenes.has(key)) this.scenes.set(key, createEmptyScene(this.accentColor));
      next.push({ key, label: "1", kind: "board" });
    }
    this.slides = next;
    this.activeIndex = clamp2(this.activeIndex, 0, Math.max(0, next.length - 1));
  }
  renderTopIsland() {
    const top = this.topIslandEl;
    top.empty();
    const backBtn = top.createEl("button", { cls: "hub3d-crumb-btn hub3d-back-btn", text: "\u2190 \u041D\u0430\u0437\u0430\u0434" });
    backBtn.title = "\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043D\u0430 \u0445\u043E\u043B\u0441\u0442 (Esc)";
    backBtn.addEventListener("click", () => this.close());
    top.createSpan({ cls: "hub3d-crumb-sep", text: "/" });
    top.createSpan({ cls: "hub3d-insp-title", text: this.file.basename });
    const switcher = top.createDiv({ cls: "hub3d-insp-switcher" });
    this.slides.forEach((slide, idx) => {
      const btn = switcher.createEl("button", {
        cls: "hub3d-crumb-btn" + (idx === this.activeIndex ? " is-current" : ""),
        text: slide.label
      });
      const baseTitle = slide.kind === "board" ? `\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u0430\u044F \u0441\u0445\u0435\u043C\u0430 ${idx + 1}` : `\u0421\u0445\u0435\u043C\u0430 ${idx + 1}: ${slide.key}`;
      btn.title = `${baseTitle} (\u0434\u0432\u043E\u0439\u043D\u043E\u0439 \u043A\u043B\u0438\u043A \u2014 \u043F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C)`;
      btn.addEventListener("click", () => {
        if (this.activeIndex === idx) return;
        this.activeIndex = idx;
        this.renderTopIsland();
        void this.loadActiveSlide();
      });
      btn.addEventListener("dblclick", (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.startSlideRename(slide, btn);
      });
    });
    const addBoardBtn = switcher.createEl("button", { cls: "hub3d-crumb-btn", text: "+" });
    addBoardBtn.title = "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043D\u043E\u0432\u0443\u044E \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u0441\u0445\u0435\u043C\u0443";
    addBoardBtn.addEventListener("click", () => this.createNewBoard());
    if (this.slides.length > 1) {
      const delTabBtn = switcher.createEl("button", { cls: "hub3d-crumb-btn hub3d-insp-tab-del", text: "\xD7" });
      delTabBtn.title = "\u0421\u043A\u0440\u044B\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0443\u044E \u0432\u043A\u043B\u0430\u0434\u043A\u0443";
      delTabBtn.addEventListener("click", () => this.hideActiveSlide());
    }
    const fitBtn = top.createEl("button", { cls: "hub3d-crumb-btn", text: "\u2316" });
    fitBtn.title = "\u0412\u043F\u0438\u0441\u0430\u0442\u044C \u0441\u0445\u0435\u043C\u0443 \u0432 \u044D\u043A\u0440\u0430\u043D";
    fitBtn.addEventListener("click", () => this.fitToScreen());
  }
  startSlideRename(slide, btn) {
    const input = this.doc.createElement("input");
    input.type = "text";
    input.className = "hub3d-insp-tab-input";
    input.value = this.scenes.get(slide.key)?.title ?? slide.label;
    btn.replaceWith(input);
    let finished = false;
    const finish = (commit) => {
      if (finished) return;
      finished = true;
      if (commit) {
        const nextTitle = input.value.trim();
        let sc = this.scenes.get(slide.key);
        if (!sc) {
          sc = createEmptyScene(this.accentColor);
          this.scenes.set(slide.key, sc);
        }
        sc.title = nextTitle || void 0;
        this.rebuildSlides();
        this.store.scheduleSave(this.scenes);
      }
      this.renderTopIsland();
    };
    input.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter") {
        e.preventDefault();
        finish(true);
      } else if (e.key === "Escape") {
        e.preventDefault();
        finish(false);
      }
    });
    input.addEventListener("blur", () => finish(true));
    input.focus();
    input.select();
  }
  createNewBoard() {
    let n = 1;
    let key = `__board_${n}__`;
    while (this.scenes.has(key)) {
      n++;
      key = `__board_${n}__`;
    }
    this.scenes.set(key, createEmptyScene(this.accentColor));
    this.rebuildSlides();
    this.activeIndex = Math.max(0, this.slides.findIndex((s) => s.key === key));
    this.store.scheduleSave(this.scenes);
    this.renderTopIsland();
    void this.loadActiveSlide();
  }
  hideActiveSlide() {
    const slide = this.slides[this.activeIndex];
    if (!slide || this.slides.length <= 1) return;
    if (slide.kind === "image") {
      const sc = this.scenes.get(slide.key) ?? createEmptyScene(this.accentColor);
      sc.deleted = true;
      sc.elements = [];
      this.scenes.set(slide.key, sc);
    } else {
      this.scenes.delete(slide.key);
    }
    this.rebuildSlides();
    this.store.scheduleSave(this.scenes);
    this.renderTopIsland();
    void this.loadActiveSlide();
  }
  renderBottomDock() {
    this.dockEl = this.rootEl.createDiv({ cls: "hub3d-insp-bottom-dock" });
    const tools = [
      { id: "hand", icon: "hand", title: "\u0420\u0443\u043A\u0430 (H)" },
      { id: "select", icon: "mouse-pointer-2", title: "\u0412\u044B\u0431\u043E\u0440 (V)" },
      { id: "rectangle", icon: "square", title: "\u041F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A (R)" },
      { id: "diamond", icon: "diamond", title: "\u0420\u043E\u043C\u0431 (D)" },
      { id: "ellipse", icon: "circle", title: "\u042D\u043B\u043B\u0438\u043F\u0441 (O)" },
      { id: "arrow", icon: "arrow-right", title: "\u0421\u0442\u0440\u0435\u043B\u043A\u0430 (A)" },
      { id: "line", icon: "minus", title: "\u041B\u0438\u043D\u0438\u044F (L)" },
      { id: "text", icon: "type", title: "\u0422\u0435\u043A\u0441\u0442 (T)" },
      { id: "eraser", icon: "eraser", title: "\u041B\u0430\u0441\u0442\u0438\u043A (E)" }
    ];
    for (const t of tools) {
      const btn = this.dockEl.createEl("button", { cls: "hub3d-dock-btn hub3d-insp-tool-btn" });
      btn.title = t.title;
      (0, import_obsidian3.setIcon)(btn, t.icon);
      btn.addEventListener("click", () => this.setTool(t.id));
      this.toolBtns.set(t.id, btn);
    }
    this.dockEl.createSpan({ cls: "hub3d-insp-dock-sep" });
    this.undoBtn = this.dockEl.createEl("button", { cls: "hub3d-dock-btn hub3d-insp-tool-btn" });
    this.undoBtn.title = "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C (Ctrl+Z)";
    (0, import_obsidian3.setIcon)(this.undoBtn, "undo-2");
    this.undoBtn.addEventListener("click", () => this.undo());
    this.redoBtn = this.dockEl.createEl("button", { cls: "hub3d-dock-btn hub3d-insp-tool-btn" });
    this.redoBtn.title = "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C (Ctrl+Y)";
    (0, import_obsidian3.setIcon)(this.redoBtn, "redo-2");
    this.redoBtn.addEventListener("click", () => this.redo());
    this.dockEl.createSpan({ cls: "hub3d-insp-dock-sep" });
    this.magnetBtn = this.dockEl.createEl("button", { cls: "hub3d-dock-btn hub3d-insp-tool-btn" });
    this.magnetBtn.title = "\u041C\u0430\u0433\u043D\u0438\u0442 \u0441\u0442\u0440\u0435\u043B\u043E\u043A (M \u0438\u043B\u0438 \u0443\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 Alt)";
    (0, import_obsidian3.setIcon)(this.magnetBtn, "magnet");
    this.magnetBtn.addEventListener("click", () => this.setArrowMagnet(!this.arrowMagnetEnabled));
    this.imgPickBtn = this.dockEl.createEl("button", { cls: "hub3d-dock-btn hub3d-insp-tool-btn" });
    this.imgPickBtn.title = "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443 \u043D\u0430 \u044D\u0442\u0443 \u0441\u0445\u0435\u043C\u0443";
    (0, import_obsidian3.setIcon)(this.imgPickBtn, "image-plus");
    this.imgPickBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggleImagePopover();
    });
    const openBtn = this.dockEl.createEl("button", { cls: "hub3d-dock-btn", text: "\u0417\u0430\u043C\u0435\u0442\u043A\u0430" });
    openBtn.addEventListener("click", () => {
      this.close();
      void this.app.workspace.openLinkText(this.file.path, "", false);
    });
  }
  toggleImagePopover(force) {
    if (!this.imgPopoverEl) return;
    const show = force !== void 0 ? force : this.imgPopoverEl.hasClass("is-hidden");
    this.imgPickBtn?.toggleClass("is-active", show);
    if (!show) {
      this.imgPopoverEl.addClass("is-hidden");
      return;
    }
    this.renderImagePopover();
    this.imgPopoverEl.removeClass("is-hidden");
  }
  renderEmptyCta() {
    this.emptyCtaEl.empty();
    this.emptyCtaEl.createDiv({ cls: "hub3d-insp-empty-title", text: "\u041F\u0443\u0441\u0442\u043E\u0439 \u0445\u043E\u043B\u0441\u0442" });
    this.emptyCtaEl.createDiv({
      cls: "hub3d-insp-empty-hint",
      text: "\u0412\u0441\u0442\u0430\u0432\u044C \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442 \u0447\u0435\u0440\u0435\u0437 Ctrl+V, \u043F\u0435\u0440\u0435\u0442\u0430\u0449\u0438 \u0444\u0430\u0439\u043B \u0441\u044E\u0434\u0430 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 \u043D\u0438\u0436\u0435"
    });
    const actions = this.emptyCtaEl.createDiv({ cls: "hub3d-insp-empty-actions" });
    const pasteBtn = actions.createEl("button", { type: "button", cls: "hub3d-dock-btn is-primary hub3d-insp-act-btn" });
    (0, import_obsidian3.setIcon)(pasteBtn.createSpan({ cls: "hub3d-style-btn-icon" }), "clipboard-paste");
    pasteBtn.createSpan({ text: "\u0418\u0437 \u0431\u0443\u0444\u0435\u0440\u0430" });
    pasteBtn.addEventListener("click", () => void this.pasteImageFromClipboard());
    const diskBtn = actions.createEl("button", { type: "button", cls: "hub3d-dock-btn hub3d-insp-act-btn" });
    (0, import_obsidian3.setIcon)(diskBtn.createSpan({ cls: "hub3d-style-btn-icon" }), "upload");
    diskBtn.createSpan({ text: "\u0421 \u0434\u0438\u0441\u043A\u0430" });
    diskBtn.addEventListener("click", () => this.pickDiskImageFiles());
    const vaultBtn = actions.createEl("button", { type: "button", cls: "hub3d-dock-btn hub3d-insp-act-btn" });
    (0, import_obsidian3.setIcon)(vaultBtn.createSpan({ cls: "hub3d-style-btn-icon" }), "image");
    vaultBtn.createSpan({ text: "\u0418\u0437 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430" });
    vaultBtn.addEventListener("click", () => this.openVaultImagePicker());
  }
  updateEmptyCta() {
    if (!this.emptyCtaEl) return;
    const slide = this.slides[this.activeIndex];
    const hasElements = Boolean(this.scene?.elements.some((el) => !el.isDeleted));
    const show = slide?.kind === "board" && !hasElements && this.editingElementId === null && this.interaction === null;
    this.emptyCtaEl.toggleClass("is-hidden", !show);
  }
  renderImagePopover() {
    this.imgPopoverEl.empty();
    this.imgPopoverEl.createDiv({ cls: "hub3d-pop-header", text: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443 \u043D\u0430 \u0441\u0445\u0435\u043C\u0443" });
    const quickRow = this.imgPopoverEl.createDiv({ cls: "hub3d-insp-img-actions" });
    const pasteBtn = quickRow.createEl("button", { type: "button", cls: "hub3d-dock-btn hub3d-insp-act-btn" });
    (0, import_obsidian3.setIcon)(pasteBtn.createSpan({ cls: "hub3d-style-btn-icon" }), "clipboard-paste");
    pasteBtn.createSpan({ text: "\u0411\u0443\u0444\u0435\u0440" });
    pasteBtn.title = "\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0438\u0437 \u0431\u0443\u0444\u0435\u0440\u0430 \u043E\u0431\u043C\u0435\u043D\u0430 (Ctrl+V)";
    pasteBtn.addEventListener("click", () => {
      this.toggleImagePopover(false);
      void this.pasteImageFromClipboard();
    });
    const diskBtn = quickRow.createEl("button", { type: "button", cls: "hub3d-dock-btn hub3d-insp-act-btn" });
    (0, import_obsidian3.setIcon)(diskBtn.createSpan({ cls: "hub3d-style-btn-icon" }), "upload");
    diskBtn.createSpan({ text: "\u0421 \u0434\u0438\u0441\u043A\u0430" });
    diskBtn.title = "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0444\u0430\u0439\u043B(\u044B) \u043D\u0430 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0435";
    diskBtn.addEventListener("click", () => {
      this.toggleImagePopover(false);
      this.pickDiskImageFiles();
    });
    const vaultBtn = quickRow.createEl("button", { type: "button", cls: "hub3d-dock-btn hub3d-insp-act-btn" });
    (0, import_obsidian3.setIcon)(vaultBtn.createSpan({ cls: "hub3d-style-btn-icon" }), "image");
    vaultBtn.createSpan({ text: "\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435" });
    vaultBtn.title = "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443 \u0438\u0437 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 Obsidian";
    vaultBtn.addEventListener("click", () => {
      this.toggleImagePopover(false);
      this.openVaultImagePicker();
    });
    if (this.images.length > 0) {
      const list = this.imgPopoverEl.createDiv({ cls: "hub3d-insp-img-list" });
      for (const item of this.images) {
        const row = list.createEl("button", { type: "button", cls: "hub3d-insp-img-row" });
        const thumb = row.createEl("img", { cls: "hub3d-insp-img-thumb" });
        thumb.src = item.resourcePath;
        row.createSpan({ cls: "hub3d-insp-img-name", text: item.name });
        row.addEventListener("click", () => {
          this.toggleImagePopover(false);
          void this.addImageElementToScene(item.path, item.resourcePath);
        });
      }
    }
    this.imgPopoverEl.createDiv({
      cls: "hub3d-pop-sub",
      text: "\u0422\u0430\u043A\u0436\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 Ctrl+V \u0438 \u043F\u0435\u0440\u0435\u0442\u0430\u0441\u043A\u0438\u0432\u0430\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u043E\u0432 \u043D\u0430 \u0445\u043E\u043B\u0441\u0442"
    });
  }
  openVaultImagePicker() {
    new VaultImagePickerModal(this.app, (file) => {
      const resUrl = this.app.vault.adapter.getResourcePath(file.path);
      void this.addImageElementToScene(file.path, resUrl);
    }).open();
  }
  pickDiskImageFiles() {
    const input = this.doc.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.multiple = true;
    input.addEventListener("change", () => {
      const files = Array.from(input.files ?? []);
      if (files.length > 0) void this.importImageBlobs(files);
    });
    input.click();
  }
  async pasteImageFromClipboard() {
    try {
      if (!navigator.clipboard?.read) {
        new import_obsidian3.Notice("\u041D\u0430\u0436\u043C\u0438 Ctrl+V, \u0447\u0442\u043E\u0431\u044B \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442 \u0438\u0437 \u0431\u0443\u0444\u0435\u0440\u0430");
        return;
      }
      const items = await navigator.clipboard.read();
      for (const item of items) {
        const imgType = item.types.find((t) => t.startsWith("image/"));
        if (imgType) {
          const blob = await item.getType(imgType);
          await this.importImageBlobs([blob]);
          return;
        }
      }
      new import_obsidian3.Notice("\u0412 \u0431\u0443\u0444\u0435\u0440\u0435 \u043E\u0431\u043C\u0435\u043D\u0430 \u043D\u0435\u0442 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0438");
    } catch {
      new import_obsidian3.Notice("\u041D\u0430\u0436\u043C\u0438 Ctrl+V, \u0447\u0442\u043E\u0431\u044B \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442 \u0438\u0437 \u0431\u0443\u0444\u0435\u0440\u0430");
    }
  }
  async ensureFolderExists(folderPath) {
    let current = "";
    for (const part of (0, import_obsidian3.normalizePath)(folderPath).split("/")) {
      current = current ? `${current}/${part}` : part;
      const found = this.app.vault.getAbstractFileByPath(current);
      if (!found) {
        await this.app.vault.createFolder(current);
      } else if (!(found instanceof import_obsidian3.TFolder)) {
        throw new Error(`\u041F\u0443\u0442\u044C \u0437\u0430\u043D\u044F\u0442 \u0444\u0430\u0439\u043B\u043E\u043C: ${current}`);
      }
    }
  }
  async saveImageBlobToVault(blob, originalName) {
    const extMap = {
      "image/png": "png",
      "image/jpeg": "jpg",
      "image/webp": "webp",
      "image/gif": "gif",
      "image/svg+xml": "svg"
    };
    const fromName = originalName?.split(".").pop()?.toLowerCase() ?? "";
    const ext = SCHEMA_IMAGE_EXTS.has(fromName) ? fromName : extMap[blob.type] || "png";
    const suffix = Math.random().toString(36).slice(2, 6);
    const fileName = `schema-${Date.now()}-${suffix}.${ext}`;
    const targetPath = await this.app.fileManager.getAvailablePathForAttachment(fileName, this.file.path);
    const slashIdx = targetPath.lastIndexOf("/");
    if (slashIdx > 0) {
      await this.ensureFolderExists(targetPath.slice(0, slashIdx));
    }
    const buf = await blob.arrayBuffer();
    await this.app.vault.createBinary(targetPath, buf);
    return targetPath;
  }
  async importImageBlobs(blobs, dropWorld) {
    const valid = blobs.filter((b) => {
      if (b.type.startsWith("image/")) return true;
      const name = "name" in b && typeof b.name === "string" ? b.name : "";
      const ext = name.split(".").pop()?.toLowerCase() ?? "";
      return SCHEMA_IMAGE_EXTS.has(ext);
    });
    if (valid.length === 0) {
      new import_obsidian3.Notice("\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F (PNG, JPG, WebP, GIF, SVG)");
      return;
    }
    try {
      for (let i = 0; i < valid.length; i++) {
        const blob = valid[i];
        const origName = "name" in blob && typeof blob.name === "string" ? blob.name : void 0;
        const targetPath = await this.saveImageBlobToVault(blob, origName);
        const resUrl = this.app.vault.adapter.getResourcePath(targetPath);
        const pos = dropWorld ? { x: dropWorld.x + i * 24, y: dropWorld.y + i * 24 } : void 0;
        await this.addImageElementToScene(targetPath, resUrl, pos);
      }
      new import_obsidian3.Notice(valid.length === 1 ? "\u0421\u043A\u0440\u0438\u043D\u0448\u043E\u0442 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D \u043D\u0430 \u0445\u043E\u043B\u0441\u0442" : `\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442\u043E\u0432: ${valid.length}`);
    } catch (err) {
      new import_obsidian3.Notice("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0434\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443: " + (err instanceof Error ? err.message : String(err)));
    }
  }
  async addImageElementToScene(vaultPath, resourceUrl, worldPos) {
    const img = new this.win.Image();
    await new Promise((resolve) => {
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = resourceUrl;
    });
    this.elementImages.set(vaultPath, img);
    const natW = img.naturalWidth || 640;
    const natH = img.naturalHeight || 400;
    const maxW = 540;
    const ratio = natW / Math.max(1, natH);
    const w = natW > maxW ? maxW : natW;
    const h = Math.round(w / ratio);
    const z = Math.max(0.1, this.scene.appState.zoom);
    const cx = worldPos ? worldPos.x : this.vpWidth / (2 * z) - this.scene.appState.scrollX;
    const cy = worldPos ? worldPos.y : this.vpHeight / (2 * z) - this.scene.appState.scrollY;
    this.history.beginTransaction(this.scene.elements, this.selectedIds);
    const el = createSceneElement("image", { x: cx - w / 2, y: cy - h / 2 }, this.scene.appState.currentStyle, this.getNextZIndex());
    el.width = w;
    el.height = h;
    el.imagePath = vaultPath;
    el.aspectRatio = ratio;
    el.roundness = 10;
    el.strokeWidth = 1.5;
    el.strokeColor = this.accentColor;
    this.scene.elements.push(el);
    this.selectedIds = /* @__PURE__ */ new Set([el.id]);
    this.setTool("select");
    this.commitScene();
  }
  resolveElementImage(el) {
    if (!el.imagePath) return null;
    const cached = this.elementImages.get(el.imagePath);
    if (cached) return cached;
    const img = new this.win.Image();
    img.onload = () => this.scheduleRender();
    img.src = this.app.vault.adapter.getResourcePath(el.imagePath);
    this.elementImages.set(el.imagePath, img);
    return img;
  }
  async loadActiveSlide() {
    const slide = this.slides[this.activeIndex];
    if (!slide) return;
    if (this.textEditor.isOpen()) this.textEditor.close(true);
    this.toggleImagePopover(false);
    this.selectedIds.clear();
    this.history.clear();
    let existing = this.scenes.get(slide.key);
    if (!existing) {
      existing = createEmptyScene(this.accentColor);
      this.scenes.set(slide.key, existing);
    }
    this.scene = existing;
    if (slide.kind === "image" && slide.image && !this.bgImages.has(slide.image.name)) {
      const img = new this.win.Image();
      await new Promise((resolve) => {
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = slide.image.resourcePath;
      });
      this.bgImages.set(slide.image.name, img);
    }
    this.setTool(this.scene.appState.activeTool || "hand", false);
    this.fitToScreen();
    this.onSelectionOrSceneUpdated();
    this.scheduleRender();
  }
  fitToScreen() {
    const slide = this.slides[this.activeIndex];
    if (slide?.kind === "image" && slide.image) {
      const img = this.bgImages.get(slide.image.name);
      const imgW = img?.naturalWidth || 900;
      const imgH = img?.naturalHeight || 600;
      const pad = 76;
      const zoom = clamp2(Math.min((this.vpWidth - pad * 2) / imgW, (this.vpHeight - pad * 2) / imgH, 1.35), 0.12, 6);
      this.scene.appState.zoom = zoom;
      this.scene.appState.scrollX = (this.vpWidth / zoom - imgW) / 2;
      this.scene.appState.scrollY = (this.vpHeight / zoom - imgH) / 2;
    } else {
      const bounds = getSelectionAABB(this.scene.elements.filter((e) => !e.isDeleted));
      if (bounds) {
        const pad = 80;
        const zoom = clamp2(Math.min((this.vpWidth - pad * 2) / bounds.width, (this.vpHeight - pad * 2) / bounds.height, 1.4), 0.12, 6);
        this.scene.appState.zoom = zoom;
        this.scene.appState.scrollX = this.vpWidth / (2 * zoom) - bounds.cx;
        this.scene.appState.scrollY = this.vpHeight / (2 * zoom) - bounds.cy;
      } else {
        this.scene.appState.zoom = 1;
        this.scene.appState.scrollX = this.vpWidth / 2;
        this.scene.appState.scrollY = this.vpHeight / 2;
      }
    }
    this.textEditor.reposition();
    this.scheduleRender();
  }
  setTool(tool, persist = true) {
    this.activeTool = tool;
    if (this.scene) {
      this.scene.appState.activeTool = tool;
      if (persist) this.store.scheduleSave(this.scenes);
    }
    for (const [id, btn] of this.toolBtns.entries()) {
      btn.toggleClass("is-active", id === tool);
    }
    if (tool !== "arrow" && tool !== "line" && this.bindingHighlight) {
      this.bindingHighlight = null;
      this.scheduleRender();
    }
    this.updateCursor();
    this.syncFloatAnimation();
  }
  isArrowMagnetActive(altKey = false) {
    return this.arrowMagnetEnabled !== altKey;
  }
  setArrowMagnet(enabled) {
    this.arrowMagnetEnabled = enabled;
    this.magnetBtn?.toggleClass("is-active", enabled);
    if (!enabled && this.bindingHighlight) {
      this.bindingHighlight = null;
      this.scheduleRender();
    }
  }
  syncFloatAnimation() {
    if (this.floatRafId !== null) {
      this.win.cancelAnimationFrame(this.floatRafId);
      this.floatRafId = null;
    }
    this.floatOffsetY = 0;
  }
  updateCursor() {
    if (!this.canvasEl) return;
    if (this.interaction?.kind === "pan") {
      this.canvasEl.style.cursor = "grabbing";
      return;
    }
    const map = {
      hand: "grab",
      select: "default",
      text: "text",
      rectangle: "crosshair",
      diamond: "crosshair",
      ellipse: "crosshair",
      arrow: "crosshair",
      line: "crosshair",
      eraser: "crosshair"
    };
    this.canvasEl.style.cursor = this.spacePressed ? "grab" : map[this.activeTool];
  }
  handleResize() {
    const w = this.canvasEl.clientWidth || this.viewportEl.clientWidth;
    const h = this.canvasEl.clientHeight || this.viewportEl.clientHeight;
    this.vpWidth = Math.max(1, w);
    this.vpHeight = Math.max(1, h);
    this.dpr = Math.min(this.win.devicePixelRatio || 1, 2);
    this.canvasEl.width = Math.round(this.vpWidth * this.dpr);
    this.canvasEl.height = Math.round(this.vpHeight * this.dpr);
    this.textEditor?.reposition();
    this.scheduleRender();
  }
  scheduleRender() {
    if (this.rafId !== null) return;
    this.rafId = this.win.requestAnimationFrame(() => {
      this.rafId = null;
      this.renderNow();
    });
  }
  renderNow() {
    if (!this.ctx || !this.scene) return;
    const { ctx, vpWidth, vpHeight, dpr } = this;
    const { scrollX, scrollY, zoom, grid, gridSize } = this.scene.appState;
    const safeZoom = Math.max(0.1, zoom);
    const effScrollY = scrollY + this.floatOffsetY / safeZoom;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vpWidth, vpHeight);
    if (grid) {
      let step = gridSize || 24;
      while (step * safeZoom < 14) step *= 2;
      const tileStep = Math.max(14, Math.round(step * safeZoom));
      if (!this.gridPattern || this.gridPatternStep !== tileStep) {
        const tile = this.doc.createElement("canvas");
        tile.width = tileStep;
        tile.height = tileStep;
        const tCtx = tile.getContext("2d");
        if (tCtx) {
          tCtx.fillStyle = "rgba(180, 188, 210, 0.12)";
          tCtx.fillRect(0.3, 0.3, 1.4, 1.4);
          this.gridPattern = ctx.createPattern(tile, "repeat");
          this.gridPatternStep = tileStep;
        }
      }
      if (this.gridPattern) {
        const ox = (scrollX * safeZoom % tileStep + tileStep) % tileStep;
        const oy = (effScrollY * safeZoom % tileStep + tileStep) % tileStep;
        ctx.save();
        ctx.translate(ox - 1, oy - 1);
        ctx.fillStyle = this.gridPattern;
        ctx.fillRect(-tileStep, -tileStep, vpWidth + tileStep * 2, vpHeight + tileStep * 2);
        ctx.restore();
      }
    }
    ctx.save();
    ctx.scale(safeZoom, safeZoom);
    ctx.translate(scrollX, effScrollY);
    const slide = this.slides[this.activeIndex];
    const img = slide?.kind === "image" && slide.image ? this.bgImages.get(slide.image.name) : void 0;
    if (img && img.complete && img.naturalWidth > 0) {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      const r = Math.min(10, w / 2, h / 2);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(0, 0, w, h, r);
      ctx.clip();
      ctx.drawImage(img, 0, 0, w, h);
      ctx.restore();
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(0, 0, w, h, r);
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = this.accentColor;
      ctx.stroke();
      ctx.restore();
    }
    this.scene.elements.sort((a, b) => a.zIndex - b.zIndex);
    const byId = /* @__PURE__ */ new Map();
    for (const el of this.scene.elements) if (!el.isDeleted) byId.set(el.id, el);
    for (const el of this.scene.elements) {
      if (el.isDeleted || el.containerId) continue;
      const boundText = el.boundTextId ? byId.get(el.boundTextId) ?? null : null;
      const isEditing = this.editingElementId === el.id || boundText !== null && this.editingElementId === boundText.id;
      renderSceneElement(ctx, el, {
        boundTextElement: boundText,
        isEditingText: isEditing,
        getImage: (imgEl) => this.resolveElementImage(imgEl)
      });
    }
    if (this.bindingHighlight) {
      const t = this.bindingHighlight;
      ctx.save();
      ctx.strokeStyle = "#4aab80";
      ctx.lineWidth = 2.5 / safeZoom;
      ctx.strokeRect(t.x - 4, t.y - 4, t.width + 8, t.height + 8);
      ctx.restore();
    }
    if (this.snapGuides.length > 0) {
      ctx.save();
      ctx.strokeStyle = "#e06c75";
      ctx.lineWidth = 1 / safeZoom;
      ctx.setLineDash([4 / safeZoom, 4 / safeZoom]);
      for (const g of this.snapGuides) {
        ctx.beginPath();
        ctx.moveTo(g.x1, g.y1);
        ctx.lineTo(g.x2, g.y2);
        ctx.stroke();
      }
      ctx.restore();
    }
    const selected = getSelectionFrameElements(this.getSelectedElements());
    if (selected.length > 0 && this.interaction?.kind !== "create" && this.editingElementId === null) {
      this.drawSelectionOverlay(ctx, selected, safeZoom);
    }
    if (this.marqueeBox) {
      ctx.save();
      ctx.fillStyle = "rgba(92, 141, 246, 0.14)";
      ctx.strokeStyle = "#5c8df6";
      ctx.lineWidth = 1.2 / safeZoom;
      ctx.fillRect(this.marqueeBox.minX, this.marqueeBox.minY, this.marqueeBox.width, this.marqueeBox.height);
      ctx.strokeRect(this.marqueeBox.minX, this.marqueeBox.minY, this.marqueeBox.width, this.marqueeBox.height);
      ctx.restore();
    }
    if (this.eraserTrail.length > 1) {
      ctx.save();
      ctx.strokeStyle = "rgba(224, 108, 117, 0.65)";
      ctx.lineWidth = 8 / safeZoom;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(this.eraserTrail[0].x, this.eraserTrail[0].y);
      for (let i = 1; i < this.eraserTrail.length; i++) ctx.lineTo(this.eraserTrail[i].x, this.eraserTrail[i].y);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    ctx.restore();
  }
  drawSelectionOverlay(ctx, selected, zoom) {
    const inv = 1 / zoom;
    ctx.save();
    ctx.strokeStyle = "#5c8df6";
    ctx.lineWidth = 1.5 * inv;
    if (selected.length === 1) {
      const el = selected[0];
      if (!isPathElement(el)) {
        const cx = el.x + el.width / 2;
        const cy = el.y + el.height / 2;
        ctx.save();
        if (el.angle) {
          ctx.translate(cx, cy);
          ctx.rotate(el.angle);
          ctx.translate(-cx, -cy);
        }
        ctx.strokeRect(el.x, el.y, el.width, el.height);
        if (!el.locked) {
          ctx.beginPath();
          ctx.moveTo(cx, el.y);
          ctx.lineTo(cx, el.y - ROTATE_HANDLE_OFFSET_PX * inv);
          ctx.stroke();
        }
        ctx.restore();
      }
    } else {
      const box = getSelectionAABB(selected);
      if (box) {
        const pad = 6 * inv;
        ctx.strokeRect(box.minX - pad, box.minY - pad, box.width + pad * 2, box.height + pad * 2);
      }
    }
    const handles = getTransformHandles(selected, zoom);
    const size = 8 * inv;
    for (const h of handles) {
      ctx.fillStyle = h.kind === "midpoint" ? "rgba(92, 141, 246, 0.45)" : "#ffffff";
      ctx.strokeStyle = "#5c8df6";
      ctx.lineWidth = 1.6 * inv;
      if (h.kind === "rotate" || h.kind === "point" || h.kind === "midpoint") {
        ctx.beginPath();
        ctx.arc(h.x, h.y, (h.kind === "midpoint" ? 4.2 : 5.2) * inv, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillRect(h.x - size / 2, h.y - size / 2, size, size);
        ctx.strokeRect(h.x - size / 2, h.y - size / 2, size, size);
      }
    }
    ctx.restore();
  }
  screenToWorld(clientX, clientY) {
    const rect = this.canvasEl.getBoundingClientRect();
    const z = Math.max(0.1, this.scene.appState.zoom);
    return {
      x: (clientX - rect.left) / z - this.scene.appState.scrollX,
      y: (clientY - rect.top) / z - this.scene.appState.scrollY
    };
  }
  getSelectedElements() {
    return this.scene.elements.filter((el) => !el.isDeleted && this.selectedIds.has(el.id));
  }
  getElementById(id) {
    return this.scene.elements.find((el) => el.id === id);
  }
  getNextZIndex() {
    return this.scene.elements.reduce((m, e) => e.isDeleted ? m : Math.max(m, e.zIndex), -1) + 1;
  }
  bindCanvasEvents() {
    this.canvasEl.addEventListener("dblclick", (e) => {
      if (this.textEditor.isOpen()) return;
      const rect = this.canvasEl.getBoundingClientRect();
      const z = Math.max(0.1, this.scene.appState.zoom);
      const pt = {
        x: (e.clientX - rect.left) / z - this.scene.appState.scrollX,
        y: (e.clientY - rect.top) / z - this.scene.appState.scrollY
      };
      const hit = getElementAtPoint(this.scene.elements, pt, z);
      if (!hit) {
        this.createTextAt(pt);
      } else if (hit.type === "text") {
        this.selectedIds = /* @__PURE__ */ new Set([hit.id]);
        this.beginTextEditing(hit, false);
      } else if (isTextContainer(hit)) {
        this.beginContainerText(hit);
      }
    });
    this.canvasEl.addEventListener("pointerdown", (e) => {
      if (this.textEditor.isOpen()) this.textEditor.close(true);
      this.toggleImagePopover(false);
      e.preventDefault();
      this.canvasEl.setPointerCapture(e.pointerId);
      const world = this.screenToWorld(e.clientX, e.clientY);
      if (e.button === 1 || this.spacePressed || this.activeTool === "hand") {
        this.interaction = { kind: "pan", pointerId: e.pointerId, lastX: e.clientX, lastY: e.clientY };
        this.syncFloatAnimation();
        this.updateCursor();
        return;
      }
      if (e.button !== 0) return;
      if (this.activeTool === "select") {
        const selected = this.getSelectedElements();
        const hitHandle = hitTestHandles(getTransformHandles(selected, this.scene.appState.zoom), world, this.scene.appState.zoom);
        if (hitHandle) {
          this.beginHandle(e.pointerId, world, hitHandle);
          return;
        }
        const hit = getElementAtPoint(this.scene.elements, world, this.scene.appState.zoom);
        if (hit) {
          if (e.shiftKey) {
            if (this.selectedIds.has(hit.id)) this.selectedIds.delete(hit.id);
            else this.selectWithBoundText(hit.id, false);
          } else if (!this.selectedIds.has(hit.id)) {
            this.selectWithBoundText(hit.id, true);
          }
          this.onSelectionOrSceneUpdated();
          this.scheduleRender();
          if (this.selectedIds.has(hit.id) && !hit.locked) {
            const movingIds = new Set(this.getSelectedElements().filter((x) => !x.locked).map((x) => x.id));
            const startMap = /* @__PURE__ */ new Map();
            for (const id of movingIds) {
              const el = this.getElementById(id);
              if (el) startMap.set(id, cloneSceneElement(el));
            }
            this.interaction = { kind: "move", pointerId: e.pointerId, startWorld: world, startElements: startMap, movingIds, didMove: false, started: false };
          }
          return;
        }
        const prev = new Set(this.selectedIds);
        if (!e.shiftKey) this.selectedIds.clear();
        this.onSelectionOrSceneUpdated();
        this.interaction = { kind: "marquee", pointerId: e.pointerId, startWorld: world, additive: e.shiftKey, prevSel: prev };
        this.marqueeBox = { minX: world.x, minY: world.y, maxX: world.x, maxY: world.y, width: 0, height: 0, cx: world.x, cy: world.y };
        this.scheduleRender();
        return;
      }
      if (this.activeTool === "text") {
        const hit = getElementAtPoint(this.scene.elements, world, this.scene.appState.zoom);
        if (hit?.type === "text") {
          this.selectedIds = /* @__PURE__ */ new Set([hit.id]);
          this.beginTextEditing(hit, false);
        } else if (hit && isTextContainer(hit)) {
          this.beginContainerText(hit);
        } else {
          this.createTextAt(world);
        }
        return;
      }
      if (this.activeTool === "eraser") {
        const erased = this.eraseAt(world);
        this.eraserTrail = [world];
        this.interaction = { kind: "erase", pointerId: e.pointerId, didErase: erased };
        this.scheduleRender();
        return;
      }
      const elType = getElementTypeForTool(this.activeTool);
      if (elType) {
        this.history.beginTransaction(this.scene.elements, this.selectedIds);
        const el = createSceneElement(elType, world, this.scene.appState.currentStyle, this.getNextZIndex());
        this.scene.elements.push(el);
        this.selectedIds = /* @__PURE__ */ new Set([el.id]);
        this.interaction = {
          kind: "create",
          pointerId: e.pointerId,
          startWorld: world,
          elementId: el.id,
          didMove: false,
          startMagnet: this.isArrowMagnetActive(e.altKey)
        };
        this.onSelectionOrSceneUpdated();
        this.scheduleRender();
      }
    });
    this.canvasEl.addEventListener("pointermove", (e) => {
      const world = this.screenToWorld(e.clientX, e.clientY);
      const cur = this.interaction;
      if (!cur || cur.pointerId !== e.pointerId) {
        if (this.activeTool === "select" && !this.spacePressed) {
          const selected = this.getSelectedElements();
          const hh = hitTestHandles(getTransformHandles(selected, this.scene.appState.zoom), world, this.scene.appState.zoom);
          if (hh) {
            const cursorMap = {
              nw: "nwse-resize",
              se: "nwse-resize",
              ne: "nesw-resize",
              sw: "nesw-resize",
              n: "ns-resize",
              s: "ns-resize",
              e: "ew-resize",
              w: "ew-resize",
              rotate: "grab",
              point: "grab",
              midpoint: "pointer"
            };
            this.canvasEl.style.cursor = cursorMap[hh.kind] ?? "pointer";
          } else {
            const hit = getElementAtPoint(this.scene.elements, world, this.scene.appState.zoom);
            this.canvasEl.style.cursor = hit ? "move" : "default";
          }
        } else if (this.activeTool === "arrow" || this.activeTool === "line") {
          const m = this.isArrowMagnetActive(e.altKey) ? findNearestBindingTarget(world, this.scene.elements, void 0, 24 / Math.max(0.1, this.scene.appState.zoom)) : null;
          if ((m?.element ?? null) !== this.bindingHighlight) {
            this.bindingHighlight = m?.element ?? null;
            this.scheduleRender();
          }
        }
        return;
      }
      if (cur.kind === "pan") {
        const z = Math.max(0.1, this.scene.appState.zoom);
        this.scene.appState.scrollX += (e.clientX - cur.lastX) / z;
        this.scene.appState.scrollY += (e.clientY - cur.lastY) / z;
        cur.lastX = e.clientX;
        cur.lastY = e.clientY;
        this.scheduleRender();
        return;
      }
      if (cur.kind === "create") {
        if (Math.hypot(world.x - cur.startWorld.x, world.y - cur.startWorld.y) > 3) cur.didMove = true;
        const el = this.getElementById(cur.elementId);
        if (el) {
          updateElementFromDrag(el, cur.startWorld, world, e.shiftKey);
          if (isPathElement(el)) {
            const m = this.isArrowMagnetActive(e.altKey) ? findNearestBindingTarget(world, this.scene.elements, el.id, 24 / Math.max(0.1, this.scene.appState.zoom)) : null;
            this.bindingHighlight = m?.element ?? null;
          }
          this.scheduleRender();
        }
        return;
      }
      if (cur.kind === "move") {
        const dx = world.x - cur.startWorld.x;
        const dy = world.y - cur.startWorld.y;
        if (!cur.started) {
          if (Math.hypot(dx, dy) < 2) return;
          cur.started = true;
          cur.didMove = true;
          this.history.beginTransaction(this.scene.elements, this.selectedIds);
        }
        const sb = getSelectionAABB(Array.from(cur.startElements.values()));
        let mx = dx;
        let my = dy;
        this.snapGuides = [];
        if (sb) {
          const snap = computeSnapOffset(
            { minX: sb.minX + dx, minY: sb.minY + dy, maxX: sb.maxX + dx, maxY: sb.maxY + dy, cx: sb.cx + dx, cy: sb.cy + dy },
            this.scene.elements,
            cur.movingIds,
            this.scene.appState.zoom
          );
          mx += snap.dx;
          my += snap.dy;
          this.snapGuides = snap.guides;
        }
        for (const [id, snapEl] of cur.startElements.entries()) {
          const el = this.getElementById(id);
          if (!el || el.locked) continue;
          el.x = snapEl.x + mx;
          el.y = snapEl.y + my;
          el.updated = Date.now();
          if (snapEl.points) el.points = snapEl.points.map((p) => ({ ...p }));
        }
        updateBoundElements(this.scene.elements);
        this.onSelectionOrSceneUpdated();
        this.scheduleRender();
        return;
      }
      if (cur.kind === "resize") {
        const h = cur.handle;
        if (!isResizeHandle(h.kind)) return;
        const ptr = { x: world.x + (h.x - cur.startWorld.x), y: world.y + (h.y - cur.startWorld.y) };
        const targets = getSelectionFrameElements(Array.from(cur.startElements.values()));
        const elSnap = targets.length === 1 ? targets[0] : void 0;
        const ctx = getMeasureContext(this.doc);
        if (elSnap && elSnap.type === "text" && !elSnap.containerId && ctx) {
          const el = this.getElementById(elSnap.id);
          if (el) Object.assign(el, resizeTextFromHandle(ctx, elSnap, h.kind, ptr));
        } else if (elSnap && !elSnap.points) {
          const el = this.getElementById(elSnap.id);
          if (el) {
            const next = resizeBoxFromHandle(
              { x: elSnap.x, y: elSnap.y, width: elSnap.width, height: elSnap.height },
              elSnap.angle || 0,
              h.kind,
              ptr,
              { keepRatio: e.shiftKey || elSnap.type === "image" }
            );
            el.x = next.x;
            el.y = next.y;
            el.width = next.width;
            el.height = next.height;
            el.updated = Date.now();
          }
        } else if (targets.length > 1) {
          const sb = cur.startBounds;
          const hasImage = targets.some((t) => t.type === "image");
          const nextBox = resizeBoxFromHandle(
            { x: sb.minX, y: sb.minY, width: sb.width, height: sb.height },
            0,
            h.kind,
            ptr,
            { keepRatio: e.shiftKey || hasImage, minSize: 12 }
          );
          const sx = nextBox.width / Math.max(1, sb.width);
          const sy = nextBox.height / Math.max(1, sb.height);
          const now = Date.now();
          for (const snap of targets) {
            const el = this.getElementById(snap.id);
            if (!el || el.locked) continue;
            if (isPathElement(snap)) {
              const pts = snap.points ?? [{ x: 0, y: 0 }, { x: snap.width, y: snap.height }];
              el.x = 0;
              el.y = 0;
              el.points = pts.map((p) => ({
                x: nextBox.x + (snap.x + p.x - sb.minX) * sx,
                y: nextBox.y + (snap.y + p.y - sb.minY) * sy
              }));
              normalizeElementBounds(el);
              el.updated = now;
            } else if (snap.type === "text" && !snap.containerId && ctx) {
              const nextFontSize = clampFontSize(snap.fontSize * Math.min(sx, sy));
              const autoResize = snap.autoResize === true;
              const metrics = measureTextBlock(
                ctx,
                snap.text ?? "",
                nextFontSize,
                snap.fontFamily,
                autoResize ? null : getTextWrapWidth(Math.max(4, snap.width * sx))
              );
              el.x = nextBox.x + (snap.x - sb.minX) * sx;
              el.y = nextBox.y + (snap.y - sb.minY) * sy;
              el.fontSize = nextFontSize;
              el.width = metrics.width;
              el.height = metrics.height;
              el.updated = now;
            } else {
              const oldCx = snap.x + snap.width / 2;
              const oldCy = snap.y + snap.height / 2;
              const newCx = nextBox.x + (oldCx - sb.minX) * sx;
              const newCy = nextBox.y + (oldCy - sb.minY) * sy;
              const newW = Math.max(4, snap.width * sx);
              const newH = Math.max(4, snap.height * sy);
              el.x = newCx - newW / 2;
              el.y = newCy - newH / 2;
              el.width = newW;
              el.height = newH;
              el.updated = now;
            }
          }
        }
        updateBoundElements(this.scene.elements);
        this.onSelectionOrSceneUpdated();
        this.scheduleRender();
        return;
      }
      if (cur.kind === "rotate") {
        let delta = Math.atan2(world.y - cur.center.y, world.x - cur.center.x) - cur.startAngle;
        if (e.shiftKey) delta = Math.round(delta / (Math.PI / 12)) * (Math.PI / 12);
        for (const [id, snapEl] of cur.startElements.entries()) {
          const el = this.getElementById(id);
          if (!el || el.locked || isPathElement(el)) continue;
          const c = rotatePoint(snapEl.x + snapEl.width / 2, snapEl.y + snapEl.height / 2, cur.center.x, cur.center.y, delta);
          el.x = c.x - snapEl.width / 2;
          el.y = c.y - snapEl.height / 2;
          el.angle = snapEl.angle + delta;
          el.updated = Date.now();
        }
        updateBoundElements(this.scene.elements);
        this.scheduleRender();
        return;
      }
      if (cur.kind === "point") {
        const el = this.getElementById(cur.elementId);
        if (el?.points?.[cur.pointIndex]) {
          const isEndpoint = cur.pointIndex === 0 || cur.pointIndex === el.points.length - 1;
          if (cur.pointIndex === 0) el.startBinding = null;
          if (cur.pointIndex === el.points.length - 1) el.endBinding = null;
          el.points[cur.pointIndex] = { x: world.x - el.x, y: world.y - el.y };
          normalizeElementBounds(el);
          updateBoundElements(this.scene.elements);
          if (isPathElement(el) && isEndpoint && this.isArrowMagnetActive(e.altKey)) {
            const m = findNearestBindingTarget(world, this.scene.elements, el.id, 24 / Math.max(0.1, this.scene.appState.zoom));
            this.bindingHighlight = m?.element ?? null;
          } else {
            this.bindingHighlight = null;
          }
          this.scheduleRender();
        }
        return;
      }
      if (cur.kind === "marquee") {
        const minX = Math.min(cur.startWorld.x, world.x);
        const minY = Math.min(cur.startWorld.y, world.y);
        const maxX = Math.max(cur.startWorld.x, world.x);
        const maxY = Math.max(cur.startWorld.y, world.y);
        this.marqueeBox = { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY, cx: (minX + maxX) / 2, cy: (minY + maxY) / 2 };
        this.scheduleRender();
        return;
      }
      if (cur.kind === "erase") {
        cur.didErase = this.eraseAt(world) || cur.didErase;
        this.eraserTrail.push(world);
        this.scheduleRender();
      }
    });
    const onUp = (e) => {
      if (this.canvasEl.hasPointerCapture(e.pointerId)) this.canvasEl.releasePointerCapture(e.pointerId);
      const cur = this.interaction;
      if (!cur || cur.pointerId !== e.pointerId) return;
      const world = this.screenToWorld(e.clientX, e.clientY);
      if (cur.kind === "create") {
        const el = this.getElementById(cur.elementId);
        if (el) {
          finalizeElementSize(el, cur.startWorld, cur.didMove);
          if (isPathElement(el) && el.points && el.points.length >= 2) {
            const maxD = 24 / Math.max(0.1, this.scene.appState.zoom);
            const endMagnet = this.isArrowMagnetActive(e.altKey);
            const sM = cur.startMagnet ? findNearestBindingTarget(cur.startWorld, this.scene.elements, el.id, maxD) : null;
            const last = el.points[el.points.length - 1];
            const eM = endMagnet ? findNearestBindingTarget({ x: el.x + last.x, y: el.y + last.y }, this.scene.elements, el.id, maxD) : null;
            el.startBinding = sM?.binding ?? null;
            el.endBinding = eM?.binding ?? null;
            if (el.startBinding || el.endBinding) {
              updateBoundElements(this.scene.elements);
              normalizeElementBounds(el);
            }
          }
          this.commitScene();
        } else {
          this.history.cancelTransaction();
        }
        if (!this.scene.appState.keepToolActive) this.setTool("select");
      } else if (cur.kind === "move") {
        if (cur.started) this.commitScene();
      } else if (cur.kind === "resize" || cur.kind === "rotate") {
        this.commitScene();
      } else if (cur.kind === "point") {
        const el = this.getElementById(cur.elementId);
        if (el && isPathElement(el) && el.points) {
          const useMagnet = this.isArrowMagnetActive(e.altKey);
          const maxD = 24 / Math.max(0.1, this.scene.appState.zoom);
          if (cur.pointIndex === 0) {
            const p0 = el.points[0];
            el.startBinding = useMagnet ? findNearestBindingTarget({ x: el.x + p0.x, y: el.y + p0.y }, this.scene.elements, el.id, maxD)?.binding ?? null : null;
          } else if (cur.pointIndex === el.points.length - 1) {
            const pL = el.points[el.points.length - 1];
            el.endBinding = useMagnet ? findNearestBindingTarget({ x: el.x + pL.x, y: el.y + pL.y }, this.scene.elements, el.id, maxD)?.binding ?? null : null;
          }
          updateBoundElements(this.scene.elements);
        }
        this.commitScene();
      } else if (cur.kind === "marquee" && this.marqueeBox) {
        const b = this.marqueeBox;
        this.selectedIds = cur.additive ? new Set(cur.prevSel) : /* @__PURE__ */ new Set();
        for (const el of this.scene.elements) {
          if (el.isDeleted || el.containerId) continue;
          const eb = getElementAABB(el);
          if (eb.minX >= b.minX && eb.maxX <= b.maxX && eb.minY >= b.minY && eb.maxY <= b.maxY) {
            this.selectWithBoundText(el.id, false);
          }
        }
        this.onSelectionOrSceneUpdated();
      } else if (cur.kind === "erase" && cur.didErase) {
        this.commitScene();
      }
      this.interaction = null;
      this.marqueeBox = null;
      this.snapGuides = [];
      this.bindingHighlight = null;
      this.eraserTrail = [];
      this.updateEmptyCta();
      this.updateCursor();
      this.syncFloatAnimation();
      this.scheduleRender();
    };
    this.canvasEl.addEventListener("pointerup", onUp);
    this.canvasEl.addEventListener("pointercancel", onUp);
    this.canvasEl.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const rect = this.canvasEl.getBoundingClientRect();
        const sx = e.clientX - rect.left;
        const sy = e.clientY - rect.top;
        const z = Math.max(0.1, this.scene.appState.zoom);
        const wx = sx / z - this.scene.appState.scrollX;
        const wy = sy / z - this.scene.appState.scrollY;
        const nextZ = clamp2(z * (e.deltaY < 0 ? 1.12 : 0.89), 0.12, 8);
        this.scene.appState.zoom = nextZ;
        this.scene.appState.scrollX = sx / nextZ - wx;
        this.scene.appState.scrollY = sy / nextZ - wy;
        this.textEditor.reposition();
        this.onSelectionOrSceneUpdated();
        this.scheduleRender();
      },
      { passive: false }
    );
    this.viewportEl.addEventListener("dragover", (e) => {
      if (!Array.from(e.dataTransfer?.types ?? []).includes("Files")) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
      this.viewportEl.addClass("is-drop-active");
    });
    this.viewportEl.addEventListener("dragleave", (e) => {
      if (!this.viewportEl.contains(e.relatedTarget)) {
        this.viewportEl.removeClass("is-drop-active");
      }
    });
    this.viewportEl.addEventListener("drop", (e) => {
      this.viewportEl.removeClass("is-drop-active");
      const files = Array.from(e.dataTransfer?.files ?? []);
      if (files.length === 0) return;
      e.preventDefault();
      e.stopPropagation();
      const dropWorld = this.screenToWorld(e.clientX, e.clientY);
      void this.importImageBlobs(files, dropWorld);
    });
  }
  beginHandle(pointerId, world, handle) {
    if (handle.kind === "point" || handle.kind === "midpoint") {
      const el = handle.elementId ? this.getElementById(handle.elementId) : void 0;
      if (!el || el.locked || !el.points) return;
      this.history.beginTransaction(this.scene.elements, this.selectedIds);
      const idx = handle.pointIndex ?? 0;
      if (handle.kind === "midpoint") {
        const prev = el.points[idx - 1];
        const next = el.points[idx];
        if (prev && next) el.points.splice(idx, 0, { x: (prev.x + next.x) / 2, y: (prev.y + next.y) / 2 });
      }
      this.interaction = { kind: "point", pointerId, elementId: el.id, pointIndex: idx };
      return;
    }
    const startMap = /* @__PURE__ */ new Map();
    for (const el of this.getSelectedElements()) startMap.set(el.id, cloneSceneElement(el));
    if (handle.kind === "rotate") {
      const b2 = getSelectionAABB(Array.from(startMap.values()));
      if (!b2) return;
      this.history.beginTransaction(this.scene.elements, this.selectedIds);
      this.interaction = { kind: "rotate", pointerId, startElements: startMap, center: { x: b2.cx, y: b2.cy }, startAngle: Math.atan2(world.y - b2.cy, world.x - b2.cx) };
      return;
    }
    const b = getSelectionAABB(Array.from(startMap.values()));
    if (!b) return;
    this.history.beginTransaction(this.scene.elements, this.selectedIds);
    this.interaction = { kind: "resize", pointerId, startWorld: world, startElements: startMap, startBounds: b, handle };
  }
  selectWithBoundText(id, clearFirst) {
    if (clearFirst) this.selectedIds.clear();
    const el = this.getElementById(id);
    if (!el || el.isDeleted) return;
    this.selectedIds.add(id);
    if (el.boundTextId) this.selectedIds.add(el.boundTextId);
    if (el.containerId) this.selectedIds.add(el.containerId);
  }
  eraseAt(pt) {
    const hit = getElementAtPoint(this.scene.elements, pt, this.scene.appState.zoom, false);
    if (!hit || hit.locked) return false;
    if (!this.history.hasPendingTransaction()) this.history.beginTransaction(this.scene.elements, this.selectedIds);
    hit.isDeleted = true;
    if (hit.boundTextId) {
      const bt = this.getElementById(hit.boundTextId);
      if (bt) bt.isDeleted = true;
    }
    this.selectedIds.delete(hit.id);
    updateBoundElements(this.scene.elements);
    return true;
  }
  createTextAt(pt) {
    this.history.beginTransaction(this.scene.elements, this.selectedIds);
    const el = createSceneElement("text", pt, this.scene.appState.currentStyle, this.getNextZIndex());
    el.strokeColor = "#ffffff";
    el.text = "";
    el.width = 0;
    el.y = pt.y - el.height / 2;
    this.scene.elements.push(el);
    this.selectedIds = /* @__PURE__ */ new Set([el.id]);
    this.beginTextEditing(el, true, true);
  }
  beginContainerText(container) {
    const bound = container.boundTextId ? this.getElementById(container.boundTextId) : void 0;
    if (bound && !bound.isDeleted) {
      this.selectWithBoundText(container.id, true);
      this.beginTextEditing(bound, false);
      return;
    }
    this.history.beginTransaction(this.scene.elements, this.selectedIds);
    const textEl = createSceneElement("text", { x: container.x, y: container.y }, this.scene.appState.currentStyle, this.getNextZIndex());
    const box = getContainerTextBox(container);
    textEl.strokeColor = "#ffffff";
    textEl.text = "";
    textEl.containerId = container.id;
    textEl.textAlign = "center";
    textEl.verticalAlign = "middle";
    textEl.autoResize = false;
    textEl.x = box.x;
    textEl.y = box.y;
    textEl.width = box.width;
    textEl.height = box.height;
    textEl.angle = container.angle;
    container.boundTextId = textEl.id;
    this.scene.elements.push(textEl);
    this.selectWithBoundText(container.id, true);
    this.beginTextEditing(textEl, true, true);
  }
  beginTextEditing(el, isNew, txStarted = false) {
    if (this.textEditor.isOpen()) this.textEditor.close(true);
    if (!txStarted) this.history.beginTransaction(this.scene.elements, this.selectedIds);
    this.textSession = { elementId: el.id, isNew, anchor: getTextAnchor(el) };
    this.editingElementId = el.id;
    this.textEditor.open({
      initialText: el.text ?? "",
      fontFamily: el.fontFamily,
      textAlign: el.textAlign,
      color: el.strokeColor || "#ffffff",
      computeLayout: (val) => this.computeTextLayout(el.id, val),
      onCommit: (val, reason) => this.finishTextEditing(val, reason),
      onWheel: (ev) => this.canvasEl.dispatchEvent(new WheelEvent("wheel", ev))
    });
    this.onSelectionOrSceneUpdated();
    this.scheduleRender();
  }
  computeTextLayout(elId, val) {
    const el = this.getElementById(elId);
    const ctx = getMeasureContext(this.doc);
    if (!el || !ctx) return null;
    const { scrollX, scrollY, zoom } = this.scene.appState;
    const z = Math.max(0.1, zoom);
    const container = el.containerId ? this.getElementById(el.containerId) : null;
    if (!container) {
      const wrapW = el.autoResize === true ? null : getTextWrapWidth(el.width);
      const m2 = measureTextBlock(ctx, val, el.fontSize, el.fontFamily, wrapW);
      const x = wrapW === null && this.textSession ? getAnchoredTextX(this.textSession.anchor, el.textAlign, m2.width) : el.x;
      return { left: (x + scrollX) * z, top: (el.y + scrollY) * z, width: m2.width * z, height: m2.height * z, fontSize: m2.fontSize * z, wrap: wrapW !== null, angle: el.angle || 0 };
    }
    const box = getContainerTextBox(container);
    const m = measureTextBlock(ctx, val, el.fontSize, el.fontFamily, box.width);
    const offY = (box.height - m.height) / 2;
    const left = (box.x + scrollX) * z;
    const top = (box.y + offY + scrollY) * z;
    return {
      left,
      top,
      width: box.width * z,
      height: m.height * z,
      fontSize: m.fontSize * z,
      wrap: true,
      angle: container.angle || 0,
      originX: (container.x + container.width / 2 + scrollX) * z - left,
      originY: (container.y + container.height / 2 + scrollY) * z - top
    };
  }
  finishTextEditing(val, _reason) {
    const s = this.textSession;
    if (!s) return;
    const el = this.getElementById(s.elementId);
    this.editingElementId = null;
    this.textSession = null;
    if (!el) {
      this.history.cancelTransaction();
      this.scheduleRender();
      return;
    }
    if (!val.trim()) {
      el.isDeleted = true;
      if (el.containerId) {
        const p = this.getElementById(el.containerId);
        if (p?.boundTextId === el.id) p.boundTextId = null;
      }
      this.selectedIds.delete(el.id);
      if (s.isNew) this.history.cancelTransaction();
      else this.commitScene();
    } else {
      el.text = val;
      const ctx = getMeasureContext(this.doc);
      if (ctx) fitTextElementToContent(ctx, el, s.anchor);
      el.updated = Date.now();
      updateBoundElements(this.scene.elements);
      this.commitScene();
    }
    if (!this.scene.appState.keepToolActive) this.setTool("select");
    this.onSelectionOrSceneUpdated();
    this.scheduleRender();
  }
  commitScene() {
    if (this.history.commitTransaction(this.scene.elements, this.selectedIds)) {
      this.store.scheduleSave(this.scenes);
    }
    this.onSelectionOrSceneUpdated();
    this.scheduleRender();
  }
  updateSelected(mutateEl, mutateStyle) {
    const selected = this.getSelectedElements();
    if (selected.length === 0) return;
    this.history.beginTransaction(this.scene.elements, this.selectedIds);
    const ctx = getMeasureContext(this.doc);
    for (const el of selected) {
      const anchor = getTextAnchor(el);
      mutateEl(el);
      if (ctx) fitTextElementToContent(ctx, el, anchor);
      el.updated = Date.now();
    }
    mutateStyle(this.scene.appState.currentStyle);
    updateBoundElements(this.scene.elements);
    this.commitScene();
  }
  deleteSelection() {
    const del = this.getSelectedElements().filter((el) => !el.locked);
    if (del.length === 0) return;
    this.history.beginTransaction(this.scene.elements, this.selectedIds);
    for (const el of del) {
      el.isDeleted = true;
      if (el.boundTextId) {
        const bt = this.getElementById(el.boundTextId);
        if (bt) bt.isDeleted = true;
      }
    }
    this.selectedIds.clear();
    updateBoundElements(this.scene.elements);
    this.commitScene();
  }
  duplicateSelection() {
    const sel = this.getSelectedElements();
    if (sel.length === 0) return;
    this.history.beginTransaction(this.scene.elements, this.selectedIds);
    const idMap = /* @__PURE__ */ new Map();
    for (const el of sel) idMap.set(el.id, generateElementId(el.type));
    const clones = sel.map((orig, i) => {
      const c = cloneSceneElement(orig);
      c.id = idMap.get(orig.id);
      c.x += 20;
      c.y += 20;
      c.zIndex = this.getNextZIndex() + i;
      c.containerId = c.containerId ? idMap.get(c.containerId) ?? null : null;
      c.boundTextId = c.boundTextId ? idMap.get(c.boundTextId) ?? null : null;
      return c;
    });
    this.scene.elements.push(...clones);
    this.selectedIds = new Set(clones.map((c) => c.id));
    this.commitScene();
  }
  changeLayerOrder(dir) {
    const active = this.scene.elements.filter((e) => !e.isDeleted).sort((a, b) => a.zIndex - b.zIndex);
    const sel = active.filter((e) => this.selectedIds.has(e.id));
    if (sel.length === 0) return;
    this.history.beginTransaction(this.scene.elements, this.selectedIds);
    const rest = active.filter((e) => !this.selectedIds.has(e.id));
    const next = dir === "front" ? [...rest, ...sel] : [...sel, ...rest];
    next.forEach((e, i) => {
      e.zIndex = i;
    });
    this.commitScene();
  }
  undo() {
    const res = this.history.undo(this.scene.elements);
    if (!res) return;
    this.scene.elements = res.elements;
    this.selectedIds = res.selection;
    updateBoundElements(this.scene.elements);
    this.store.scheduleSave(this.scenes);
    this.onSelectionOrSceneUpdated();
    this.scheduleRender();
  }
  redo() {
    const res = this.history.redo(this.scene.elements);
    if (!res) return;
    this.scene.elements = res.elements;
    this.selectedIds = res.selection;
    updateBoundElements(this.scene.elements);
    this.store.scheduleSave(this.scenes);
    this.onSelectionOrSceneUpdated();
    this.scheduleRender();
  }
  updateHistoryButtons() {
    if (this.undoBtn) this.undoBtn.disabled = !this.history.canUndo();
    if (this.redoBtn) this.redoBtn.disabled = !this.history.canRedo();
  }
  bindKeyboardEvents() {
    this.keyHandler = (e) => {
      if (e.code === "Space" && !["INPUT", "TEXTAREA", "SELECT"].includes(e.target?.tagName || "")) {
        e.preventDefault();
        this.spacePressed = true;
        this.updateCursor();
        return;
      }
      const tag = e.target?.tagName ?? "";
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;
      const mod = e.ctrlKey || e.metaKey;
      if (mod) {
        if (e.code === "KeyZ") {
          e.preventDefault();
          if (e.shiftKey) this.redo();
          else this.undo();
        } else if (e.code === "KeyY") {
          e.preventDefault();
          this.redo();
        } else if (e.code === "KeyD") {
          e.preventDefault();
          this.duplicateSelection();
        }
        return;
      }
      const toolMap = { KeyH: "hand", KeyV: "select", KeyR: "rectangle", KeyD: "diamond", KeyO: "ellipse", KeyA: "arrow", KeyL: "line", KeyT: "text", KeyE: "eraser" };
      const t = toolMap[e.code];
      if (t) {
        e.preventDefault();
        this.setTool(t);
      } else if (e.code === "KeyM") {
        e.preventDefault();
        this.setArrowMagnet(!this.arrowMagnetEnabled);
      } else if ((e.key === "Delete" || e.key === "Backspace") && this.selectedIds.size > 0) {
        e.preventDefault();
        this.deleteSelection();
      }
    };
    this.keyUpHandler = (e) => {
      if (e.code === "Space") {
        this.spacePressed = false;
        this.updateCursor();
      } else if ((e.key === "Alt" || e.code === "AltLeft" || e.code === "AltRight") && !this.arrowMagnetEnabled && this.bindingHighlight) {
        this.bindingHighlight = null;
        this.scheduleRender();
      }
    };
    this.pasteHandler = (e) => {
      if (this.textEditor.isOpen()) return;
      const tag = this.doc.activeElement?.tagName ?? "";
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;
      const items = Array.from(e.clipboardData?.items ?? []);
      const files = items.filter((it) => it.kind === "file" && it.type.startsWith("image/")).map((it) => it.getAsFile()).filter((f) => f !== null);
      if (files.length === 0) return;
      e.preventDefault();
      e.stopPropagation();
      void this.importImageBlobs(files);
    };
    this.win.addEventListener("keydown", this.keyHandler);
    this.win.addEventListener("keyup", this.keyUpHandler);
    this.doc.addEventListener("paste", this.pasteHandler, true);
  }
};

// src/view.ts
var ICON_IMAGE_EXTS = /* @__PURE__ */ new Set(["png", "jpg", "jpeg", "webp", "svg", "gif"]);
var NOTE_STYLE_ICONS = ["\u{1F332}", "\u{1F33F}", "\u{1F4F7}", "\u{1F4A1}", "\u{1F9CA}", "\u{1F30A}", "\u{1F525}", "\u2699\uFE0F", "\u{1F3A8}", "\u2728"];
var IconImagePickerModal = class extends import_obsidian4.FuzzySuggestModal {
  constructor(app, onChoose, onPasteImage) {
    super(app);
    this.onChoose = onChoose;
    this.onPasteImage = onPasteImage;
    this.setPlaceholder("\u0412\u044B\u0431\u0435\u0440\u0438 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443 \u0438\u0437 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438 Ctrl+V\u2026");
  }
  onOpen() {
    void super.onOpen();
    if (this.onPasteImage) {
      this.pasteHandler = (e) => {
        const items = Array.from(e.clipboardData?.items ?? []);
        const imgItem = items.find((it) => it.kind === "file" && it.type.startsWith("image/"));
        const file = imgItem?.getAsFile();
        if (!file) return;
        e.preventDefault();
        e.stopPropagation();
        this.close();
        this.onPasteImage?.(file);
      };
      document.addEventListener("paste", this.pasteHandler, true);
    }
  }
  onClose() {
    if (this.pasteHandler) {
      document.removeEventListener("paste", this.pasteHandler, true);
      this.pasteHandler = void 0;
    }
    super.onClose();
  }
  getItems() {
    return this.app.vault.getFiles().filter((f) => ICON_IMAGE_EXTS.has(f.extension.toLowerCase()));
  }
  getItemText(item) {
    return item.path;
  }
  onChooseItem(item) {
    this.onChoose(item);
  }
};
var NoteSearchModal = class extends import_obsidian4.FuzzySuggestModal {
  constructor(app, notes, actions) {
    super(app);
    this.notes = [...notes].sort((a, b) => b.mtime - a.mtime);
    this.onJump = actions.onJump;
    this.onOpenNote = actions.onOpen;
    this.onInspect = actions.onInspect;
    this.setPlaceholder("\u041F\u043E\u0438\u0441\u043A \u043F\u043E 3D-\u0437\u0430\u043C\u0435\u0442\u043A\u0430\u043C, \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0430\u043C \u0438 \u0442\u0435\u043C\u0430\u043C\u2026");
    this.setInstructions([
      { command: "\u21B5", purpose: "\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0445\u043E\u043B\u0441\u0442 \u0441\u0445\u0435\u043C\u044B" },
      { command: "Shift + \u21B5", purpose: "\u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043D\u0430 \u043A\u0430\u0440\u0442\u0435" },
      { command: "Ctrl + \u21B5", purpose: "\u043E\u0442\u043A\u0440\u044B\u0442\u044C .md" }
    ]);
  }
  getItems() {
    return this.notes;
  }
  getItemText(item) {
    const progs = item.programs.length ? item.programs.join(" ") : "\u0412\u043D\u0435 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C";
    const topics = item.topicPaths.length ? item.topicPaths.join(" ") : "\u0431\u0435\u0437 \u0442\u0435\u043C\u044B";
    return `${item.title} ${progs} ${topics}`;
  }
  renderSuggestion(match, el) {
    const note = match.item;
    el.addClass("hub3d-search-item");
    const main = el.createDiv({ cls: "hub3d-search-main" });
    main.createDiv({ cls: "hub3d-search-title", text: note.title });
    const prog = note.programs[0] || "\u0412\u043D\u0435 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C";
    const topic = note.topicPaths[0] || "\u0431\u0435\u0437 \u0442\u0435\u043C\u044B";
    main.createDiv({ cls: "hub3d-search-meta", text: `${prog} / ${topic}` });
    const actions = el.createDiv({ cls: "hub3d-search-actions" });
    const openBtn = actions.createEl("button", { type: "button", cls: "hub3d-search-act-btn" });
    (0, import_obsidian4.setIcon)(openBtn, "file-text");
    openBtn.title = "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443";
    openBtn.addEventListener("mousedown", (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
    openBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.close();
      this.onOpenNote(note, e.ctrlKey || e.metaKey);
    });
    const jumpBtn = actions.createEl("button", { type: "button", cls: "hub3d-search-act-btn" });
    (0, import_obsidian4.setIcon)(jumpBtn, "locate-fixed");
    jumpBtn.title = "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043D\u0430 \u043A\u0430\u0440\u0442\u0435";
    jumpBtn.addEventListener("mousedown", (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
    jumpBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.close();
      this.onJump(note);
    });
  }
  onChooseItem(item, evt) {
    if (evt.shiftKey) {
      this.onJump(item);
    } else if (evt.ctrlKey || evt.metaKey) {
      this.onOpenNote(item, false);
    } else {
      this.onInspect(item);
    }
  }
};
var ConfirmDeleteModal = class extends import_obsidian4.Modal {
  constructor(app, message, onConfirm) {
    super(app);
    this.message = message;
    this.onConfirm = onConfirm;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0435" });
    contentEl.createEl("p", { text: this.message });
    const actions = contentEl.createDiv({ cls: "hub3d-modal-actions" });
    actions.style.display = "flex";
    actions.style.justifyContent = "flex-end";
    actions.style.gap = "8px";
    actions.style.marginTop = "14px";
    const cancelBtn = actions.createEl("button", { text: "\u041E\u0442\u043C\u0435\u043D\u0430" });
    cancelBtn.addEventListener("click", () => this.close());
    const delBtn = actions.createEl("button", { text: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C", cls: "mod-warning" });
    delBtn.addEventListener("click", () => {
      delBtn.disabled = true;
      void this.onConfirm().finally(() => this.close());
    });
  }
};
var ClusterRenameModal = class extends import_obsidian4.Modal {
  constructor(app, currentTitle, onSubmit) {
    super(app);
    this.currentTitle = currentTitle;
    this.onSubmit = onSubmit;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0431\u043B\u043E\u043A\u0430 \u043F\u0443\u0437\u044B\u0440\u0435\u0439" });
    const input = contentEl.createEl("input", {
      type: "text",
      value: this.currentTitle,
      cls: "hub3d-modal-input"
    });
    input.style.width = "100%";
    input.style.marginBottom = "12px";
    const actions = contentEl.createDiv({ cls: "hub3d-modal-actions" });
    const saveBtn = actions.createEl("button", { text: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C", cls: "mod-cta" });
    saveBtn.addEventListener("click", () => {
      const val = input.value.trim();
      if (val) this.onSubmit(val);
      this.close();
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        saveBtn.click();
      }
    });
    window.setTimeout(() => {
      input.focus();
      input.select();
    }, 20);
  }
};
var VIEW_TYPE_3D_HUB = "my-3d-hub-view";
var Hub3DView = class _Hub3DView extends import_obsidian4.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.notes = [];
    this.engine = null;
    this.topIslandEl = null;
    this.bottomDockEl = null;
    this.trashZoneEl = null;
    this.outsideZoneEl = null;
    this.popoverEl = null;
    this.popoverMode = "none";
    this.level = { program: null, topicPath: "" };
    this.inspectorOverlay = null;
    this.stylePopoverEl = null;
    this.dirtyRefresh = false;
    this.unsubscribeEcosystem = null;
    this.plugin = plugin;
  }
  getViewType() {
    return VIEW_TYPE_3D_HUB;
  }
  getDisplayText() {
    return "3D Spatial Hub";
  }
  getIcon() {
    return "box";
  }
  async onOpen() {
    const container = this.contentEl;
    container.empty();
    container.addClass("hub3d-root");
    this.topIslandEl = container.createDiv({ cls: "hub3d-top-island" });
    this.trashZoneEl = container.createDiv({ cls: "hub3d-trash-zone" });
    (0, import_obsidian4.setIcon)(this.trashZoneEl, "trash-2");
    this.trashZoneEl.title = "\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438 \u0441\u044E\u0434\u0430 \u0442\u0435\u043C\u0443, \u043F\u0430\u043F\u043A\u0443 \u0438\u043B\u0438 \u0437\u0430\u043C\u0435\u0442\u043A\u0443 \u0434\u043B\u044F \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F";
    this.outsideZoneEl = container.createDiv({ cls: "hub3d-outside-zone" });
    (0, import_obsidian4.setIcon)(this.outsideZoneEl.createSpan({ cls: "hub3d-style-btn-icon" }), "folder-output");
    this.outsideZoneEl.createSpan({ text: "\u0412\u043D\u0435 \u0442\u0435\u043C" });
    this.outsideZoneEl.title = "\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438 \u0441\u044E\u0434\u0430 \u0437\u0430\u043C\u0435\u0442\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u0443\u0431\u0440\u0430\u0442\u044C \u0435\u0451 \u0438\u0437 \u0432\u0441\u0435\u0445 \u0442\u0435\u043C \u0438 \u043F\u0430\u043F\u043E\u043A";
    this.popoverEl = container.createDiv({ cls: "hub3d-dock-popover is-hidden" });
    this.bottomDockEl = container.createDiv({ cls: "hub3d-bottom-dock" });
    const canvasHost = container.createDiv({ cls: "hub3d-canvas-host" });
    this.engine = new BubbleCanvasEngine(canvasHost, {
      onNavigate: (next) => {
        if (next.program !== null) {
          this.level = { program: next.program, topicPath: "" };
        } else if (next.topicPath) {
          this.level = { program: this.level.program, topicPath: next.topicPath };
        }
        this.engine?.resetCamera();
        this.renderAll();
      },
      onInspectNote: (note) => {
        this.openNodeInspector(note);
      },
      onSavePosition: (id, x, y) => {
        this.plugin.settings.bubblePositions[id] = { x, y };
        void this.plugin.saveSettings();
      },
      onToggleLink: (fromId, toId) => {
        const links = this.plugin.settings.bubbleLinks;
        const idx = links.findIndex(
          (l) => l.from === fromId && l.to === toId || l.from === toId && l.to === fromId
        );
        if (idx !== -1) {
          links.splice(idx, 1);
          new import_obsidian4.Notice("\u0421\u0432\u044F\u0437\u044C \u043C\u0435\u0436\u0434\u0443 \u043F\u0443\u0437\u044B\u0440\u044F\u043C\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0430");
        } else {
          links.push({ from: fromId, to: toId });
          new import_obsidian4.Notice("\u041F\u0443\u0437\u044B\u0440\u0438 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u044B \u0432 \u0431\u043B\u043E\u043A");
        }
        void this.plugin.saveSettings();
        this.renderAll();
      },
      onRenameCluster: (clusterKey, currentTitle) => {
        new ClusterRenameModal(this.app, currentTitle, (nextTitle) => {
          this.plugin.settings.clusterNames[clusterKey] = nextTitle;
          void this.plugin.saveSettings();
          this.renderAll();
        }).open();
      },
      onDragStateChange: (draggingNode, overTrash, dropTarget) => {
        if (this.trashZoneEl) {
          this.trashZoneEl.toggleClass("is-armed", draggingNode !== null);
          this.trashZoneEl.toggleClass("is-over", overTrash);
        }
        const isDraggingNote = draggingNode?.kind === "note";
        if (this.outsideZoneEl) {
          this.outsideZoneEl.toggleClass("is-visible", isDraggingNote);
          this.outsideZoneEl.toggleClass("is-over", dropTarget?.kind === "outside");
        }
        if (this.topIslandEl) {
          this.topIslandEl.querySelectorAll("[data-drop-topic]").forEach((el) => {
            const isMatch = dropTarget?.kind === "crumb" && (el.dataset.dropTopic ?? "") === dropTarget.topicPath;
            el.toggleClass("is-drop-hover", isMatch);
          });
        }
      },
      onDropToTrash: (node) => {
        this.handleDeleteRequest(node);
      },
      onMoveNoteToTopic: (note, targetTopicPath) => {
        void this.moveNoteToTopic(note, targetTopicPath);
      },
      onStyleNote: (note, clientX, clientY) => {
        this.openNoteStylePopover(note, clientX, clientY);
      },
      onStyleBubble: (node, clientX, clientY) => {
        this.openBubbleStylePopover(node, clientX, clientY);
      }
    });
    this.engine.setDropZoneElements(this.trashZoneEl, this.outsideZoneEl, this.topIslandEl);
    this.engine.setResourcePathResolver((path) => this.app.vault.adapter.getResourcePath(path));
    this.registerDomEvent(window, "keydown", (e) => {
      if (!this.containerEl.isShown()) return;
      if (this.inspectorOverlay) {
        if (e.key === "Escape") {
          e.preventDefault();
          this.inspectorOverlay.close();
        }
        return;
      }
      if (e.key === "Escape" && this.stylePopoverEl) {
        e.preventDefault();
        this.closeNoteStylePopover();
        return;
      }
      if (e.key === "Escape" && this.popoverMode !== "none") {
        e.preventDefault();
        this.closePopover();
        return;
      }
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName || "")) return;
      const isActiveHub = this.app.workspace.getActiveViewOfType(_Hub3DView) === this;
      if (isActiveHub && ((e.ctrlKey || e.metaKey) && e.code === "KeyF" || !e.ctrlKey && !e.metaKey && !e.altKey && e.key === "/")) {
        e.preventDefault();
        this.openNoteSearch();
        return;
      }
      if (e.key === "Escape" || e.key === "Backspace") {
        this.navigateUp();
      }
    });
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", () => this.flushPendingRefresh())
    );
    this.registerEvent(
      this.app.workspace.on("layout-change", () => this.flushPendingRefresh())
    );
    this.unsubscribeEcosystem = subscribeEcosystemEvents((ev) => {
      if (ev.type === "focus:logged" || ev.type === "daily:updated") {
        this.renderTopIsland();
      }
    });
    this.refresh();
  }
  async onClose() {
    if (this.unsubscribeEcosystem) {
      this.unsubscribeEcosystem();
      this.unsubscribeEcosystem = null;
    }
    this.closeNoteStylePopover();
    this.inspectorOverlay?.destroy();
    this.inspectorOverlay = null;
    this.engine?.destroy();
    this.engine = null;
    this.contentEl.empty();
  }
  refresh() {
    this.dirtyRefresh = false;
    this.notes = this.plugin.scanner.scan();
    this.renderAll();
  }
  markDirtyOrRefresh() {
    if (this.inspectorOverlay || !this.containerEl.isShown()) {
      this.dirtyRefresh = true;
      return;
    }
    this.refresh();
  }
  flushPendingRefresh() {
    if (this.inspectorOverlay || !this.containerEl.isShown()) return;
    if (this.dirtyRefresh) {
      this.refresh();
    } else {
      this.engine?.requestRender();
    }
  }
  navigateUp() {
    if (this.level.topicPath) {
      const parts = topicParts(this.level.topicPath);
      parts.pop();
      this.level = { program: this.level.program, topicPath: parts.join("/") };
      this.engine?.resetCamera();
      this.renderAll();
    } else if (this.level.program !== null) {
      this.level = { program: null, topicPath: "" };
      this.engine?.resetCamera();
      this.renderAll();
    }
  }
  openNoteSearch() {
    if (this.notes.length === 0) {
      new import_obsidian4.Notice("3D-\u0437\u0430\u043C\u0435\u0442\u043E\u043A \u043F\u043E\u043A\u0430 \u043D\u0435\u0442");
      return;
    }
    new NoteSearchModal(this.app, this.notes, {
      onJump: (note) => this.navigateToNote(note),
      onOpen: (note, newTab) => {
        void this.app.workspace.openLinkText(note.path, "", newTab);
      },
      onInspect: (note) => this.openNodeInspector(note)
    }).open();
  }
  navigateToNote(note) {
    this.closePopover();
    this.closeNoteStylePopover();
    const currentProg = this.level.program;
    const targetProg = currentProg && currentProg !== "__none__" && note.programs.includes(currentProg) ? currentProg : note.programs[0] || "__none__";
    const targetTopic = note.topicPaths[0] || "";
    this.level = { program: targetProg, topicPath: targetTopic };
    this.renderAll();
    this.engine?.focusNote(note.path);
  }
  renderAll() {
    this.renderTopIsland();
    this.renderBottomDock();
    this.engine?.setData(
      this.notes,
      this.plugin.settings.virtualTopics,
      this.level,
      this.plugin.settings.bubblePositions,
      this.plugin.settings.bubbleLinks,
      this.plugin.settings.clusterNames,
      this.plugin.settings.noteStyles || {},
      this.plugin.settings.bubbleStyles || {}
    );
  }
  closePopover() {
    this.popoverMode = "none";
    if (this.popoverEl) {
      this.popoverEl.empty();
      this.popoverEl.addClass("is-hidden");
    }
    this.renderBottomDock();
  }
  togglePopover(mode) {
    if (this.popoverMode === mode) {
      this.closePopover();
      return;
    }
    this.popoverMode = mode;
    this.renderBottomDock();
    this.renderPopover();
  }
  renderBottomDock() {
    if (!this.bottomDockEl) return;
    this.bottomDockEl.empty();
    const topicBtn = this.bottomDockEl.createEl("button", {
      cls: "hub3d-dock-btn" + (this.popoverMode === "topic" ? " is-active" : ""),
      text: "+ \u0422\u0435\u043C\u0430"
    });
    topicBtn.title = "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043D\u043E\u0432\u0443\u044E \u0442\u0435\u043C\u0443 \u0432 1 \u043A\u043B\u0438\u043A";
    topicBtn.addEventListener("click", () => this.togglePopover("topic"));
    const folderBtn = this.bottomDockEl.createEl("button", {
      cls: "hub3d-dock-btn" + (this.popoverMode === "folder" ? " is-active" : ""),
      text: "+ \u041F\u0430\u043F\u043A\u0430"
    });
    folderBtn.title = "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u0430\u043F\u043A\u0443 \u0432\u043D\u0443\u0442\u0440\u0438 \u0442\u0435\u043C\u044B";
    folderBtn.addEventListener("click", () => this.togglePopover("folder"));
    const noteBtn = this.bottomDockEl.createEl("button", {
      cls: "hub3d-dock-btn is-primary" + (this.popoverMode === "note" ? " is-active" : ""),
      text: "+ \u0417\u0430\u043C\u0435\u0442\u043A\u0430"
    });
    noteBtn.title = "\u0421\u043E\u0437\u0434\u0430\u0442\u044C 3D-\u0437\u0430\u043C\u0435\u0442\u043A\u0443 \u0432 \u0442\u0435\u043A\u0443\u0449\u0435\u043C \u0440\u0430\u0437\u0434\u0435\u043B\u0435";
    noteBtn.addEventListener("click", () => this.togglePopover("note"));
  }
  getKnownPrograms() {
    const set = new Set(PRESET_PROGRAMS);
    for (const n of this.notes) {
      for (const p of n.programs) set.add(p);
    }
    for (const vt of this.plugin.settings.virtualTopics) {
      if (vt.program) set.add(vt.program);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, "ru"));
  }
  getKnownTopicsForProgram(prog) {
    const set = new Set(PRESET_TOPICS);
    for (const n of this.notes) {
      if (!prog || prog === "__none__" || n.programs.includes(prog)) {
        for (const t of n.topics) set.add(t);
      }
    }
    for (const vt of this.plugin.settings.virtualTopics) {
      if (!prog || vt.program === prog || vt.program === "") {
        const root = topicParts(vt.topicPath)[0];
        if (root) set.add(root);
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, "ru"));
  }
  renderPopover() {
    if (!this.popoverEl) return;
    this.popoverEl.empty();
    if (this.popoverMode === "none") {
      this.popoverEl.addClass("is-hidden");
      return;
    }
    this.popoverEl.removeClass("is-hidden");
    const currentProg = this.level.program && this.level.program !== "__none__" ? this.level.program : "";
    if (this.popoverMode === "topic") {
      this.popoverEl.createDiv({ cls: "hub3d-pop-header", text: "\u041D\u043E\u0432\u0430\u044F \u0442\u0435\u043C\u0430" });
      let selectedProg = currentProg || "Blender";
      if (!currentProg) {
        const progRow = this.popoverEl.createDiv({ cls: "hub3d-pop-chips" });
        for (const p of this.getKnownPrograms()) {
          const chip = progRow.createEl("button", {
            cls: "hub3d-pop-chip" + (p === selectedProg ? " is-selected" : ""),
            text: p
          });
          chip.addEventListener("click", () => {
            selectedProg = p;
            progRow.querySelectorAll(".hub3d-pop-chip").forEach((el) => el.removeClass("is-selected"));
            chip.addClass("is-selected");
          });
        }
      }
      const input = this.popoverEl.createEl("input", {
        type: "text",
        cls: "hub3d-pop-input",
        placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0442\u0435\u043C\u044B (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u0421\u0438\u043C\u0443\u043B\u044F\u0446\u0438\u0438)..."
      });
      const presetsRow = this.popoverEl.createDiv({ cls: "hub3d-pop-chips" });
      for (const preset of PRESET_TOPICS.slice(0, 6)) {
        const chip = presetsRow.createEl("button", { cls: "hub3d-pop-chip", text: preset });
        chip.addEventListener("click", () => {
          input.value = preset;
          submitTopic();
        });
      }
      const submitTopic = () => {
        const rawName = topicParts(input.value)[0];
        if (!rawName) {
          new import_obsidian4.Notice("\u0412\u0432\u0435\u0434\u0438 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0442\u0435\u043C\u044B");
          return;
        }
        const targetProg = currentProg || selectedProg;
        const exists = this.plugin.settings.virtualTopics.some(
          (vt) => vt.program === targetProg && vt.topicPath === rawName
        );
        if (!exists) {
          this.plugin.settings.virtualTopics.push({ program: targetProg, topicPath: rawName });
          void this.plugin.saveSettings();
        }
        if (!this.level.program) {
          this.level = { program: targetProg, topicPath: "" };
        }
        this.closePopover();
        this.renderAll();
        new import_obsidian4.Notice(`\u0422\u0435\u043C\u0430 \xAB${rawName}\xBB \u0441\u043E\u0437\u0434\u0430\u043D\u0430 \u0432 ${targetProg}`);
      };
      const actions = this.popoverEl.createDiv({ cls: "hub3d-pop-actions" });
      const okBtn = actions.createEl("button", { cls: "hub3d-dock-btn is-primary", text: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C" });
      okBtn.addEventListener("click", submitTopic);
      actions.createEl("button", { cls: "hub3d-dock-btn", text: "\u041E\u0442\u043C\u0435\u043D\u0430" }).addEventListener(
        "click",
        () => this.closePopover()
      );
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          submitTopic();
        }
      });
      window.setTimeout(() => input.focus(), 15);
      return;
    }
    if (this.popoverMode === "folder") {
      this.popoverEl.createDiv({ cls: "hub3d-pop-header", text: "\u041D\u043E\u0432\u0430\u044F \u043F\u0430\u043F\u043A\u0430" });
      const targetProg = currentProg || "Blender";
      let baseTopic = this.level.topicPath;
      if (!baseTopic) {
        const topics = this.getKnownTopicsForProgram(targetProg);
        baseTopic = topics[0] || "\u041C\u043E\u0434\u0435\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435";
        const topicRow = this.popoverEl.createDiv({ cls: "hub3d-pop-chips" });
        for (const t of topics.slice(0, 7)) {
          const chip = topicRow.createEl("button", {
            cls: "hub3d-pop-chip" + (t === baseTopic ? " is-selected" : ""),
            text: t
          });
          chip.addEventListener("click", () => {
            baseTopic = t;
            topicRow.querySelectorAll(".hub3d-pop-chip").forEach((el) => el.removeClass("is-selected"));
            chip.addClass("is-selected");
          });
        }
      } else {
        this.popoverEl.createDiv({
          cls: "hub3d-pop-sub",
          text: `\u0412\u043D\u0443\u0442\u0440\u0438: ${targetProg} / ${baseTopic}`
        });
      }
      const input = this.popoverEl.createEl("input", {
        type: "text",
        cls: "hub3d-pop-input",
        placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0430\u043F\u043A\u0438 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: Bevel \u0438\u043B\u0438 \u0424\u0430\u0441\u043A\u0438)..."
      });
      const submitFolder = () => {
        const subParts = topicParts(input.value);
        if (!subParts.length) {
          new import_obsidian4.Notice("\u0412\u0432\u0435\u0434\u0438 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0430\u043F\u043A\u0438");
          return;
        }
        const fullTopicPath = `${baseTopic}/${subParts.join("/")}`;
        const exists = this.plugin.settings.virtualTopics.some(
          (vt) => vt.program === targetProg && vt.topicPath === fullTopicPath
        );
        if (!exists) {
          this.plugin.settings.virtualTopics.push({ program: targetProg, topicPath: fullTopicPath });
          void this.plugin.saveSettings();
        }
        this.level = { program: targetProg, topicPath: baseTopic };
        this.closePopover();
        this.renderAll();
        new import_obsidian4.Notice(`\u041F\u0430\u043F\u043A\u0430 \xAB${subParts.join("/")}\xBB \u0441\u043E\u0437\u0434\u0430\u043D\u0430`);
      };
      const actions = this.popoverEl.createDiv({ cls: "hub3d-pop-actions" });
      actions.createEl("button", { cls: "hub3d-dock-btn is-primary", text: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u0430\u043F\u043A\u0443" }).addEventListener(
        "click",
        submitFolder
      );
      actions.createEl("button", { cls: "hub3d-dock-btn", text: "\u041E\u0442\u043C\u0435\u043D\u0430" }).addEventListener(
        "click",
        () => this.closePopover()
      );
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          submitFolder();
        }
      });
      window.setTimeout(() => input.focus(), 15);
      return;
    }
    if (this.popoverMode === "note") {
      this.popoverEl.createDiv({ cls: "hub3d-pop-header", text: "\u041D\u043E\u0432\u0430\u044F 3D-\u0437\u0430\u043C\u0435\u0442\u043A\u0430" });
      let selectedProg = currentProg || "Blender";
      let selectedTopic = this.level.topicPath;
      if (!currentProg) {
        const progRow = this.popoverEl.createDiv({ cls: "hub3d-pop-chips" });
        for (const p of this.getKnownPrograms()) {
          const chip = progRow.createEl("button", {
            cls: "hub3d-pop-chip" + (p === selectedProg ? " is-selected" : ""),
            text: p
          });
          chip.addEventListener("click", () => {
            selectedProg = p;
            progRow.querySelectorAll(".hub3d-pop-chip").forEach((el) => el.removeClass("is-selected"));
            chip.addClass("is-selected");
          });
        }
      } else {
        const contextLabel = selectedTopic ? `${selectedProg} / ${selectedTopic}` : `${selectedProg} (\u0431\u0435\u0437 \u0442\u0435\u043C\u044B)`;
        this.popoverEl.createDiv({ cls: "hub3d-pop-sub", text: `\u0420\u0430\u0437\u0434\u0435\u043B: ${contextLabel}` });
      }
      const input = this.popoverEl.createEl("input", {
        type: "text",
        cls: "hub3d-pop-input",
        placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438..."
      });
      const createNoteFile = async (openAfter) => {
        const rawTitle = input.value.trim();
        if (!rawTitle) {
          new import_obsidian4.Notice("\u0412\u0432\u0435\u0434\u0438 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438");
          return;
        }
        if (/[\\/:*?"<>|\x00-\x1f]/.test(rawTitle)) {
          new import_obsidian4.Notice('\u0412 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0438 \u043D\u0435\u043B\u044C\u0437\u044F \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \\ / : * ? " < > |');
          return;
        }
        const folder = (0, import_obsidian4.normalizePath)(this.plugin.settings.targetFolder || "\u0417\u043D\u0430\u043D\u0438\u044F");
        const filePath = (0, import_obsidian4.normalizePath)(`${folder}/${rawTitle}.md`);
        const existing = this.app.vault.getAbstractFileByPath(filePath);
        if (existing) {
          new import_obsidian4.Notice("\u0417\u0430\u043C\u0435\u0442\u043A\u0430 \u0441 \u0442\u0430\u043A\u0438\u043C \u0438\u043C\u0435\u043D\u0435\u043C \u0443\u0436\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442");
          if (openAfter && existing instanceof import_obsidian4.TFile) {
            this.closePopover();
            this.openInspectorForFile(existing);
          }
          return;
        }
        await this.ensureFolderExists(folder);
        const programsYaml = this.level.program === "__none__" ? "\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B: []" : `\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B:
  - ${JSON.stringify(selectedProg)}`;
        const topicsYaml = selectedTopic ? `\u0442\u0435\u043C\u044B:
  - ${JSON.stringify(selectedTopic)}` : "\u0442\u0435\u043C\u044B: []";
        const content = [
          "---",
          `\u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435: "${AREA_NAME}"`,
          '\u0442\u0438\u043F: "\u0417\u0430\u043C\u0435\u0442\u043A\u0430"',
          programsYaml,
          topicsYaml,
          '\u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A: ""',
          "---",
          ""
        ].join("\n");
        const created = await this.app.vault.create(filePath, content);
        this.plugin.scanner.setPending(created.path, {
          \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435: AREA_NAME,
          \u0442\u0438\u043F: "\u0417\u0430\u043C\u0435\u0442\u043A\u0430",
          \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B: this.level.program === "__none__" ? [] : [selectedProg],
          \u0442\u0435\u043C\u044B: selectedTopic ? [selectedTopic] : []
        });
        this.closePopover();
        this.refresh();
        new import_obsidian4.Notice(`\u0421\u043E\u0437\u0434\u0430\u043D\u043E: \xAB${created.basename}\xBB`);
        if (openAfter) {
          this.openInspectorForFile(created);
        }
      };
      const actions = this.popoverEl.createDiv({ cls: "hub3d-pop-actions" });
      actions.createEl("button", { cls: "hub3d-dock-btn is-primary", text: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044C" }).addEventListener(
        "click",
        () => void createNoteFile(true)
      );
      actions.createEl("button", { cls: "hub3d-dock-btn", text: "\u041D\u0430 \u0445\u043E\u043B\u0441\u0442" }).addEventListener(
        "click",
        () => void createNoteFile(false)
      );
      actions.createEl("button", { cls: "hub3d-dock-btn", text: "\u041E\u0442\u043C\u0435\u043D\u0430" }).addEventListener(
        "click",
        () => this.closePopover()
      );
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          void createNoteFile(!e.shiftKey);
        }
      });
      window.setTimeout(() => input.focus(), 15);
    }
  }
  async ensureFolderExists(folderPath) {
    let current = "";
    for (const part of (0, import_obsidian4.normalizePath)(folderPath).split("/")) {
      current = current ? `${current}/${part}` : part;
      const found = this.app.vault.getAbstractFileByPath(current);
      if (!found) {
        await this.app.vault.createFolder(current);
      } else if (!(found instanceof import_obsidian4.TFolder)) {
        throw new Error(`\u041F\u0443\u0442\u044C \u0437\u0430\u043D\u044F\u0442 \u0444\u0430\u0439\u043B\u043E\u043C: ${current}`);
      }
    }
  }
  getFocusProjectName() {
    const prog = this.level.program && this.level.program !== "__none__" ? this.level.program : "";
    const topic = this.level.topicPath.trim();
    if (prog && topic) return `${prog} / ${topic}`;
    if (prog) return prog;
    if (topic) return `${AREA_NAME} / ${topic}`;
    return AREA_NAME;
  }
  openFocusTracker() {
    const winApi = window.__myFocusTracker;
    const pluginApi = this.app.plugins?.getPlugin?.("my-focus-tracker");
    const api = winApi?.openFocusModal ? winApi : pluginApi;
    if (!api?.openFocusModal) {
      new import_obsidian4.Notice("\u041F\u043B\u0430\u0433\u0438\u043D my-focus-tracker \u043D\u0435 \u0430\u043A\u0442\u0438\u0432\u0435\u043D");
      return;
    }
    api.openFocusModal({ initialProject: this.getFocusProjectName() });
  }
  renderTopIsland() {
    if (!this.topIslandEl) return;
    this.topIslandEl.empty();
    const ecoHomeBtn = this.topIslandEl.createEl("button", {
      cls: "hub3d-crumb-btn hub3d-crumb-icon-btn"
    });
    (0, import_obsidian4.setIcon)(ecoHomeBtn, "home");
    ecoHomeBtn.title = "\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u0432 \u0434\u0430\u0448\u0431\u043E\u0440\u0434 3D (Shift+\u043A\u043B\u0438\u043A \u2014 \u0413\u043B\u0430\u0432\u043D\u0430\u044F)";
    ecoHomeBtn.setAttribute("aria-label", "\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u0432 \u0434\u0430\u0448\u0431\u043E\u0440\u0434 3D \u0438\u043B\u0438 \u043D\u0430 \u0413\u043B\u0430\u0432\u043D\u0443\u044E");
    ecoHomeBtn.addEventListener("click", (e) => {
      void openEcosystemSpace(this.app, e.shiftKey ? "home" : "3d", {
        newLeaf: e.ctrlKey || e.metaKey
      });
    });
    const ecoSwitchBtn = this.topIslandEl.createEl("button", {
      cls: "hub3d-crumb-btn hub3d-crumb-icon-btn"
    });
    (0, import_obsidian4.setIcon)(ecoSwitchBtn, "compass");
    ecoSwitchBtn.title = "\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432 \u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439 Velocity";
    ecoSwitchBtn.setAttribute("aria-label", "\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432 Velocity");
    ecoSwitchBtn.addEventListener("click", () => {
      const bridge = getGlobalEcosystemNavBridge();
      if (bridge) {
        bridge.openLauncher("3d-canvas");
      } else {
        void openEcosystemSpace(this.app, "home");
      }
    });
    if (this.level.program !== null) {
      const backBtn = this.topIslandEl.createEl("button", {
        cls: "hub3d-crumb-btn hub3d-back-btn",
        text: "\u2190"
      });
      backBtn.title = "\u041D\u0430\u0437\u0430\u0434 (Esc)";
      backBtn.addEventListener("click", () => this.navigateUp());
    }
    const rootBtn = this.topIslandEl.createEl("button", {
      cls: "hub3d-crumb-btn" + (this.level.program === null ? " is-current" : ""),
      text: "3D"
    });
    rootBtn.addEventListener("click", () => {
      this.level = { program: null, topicPath: "" };
      this.engine?.resetCamera();
      this.renderAll();
    });
    if (this.level.program !== null) {
      this.topIslandEl.createSpan({ cls: "hub3d-crumb-sep", text: "/" });
      const progLabel = this.level.program === "__none__" ? "\u0412\u043D\u0435 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C" : this.level.program;
      const progBtn = this.topIslandEl.createEl("button", {
        cls: "hub3d-crumb-btn" + (!this.level.topicPath ? " is-current" : ""),
        text: progLabel
      });
      progBtn.dataset.dropTopic = "";
      progBtn.dataset.dropLabel = `${progLabel} (\u0432\u043D\u0435 \u0442\u0435\u043C)`;
      progBtn.addEventListener("click", () => {
        this.level = { program: this.level.program, topicPath: "" };
        this.engine?.resetCamera();
        this.renderAll();
      });
    }
    if (this.level.topicPath) {
      const parts = topicParts(this.level.topicPath);
      parts.forEach((part, idx) => {
        this.topIslandEl.createSpan({ cls: "hub3d-crumb-sep", text: "/" });
        const subPath = parts.slice(0, idx + 1).join("/");
        const isLast = idx === parts.length - 1;
        const partBtn = this.topIslandEl.createEl("button", {
          cls: "hub3d-crumb-btn" + (isLast ? " is-current" : ""),
          text: part
        });
        if (!isLast) {
          partBtn.dataset.dropTopic = subPath;
          partBtn.dataset.dropLabel = part;
        }
        partBtn.addEventListener("click", () => {
          this.level = { program: this.level.program, topicPath: subPath };
          this.engine?.resetCamera();
          this.renderAll();
        });
      });
    }
    const programsCount = new Set(this.notes.flatMap((n) => n.programs)).size;
    this.topIslandEl.createSpan({
      cls: "hub3d-crumb-meta",
      text: `${this.notes.length} \u0437\u0430\u043C. \xB7 ${programsCount} \u043F\u0440\u043E\u0433\u0440.`
    });
    const searchBtn = this.topIslandEl.createEl("button", {
      cls: "hub3d-crumb-btn hub3d-crumb-icon-btn"
    });
    (0, import_obsidian4.setIcon)(searchBtn, "search");
    searchBtn.title = "\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u043F\u043E\u0438\u0441\u043A 3D-\u0437\u0430\u043C\u0435\u0442\u043A\u0438 (Ctrl+F \u0438\u043B\u0438 /)";
    searchBtn.setAttribute("aria-label", "\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u043F\u043E\u0438\u0441\u043A 3D-\u0437\u0430\u043C\u0435\u0442\u043A\u0438");
    searchBtn.addEventListener("click", () => this.openNoteSearch());
    const focusProject = this.getFocusProjectName();
    const now = /* @__PURE__ */ new Date();
    const todayISO = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const focusSummary = readVaultProjectFocusSummary(this.app, focusProject, todayISO);
    const hasFocusTime = focusSummary.todayMinutes > 0 || focusSummary.weekMinutes > 0;
    const focusBtn = this.topIslandEl.createEl("button", {
      cls: "hub3d-crumb-btn" + (hasFocusTime ? " hub3d-focus-pill-btn" : " hub3d-crumb-icon-btn") + (focusSummary.isRunningNow ? " is-current" : "")
    });
    const focusIconSpan = focusBtn.createSpan({ cls: "hub3d-focus-ico" });
    (0, import_obsidian4.setIcon)(focusIconSpan, "timer");
    if (hasFocusTime) {
      const labelMin = focusSummary.todayMinutes > 0 ? formatCompactFocusMinutesPure(focusSummary.todayMinutes) : formatCompactFocusMinutesPure(focusSummary.weekMinutes);
      focusBtn.createSpan({
        cls: "hub3d-focus-time",
        text: labelMin
      });
    }
    const tipParts = [`\u0424\u043E\u043A\u0443\u0441: ${focusProject}`];
    if (focusSummary.todayMinutes > 0) {
      tipParts.push(`\u0441\u0435\u0433\u043E\u0434\u043D\u044F ${formatCompactFocusMinutesPure(focusSummary.todayMinutes)}`);
    }
    if (focusSummary.weekMinutes > 0) {
      tipParts.push(`7 \u0434\u043D. ${formatCompactFocusMinutesPure(focusSummary.weekMinutes)}`);
    }
    const focusTitle = tipParts.join(" \xB7 ");
    focusBtn.title = focusTitle;
    focusBtn.setAttribute("aria-label", focusTitle);
    focusBtn.addEventListener("click", () => this.openFocusTracker());
    const isLinkOn = this.engine?.isLinkMode() ?? false;
    const linkBtn = this.topIslandEl.createEl("button", {
      cls: "hub3d-crumb-btn hub3d-crumb-icon-btn" + (isLinkOn ? " is-current" : "")
    });
    (0, import_obsidian4.setIcon)(linkBtn, "link-2");
    linkBtn.title = "\u0420\u0435\u0436\u0438\u043C \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u043F\u0443\u0437\u044B\u0440\u0435\u0439 (\u0438\u043B\u0438 Shift + \u043F\u0435\u0440\u0435\u0442\u0430\u0441\u043A\u0438\u0432\u0430\u043D\u0438\u0435 \u043C\u044B\u0448\u044C\u044E)";
    linkBtn.setAttribute("aria-label", "\u0420\u0435\u0436\u0438\u043C \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u043F\u0443\u0437\u044B\u0440\u0435\u0439");
    linkBtn.addEventListener("click", () => {
      if (!this.engine) return;
      const next = !this.engine.isLinkMode();
      this.engine.setLinkMode(next);
      if (next) new import_obsidian4.Notice("\u0422\u0430\u043F\u043D\u0438 \u0434\u0432\u0430 \u043F\u0443\u0437\u044B\u0440\u044F \u043F\u043E \u043E\u0447\u0435\u0440\u0435\u0434\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u0446\u0435\u043F\u0438\u0442\u044C \u0438\u0445");
      this.renderTopIsland();
    });
    const centerBtn = this.topIslandEl.createEl("button", {
      cls: "hub3d-crumb-btn hub3d-crumb-icon-btn"
    });
    (0, import_obsidian4.setIcon)(centerBtn, "crosshair");
    centerBtn.title = "\u0426\u0435\u043D\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0445\u043E\u043B\u0441\u0442";
    centerBtn.setAttribute("aria-label", "\u0426\u0435\u043D\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0445\u043E\u043B\u0441\u0442");
    centerBtn.addEventListener("click", () => this.engine?.resetCamera());
  }
  async moveNoteToTopic(note, targetTopicPath) {
    let nextTopics;
    if (!targetTopicPath) {
      nextTopics = [];
    } else {
      const targetRoot = topicParts(targetTopicPath)[0] || "";
      const kept = note.rawTopics.filter((rt) => {
        const mappedRoot = topicParts(mapTopic(rt))[0] || "";
        const currentRoot = topicParts(this.level.topicPath)[0] || "";
        return mappedRoot !== targetRoot && (!currentRoot || mappedRoot !== currentRoot);
      });
      nextTopics = Array.from(/* @__PURE__ */ new Set([...kept, targetTopicPath]));
    }
    await this.app.fileManager.processFrontMatter(note.file, (fm) => {
      fm["\u0442\u0435\u043C\u044B"] = nextTopics;
    });
    this.plugin.scanner.setPending(note.path, { \u0442\u0435\u043C\u044B: nextTopics });
    for (const key of Object.keys(this.plugin.settings.bubblePositions)) {
      if (key.endsWith(`::${note.path}`)) {
        delete this.plugin.settings.bubblePositions[key];
      }
    }
    await this.plugin.saveSettings();
    this.refresh();
    new import_obsidian4.Notice(
      targetTopicPath ? `\xAB${note.title}\xBB \u2192 ${targetTopicPath}` : `\xAB${note.title}\xBB \u0432\u044B\u043D\u0435\u0441\u0435\u043D\u0430 \u0437\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u044B \u0442\u0435\u043C`
    );
  }
  handleDeleteRequest(node) {
    if (node.kind === "note" && node.note) {
      const noteRef = node.note;
      new ConfirmDeleteModal(
        this.app,
        `\u0422\u043E\u0447\u043D\u043E \u043B\u0438 \u0432\u044B \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443 \xAB${noteRef.title}\xBB \u0432 \u043A\u043E\u0440\u0437\u0438\u043D\u0443?`,
        async () => {
          await this.app.vault.trash(noteRef.file, true);
          if (this.plugin.cleanupNotePath(noteRef.path)) {
            await this.plugin.saveSettings();
          }
          this.refresh();
          new import_obsidian4.Notice(`\u0417\u0430\u043C\u0435\u0442\u043A\u0430 \xAB${noteRef.title}\xBB \u0443\u0434\u0430\u043B\u0435\u043D\u0430`);
        }
      ).open();
      return;
    }
    if (node.kind === "topic" || node.kind === "folder") {
      const targetTopicPath = node.targetValue;
      const currentProg = this.level.program;
      const kindLabel = node.kind === "folder" ? "\u043F\u0430\u043F\u043A\u0443" : "\u0442\u0435\u043C\u0443";
      new ConfirmDeleteModal(
        this.app,
        `\u0422\u043E\u0447\u043D\u043E \u043B\u0438 \u0432\u044B \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C ${kindLabel} \xAB${node.label}\xBB? \u0421\u0430\u043C\u0438 \u0444\u0430\u0439\u043B\u044B \u0437\u0430\u043C\u0435\u0442\u043E\u043A \u043E\u0441\u0442\u0430\u043D\u0443\u0442\u0441\u044F \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435, \u043D\u043E \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0430 \u043A \u044D\u0442\u043E\u0439 ${node.kind === "folder" ? "\u043F\u0430\u043F\u043A\u0435" : "\u0442\u0435\u043C\u0435"} \u0431\u0443\u0434\u0435\u0442 \u0443\u0431\u0440\u0430\u043D\u0430.`,
        async () => {
          this.plugin.settings.virtualTopics = this.plugin.settings.virtualTopics.filter((vt) => {
            const progMatch = !currentProg || currentProg === "__none__" || vt.program === currentProg || vt.program === "";
            const pathMatch = vt.topicPath === targetTopicPath || vt.topicPath.startsWith(targetTopicPath + "/");
            return !(progMatch && pathMatch);
          });
          delete this.plugin.settings.bubblePositions[node.id];
          delete this.plugin.settings.bubbleStyles[node.id];
          await this.plugin.saveSettings();
          for (const n of this.notes) {
            const inProgram = !currentProg || (currentProg === "__none__" ? n.programs.length === 0 : n.programs.includes(currentProg));
            if (!inProgram) continue;
            const hasMatch = n.rawTopics.some((rt) => {
              const mapped = mapTopic(rt);
              return mapped === targetTopicPath || mapped.startsWith(targetTopicPath + "/");
            });
            if (hasMatch) {
              const nextTopics = n.rawTopics.filter((rt) => {
                const mapped = mapTopic(rt);
                return mapped !== targetTopicPath && !mapped.startsWith(targetTopicPath + "/");
              });
              await this.app.fileManager.processFrontMatter(n.file, (fm) => {
                fm["\u0442\u0435\u043C\u044B"] = nextTopics;
              });
              this.plugin.scanner.setPending(n.path, { \u0442\u0435\u043C\u044B: nextTopics });
            }
          }
          this.refresh();
          new import_obsidian4.Notice(`\u0423\u0434\u0430\u043B\u0435\u043D\u043E: \xAB${node.label}\xBB`);
        }
      ).open();
    }
  }
  openInspectorForFile(file) {
    this.inspectorOverlay?.destroy();
    this.engine?.setPaused(true);
    this.inspectorOverlay = new NoteSchemaOverlay(this.app, this.contentEl, file, () => {
      this.inspectorOverlay = null;
      this.engine?.setPaused(false);
      if (this.dirtyRefresh) {
        this.refresh();
      }
    });
    this.inspectorOverlay.open();
  }
  openNodeInspector(note) {
    this.openInspectorForFile(note.file);
  }
  closeNoteStylePopover() {
    if (this.styleOutsideHandler) {
      window.removeEventListener("pointerdown", this.styleOutsideHandler, true);
      this.styleOutsideHandler = void 0;
    }
    if (this.stylePasteHandler) {
      document.removeEventListener("paste", this.stylePasteHandler, true);
      this.stylePasteHandler = void 0;
    }
    this.stylePopoverEl?.remove();
    this.stylePopoverEl = null;
  }
  async savePastedIconImage(sourcePath, blob) {
    const extMap = {
      "image/png": "png",
      "image/jpeg": "jpg",
      "image/webp": "webp",
      "image/gif": "gif",
      "image/svg+xml": "svg"
    };
    const ext = extMap[blob.type] || "png";
    const fileName = `hub3d-icon-${Date.now()}.${ext}`;
    const targetPath = await this.app.fileManager.getAvailablePathForAttachment(fileName, sourcePath);
    const slashIdx = targetPath.lastIndexOf("/");
    if (slashIdx > 0) {
      await this.ensureFolderExists(targetPath.slice(0, slashIdx));
    }
    const buf = await blob.arrayBuffer();
    await this.app.vault.createBinary(targetPath, buf);
    return targetPath;
  }
  async readImageFromClipboard() {
    if (!navigator.clipboard?.read) return null;
    const items = await navigator.clipboard.read();
    for (const item of items) {
      const imgType = item.types.find((t) => t.startsWith("image/"));
      if (imgType) {
        return await item.getType(imgType);
      }
    }
    return null;
  }
  async renameNote(note, rawTitle) {
    const nextTitle = rawTitle.trim();
    if (!nextTitle) {
      new import_obsidian4.Notice("\u0412\u0432\u0435\u0434\u0438 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438");
      return;
    }
    if (nextTitle === note.title) {
      this.closeNoteStylePopover();
      return;
    }
    if (/[\\/:*?"<>|\x00-\x1f]/.test(nextTitle)) {
      new import_obsidian4.Notice('\u0412 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0438 \u043D\u0435\u043B\u044C\u0437\u044F \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \\ / : * ? " < > |');
      return;
    }
    const oldPath = note.path;
    const parentPath = note.file.parent?.path && note.file.parent.path !== "/" ? `${note.file.parent.path}/` : "";
    const newPath = (0, import_obsidian4.normalizePath)(`${parentPath}${nextTitle}.${note.file.extension}`);
    if (this.app.vault.getAbstractFileByPath(newPath)) {
      new import_obsidian4.Notice("\u0417\u0430\u043C\u0435\u0442\u043A\u0430 \u0441 \u0442\u0430\u043A\u0438\u043C \u0438\u043C\u0435\u043D\u0435\u043C \u0443\u0436\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442");
      return;
    }
    await this.app.fileManager.renameFile(note.file, newPath);
    if (this.plugin.remapNotePath(oldPath, newPath)) {
      await this.plugin.saveSettings();
    }
    this.closeNoteStylePopover();
    this.refresh();
    new import_obsidian4.Notice(`\u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u043E: \xAB${nextTitle}\xBB`);
  }
  openNoteStylePopover(note, clientX, clientY) {
    this.closeNoteStylePopover();
    const pop = this.contentEl.createDiv({ cls: "hub3d-note-style-popover" });
    this.stylePopoverEl = pop;
    const styles = this.plugin.settings.noteStyles;
    const current = styles[note.path] || {};
    const updateStyle = (patch) => {
      if (patch === null) {
        delete styles[note.path];
      } else {
        const next = { ...styles[note.path] || {}, ...patch };
        if (patch.icon !== void 0) delete next.iconImage;
        if (patch.iconImage !== void 0) delete next.icon;
        styles[note.path] = next;
      }
      void this.plugin.saveSettings();
      this.renderAll();
    };
    const renameRow = pop.createDiv({ cls: "hub3d-style-rename-row" });
    const renameInput = renameRow.createEl("input", {
      type: "text",
      value: note.title,
      cls: "hub3d-pop-input hub3d-style-rename-input",
      placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438\u2026"
    });
    const renameBtn = renameRow.createEl("button", {
      cls: "hub3d-dock-btn is-primary hub3d-style-rename-btn"
    });
    (0, import_obsidian4.setIcon)(renameBtn, "check");
    renameBtn.title = "\u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443 (Enter)";
    renameBtn.setAttribute("aria-label", "\u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443");
    const submitRename = () => {
      void this.renameNote(note, renameInput.value);
    };
    renameBtn.addEventListener("click", submitRename);
    renameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        submitRename();
      }
    });
    const iconRow = pop.createDiv({ cls: "hub3d-style-icons" });
    for (const ic of NOTE_STYLE_ICONS) {
      const btn = iconRow.createEl("button", {
        cls: "hub3d-style-icon-btn" + (current.icon === ic ? " is-active" : ""),
        text: ic
      });
      btn.addEventListener("click", () => {
        updateStyle({ icon: ic });
        iconRow.querySelectorAll(".hub3d-style-icon-btn").forEach((el) => el.removeClass("is-active"));
        btn.addClass("is-active");
      });
    }
    const applyPastedBlob = async (blob) => {
      try {
        const savedPath = await this.savePastedIconImage(note.path, blob);
        updateStyle({ iconImage: savedPath });
        this.closeNoteStylePopover();
        new import_obsidian4.Notice("\u0418\u043A\u043E\u043D\u043A\u0430 \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0430 \u0438\u0437 \u0431\u0443\u0444\u0435\u0440\u0430");
      } catch (err) {
        new import_obsidian4.Notice("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443: " + (err instanceof Error ? err.message : String(err)));
      }
    };
    const actions = pop.createDiv({ cls: "hub3d-style-actions" });
    const imgBtn = actions.createEl("button", { cls: "hub3d-dock-btn hub3d-style-action-btn" });
    (0, import_obsidian4.setIcon)(imgBtn.createSpan({ cls: "hub3d-style-btn-icon" }), "image");
    imgBtn.createSpan({ text: "\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0430" });
    imgBtn.title = "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 (\u0438\u043B\u0438 \u043D\u0430\u0436\u0430\u0442\u044C Ctrl+V)";
    imgBtn.addEventListener("click", () => {
      this.closeNoteStylePopover();
      new IconImagePickerModal(
        this.app,
        (file) => {
          updateStyle({ iconImage: file.path });
        },
        (blob) => {
          void applyPastedBlob(blob);
        }
      ).open();
    });
    const pasteBtn = actions.createEl("button", { cls: "hub3d-dock-btn hub3d-style-action-btn" });
    (0, import_obsidian4.setIcon)(pasteBtn.createSpan({ cls: "hub3d-style-btn-icon" }), "clipboard-paste");
    pasteBtn.createSpan({ text: "\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C" });
    pasteBtn.title = "\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443 \u0438\u0437 \u0431\u0443\u0444\u0435\u0440\u0430 (Ctrl+V)";
    pasteBtn.addEventListener("click", () => {
      void (async () => {
        try {
          const blob = await this.readImageFromClipboard();
          if (!blob) {
            new import_obsidian4.Notice("\u0412 \u0431\u0443\u0444\u0435\u0440\u0435 \u043E\u0431\u043C\u0435\u043D\u0430 \u043D\u0435\u0442 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0438");
            return;
          }
          await applyPastedBlob(blob);
        } catch {
          new import_obsidian4.Notice("\u041D\u0430\u0436\u043C\u0438 Ctrl+V, \u0447\u0442\u043E\u0431\u044B \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443 \u0438\u0437 \u0431\u0443\u0444\u0435\u0440\u0430");
        }
      })();
    });
    const resetBtn = actions.createEl("button", { cls: "hub3d-dock-btn hub3d-style-reset-btn" });
    (0, import_obsidian4.setIcon)(resetBtn, "rotate-ccw");
    resetBtn.title = "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0438\u043A\u043E\u043D\u043A\u0443";
    resetBtn.setAttribute("aria-label", "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0438\u043A\u043E\u043D\u043A\u0443");
    resetBtn.addEventListener("click", () => {
      updateStyle(null);
      this.closeNoteStylePopover();
    });
    const rootRect = this.contentEl.getBoundingClientRect();
    const popW = pop.offsetWidth || 248;
    const popH = pop.offsetHeight || 156;
    const left = Math.max(12, Math.min(rootRect.width - popW - 12, clientX - rootRect.left + 8));
    const top = Math.max(12, Math.min(rootRect.height - popH - 12, clientY - rootRect.top - 12));
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
    this.stylePasteHandler = (e) => {
      const items = Array.from(e.clipboardData?.items ?? []);
      const imgItem = items.find((it) => it.kind === "file" && it.type.startsWith("image/"));
      const file = imgItem?.getAsFile();
      if (!file) return;
      e.preventDefault();
      e.stopPropagation();
      void applyPastedBlob(file);
    };
    document.addEventListener("paste", this.stylePasteHandler, true);
    this.styleOutsideHandler = (e) => {
      if (!this.stylePopoverEl?.contains(e.target)) {
        this.closeNoteStylePopover();
      }
    };
    window.setTimeout(() => {
      if (this.styleOutsideHandler) {
        window.addEventListener("pointerdown", this.styleOutsideHandler, true);
      }
    }, 10);
  }
  openBubbleStylePopover(node, clientX, clientY) {
    this.closeNoteStylePopover();
    const pop = this.contentEl.createDiv({ cls: "hub3d-note-style-popover" });
    this.stylePopoverEl = pop;
    const styles = this.plugin.settings.bubbleStyles;
    let selectedFit = styles[node.id]?.fit ?? "logo";
    const updateStyle = (patch) => {
      if (patch === null) {
        delete styles[node.id];
      } else {
        styles[node.id] = { ...styles[node.id] || {}, ...patch };
      }
      void this.plugin.saveSettings();
      this.renderAll();
    };
    pop.createDiv({ cls: "hub3d-pop-header hub3d-style-title", text: node.label });
    const fitGrp = pop.createDiv({ cls: "hub3d-insp-seg-grp" });
    const fitOpts = [
      { value: "logo", label: "\u041B\u043E\u0433\u043E\u0442\u0438\u043F", title: "\u041F\u043E\u043B\u0443\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0439 \u0437\u043D\u0430\u043A \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443 \u0431\u0435\u0437 \u043E\u0431\u0440\u0435\u0437\u043A\u0438" },
      { value: "cover", label: "\u041E\u0431\u043B\u043E\u0436\u043A\u0430", title: "\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0432\u0435\u0441\u044C \u043F\u0443\u0437\u044B\u0440\u044C" }
    ];
    for (const opt of fitOpts) {
      const btn = fitGrp.createEl("button", {
        type: "button",
        cls: "hub3d-insp-seg-btn" + (opt.value === selectedFit ? " is-active" : ""),
        text: opt.label
      });
      btn.title = opt.title;
      btn.addEventListener("click", () => {
        selectedFit = opt.value;
        fitGrp.querySelectorAll(".hub3d-insp-seg-btn").forEach((el) => el.removeClass("is-active"));
        btn.addClass("is-active");
        if (styles[node.id]?.iconImage) {
          updateStyle({ fit: selectedFit });
        }
      });
    }
    const applyPastedBlob = async (blob) => {
      try {
        const savedPath = await this.savePastedIconImage("", blob);
        updateStyle({ iconImage: savedPath, fit: selectedFit });
        this.closeNoteStylePopover();
        new import_obsidian4.Notice("\u041B\u043E\u0433\u043E\u0442\u0438\u043F \u043F\u0443\u0437\u044B\u0440\u044F \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D \u0438\u0437 \u0431\u0443\u0444\u0435\u0440\u0430");
      } catch (err) {
        new import_obsidian4.Notice("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443: " + (err instanceof Error ? err.message : String(err)));
      }
    };
    const actions = pop.createDiv({ cls: "hub3d-style-actions" });
    const imgBtn = actions.createEl("button", { cls: "hub3d-dock-btn hub3d-style-action-btn" });
    (0, import_obsidian4.setIcon)(imgBtn.createSpan({ cls: "hub3d-style-btn-icon" }), "image");
    imgBtn.createSpan({ text: "\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0430" });
    imgBtn.title = "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 (\u0438\u043B\u0438 \u043D\u0430\u0436\u0430\u0442\u044C Ctrl+V)";
    imgBtn.addEventListener("click", () => {
      this.closeNoteStylePopover();
      new IconImagePickerModal(
        this.app,
        (file) => {
          updateStyle({ iconImage: file.path, fit: selectedFit });
        },
        (blob) => {
          void applyPastedBlob(blob);
        }
      ).open();
    });
    const pasteBtn = actions.createEl("button", { cls: "hub3d-dock-btn hub3d-style-action-btn" });
    (0, import_obsidian4.setIcon)(pasteBtn.createSpan({ cls: "hub3d-style-btn-icon" }), "clipboard-paste");
    pasteBtn.createSpan({ text: "\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C" });
    pasteBtn.title = "\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443 \u0438\u0437 \u0431\u0443\u0444\u0435\u0440\u0430 (Ctrl+V)";
    pasteBtn.addEventListener("click", () => {
      void (async () => {
        try {
          const blob = await this.readImageFromClipboard();
          if (!blob) {
            new import_obsidian4.Notice("\u0412 \u0431\u0443\u0444\u0435\u0440\u0435 \u043E\u0431\u043C\u0435\u043D\u0430 \u043D\u0435\u0442 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0438");
            return;
          }
          await applyPastedBlob(blob);
        } catch {
          new import_obsidian4.Notice("\u041D\u0430\u0436\u043C\u0438 Ctrl+V, \u0447\u0442\u043E\u0431\u044B \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443 \u0438\u0437 \u0431\u0443\u0444\u0435\u0440\u0430");
        }
      })();
    });
    const resetBtn = actions.createEl("button", { cls: "hub3d-dock-btn hub3d-style-reset-btn" });
    (0, import_obsidian4.setIcon)(resetBtn, "rotate-ccw");
    resetBtn.title = "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043B\u043E\u0433\u043E\u0442\u0438\u043F";
    resetBtn.setAttribute("aria-label", "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043B\u043E\u0433\u043E\u0442\u0438\u043F");
    resetBtn.addEventListener("click", () => {
      updateStyle(null);
      this.closeNoteStylePopover();
    });
    const rootRect = this.contentEl.getBoundingClientRect();
    const popW = pop.offsetWidth || 248;
    const popH = pop.offsetHeight || 118;
    const left = Math.max(12, Math.min(rootRect.width - popW - 12, clientX - rootRect.left + 8));
    const top = Math.max(12, Math.min(rootRect.height - popH - 12, clientY - rootRect.top - 12));
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
    this.stylePasteHandler = (e) => {
      const items = Array.from(e.clipboardData?.items ?? []);
      const imgItem = items.find((it) => it.kind === "file" && it.type.startsWith("image/"));
      const file = imgItem?.getAsFile();
      if (!file) return;
      e.preventDefault();
      e.stopPropagation();
      void applyPastedBlob(file);
    };
    document.addEventListener("paste", this.stylePasteHandler, true);
    this.styleOutsideHandler = (e) => {
      if (!this.stylePopoverEl?.contains(e.target)) {
        this.closeNoteStylePopover();
      }
    };
    window.setTimeout(() => {
      if (this.styleOutsideHandler) {
        window.addEventListener("pointerdown", this.styleOutsideHandler, true);
      }
    }, 10);
  }
};

// src/main.ts
var Hub3DPlugin = class extends import_obsidian5.Plugin {
  constructor() {
    super(...arguments);
    this.settings = structuredClone(DEFAULT_SETTINGS);
    this.refreshTimer = null;
  }
  async onload() {
    await this.loadSettings();
    this.scanner = new Vault3DScanner(this.app);
    this.registerView(VIEW_TYPE_3D_HUB, (leaf) => new Hub3DView(leaf, this));
    this.addRibbonIcon("box", "\u041E\u0442\u043A\u0440\u044B\u0442\u044C 3D Spatial Hub", () => {
      void this.activateView();
    });
    this.addCommand({
      id: "open-3d-spatial-hub",
      name: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0445\u043E\u043B\u0441\u0442 3D Spatial Hub",
      callback: () => {
        void this.activateView();
      }
    });
    this.addCommand({
      id: "open-active-note-schema",
      name: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0445\u0435\u043C\u0443 \u0442\u0435\u043A\u0443\u0449\u0435\u0439 3D-\u0437\u0430\u043C\u0435\u0442\u043A\u0438",
      callback: () => {
        const activeFile = this.app.workspace.getActiveFile();
        if (!activeFile || activeFile.extension !== "md") return;
        void this.activateView().then(() => {
          const leaf = this.app.workspace.getLeavesOfType(VIEW_TYPE_3D_HUB)[0];
          if (leaf?.view instanceof Hub3DView) {
            leaf.view.openInspectorForFile(activeFile);
          }
        });
      }
    });
    this.registerEvent(
      this.app.metadataCache.on("changed", (file) => {
        if (this.scanner.isRelevantFile(file)) this.scheduleRefresh();
      })
    );
    this.registerEvent(
      this.app.vault.on("delete", (file) => {
        if (!(file instanceof import_obsidian5.TFile)) return;
        if (file.extension === "md") {
          const cleaned = this.cleanupNotePath(file.path);
          if (cleaned) void this.saveSettings();
          if (cleaned || this.scanner.isKnownPath(file.path)) this.scheduleRefresh();
        } else if (this.cleanupAssetPath(file.path)) {
          void this.saveSettings();
          this.scheduleRefresh();
        }
      })
    );
    this.registerEvent(
      this.app.vault.on("rename", (file, oldPath) => {
        if (!(file instanceof import_obsidian5.TFile)) return;
        if (file.extension === "md") {
          const remapped = this.remapNotePath(oldPath, file.path);
          if (remapped) void this.saveSettings();
          if (remapped || this.scanner.isKnownPath(oldPath) || this.scanner.isRelevantFile(file)) {
            this.scheduleRefresh();
          }
        } else if (this.remapAssetPath(oldPath, file.path)) {
          void this.saveSettings();
          this.scheduleRefresh();
        }
      })
    );
  }
  onunload() {
    if (this.refreshTimer !== null) {
      window.clearTimeout(this.refreshTimer);
    }
  }
  async activateView() {
    const { workspace } = this.app;
    let leaf = workspace.getLeavesOfType(VIEW_TYPE_3D_HUB)[0] || null;
    if (!leaf) {
      leaf = workspace.getLeaf("tab");
      await leaf.setViewState({ type: VIEW_TYPE_3D_HUB, active: true });
    }
    await workspace.revealLeaf(leaf);
  }
  async openInspector(options) {
    await this.activateView();
    const leaf = this.app.workspace.getLeavesOfType(VIEW_TYPE_3D_HUB)[0];
    if (leaf?.view instanceof Hub3DView) {
      leaf.view.openInspectorForFile(options.file);
    }
  }
  scheduleRefresh() {
    if (this.app.workspace.getLeavesOfType(VIEW_TYPE_3D_HUB).length === 0) return;
    if (this.refreshTimer !== null) {
      window.clearTimeout(this.refreshTimer);
    }
    this.refreshTimer = window.setTimeout(() => {
      this.refreshTimer = null;
      for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE_3D_HUB)) {
        if (leaf.view instanceof Hub3DView) {
          leaf.view.markDirtyOrRefresh();
        }
      }
    }, 120);
  }
  async loadSettings() {
    const loaded = await this.loadData() ?? {};
    const defaults = structuredClone(DEFAULT_SETTINGS);
    this.settings = Object.assign(defaults, loaded);
    this.settings.virtualTopics = this.settings.virtualTopics || [];
    this.settings.bubblePositions = this.settings.bubblePositions || {};
    this.settings.bubbleLinks = this.settings.bubbleLinks || [];
    this.settings.clusterNames = this.settings.clusterNames || {};
    this.settings.noteStyles = this.settings.noteStyles || {};
    this.settings.bubbleStyles = this.settings.bubbleStyles || {};
  }
  remapNotePath(oldPath, newPath) {
    if (!oldPath || !newPath || oldPath === newPath) return false;
    let changed = false;
    const oldSuffix = `::${oldPath}`;
    const newSuffix = `::${newPath}`;
    const remapId = (id) => id.endsWith(oldSuffix) ? id.slice(0, -oldSuffix.length) + newSuffix : id;
    const existingStyle = this.settings.noteStyles[oldPath];
    if (existingStyle) {
      this.settings.noteStyles[newPath] = existingStyle;
      delete this.settings.noteStyles[oldPath];
      changed = true;
    }
    for (const key of Object.keys(this.settings.bubblePositions)) {
      if (key.endsWith(oldSuffix)) {
        const pos = this.settings.bubblePositions[key];
        if (pos) this.settings.bubblePositions[remapId(key)] = pos;
        delete this.settings.bubblePositions[key];
        changed = true;
      }
    }
    for (const link of this.settings.bubbleLinks) {
      const nextFrom = remapId(link.from);
      const nextTo = remapId(link.to);
      if (nextFrom !== link.from || nextTo !== link.to) {
        link.from = nextFrom;
        link.to = nextTo;
        changed = true;
      }
    }
    for (const key of Object.keys(this.settings.clusterNames)) {
      const parts = key.split("|");
      if (parts.some((p) => p.endsWith(oldSuffix))) {
        const nextKey = parts.map(remapId).sort().join("|");
        if (nextKey !== key) {
          const title = this.settings.clusterNames[key];
          if (title !== void 0) this.settings.clusterNames[nextKey] = title;
          delete this.settings.clusterNames[key];
          changed = true;
        }
      }
    }
    return changed;
  }
  cleanupNotePath(path) {
    if (!path) return false;
    let changed = false;
    const suffix = `::${path}`;
    if (this.settings.noteStyles[path]) {
      delete this.settings.noteStyles[path];
      changed = true;
    }
    for (const key of Object.keys(this.settings.bubblePositions)) {
      if (key.endsWith(suffix)) {
        delete this.settings.bubblePositions[key];
        changed = true;
      }
    }
    const prevLinksLen = this.settings.bubbleLinks.length;
    this.settings.bubbleLinks = this.settings.bubbleLinks.filter(
      (l) => !l.from.endsWith(suffix) && !l.to.endsWith(suffix)
    );
    if (this.settings.bubbleLinks.length !== prevLinksLen) changed = true;
    for (const key of Object.keys(this.settings.clusterNames)) {
      const parts = key.split("|");
      if (parts.some((p) => p.endsWith(suffix))) {
        const remaining = parts.filter((p) => !p.endsWith(suffix));
        const title = this.settings.clusterNames[key];
        delete this.settings.clusterNames[key];
        if (remaining.length >= 2 && title !== void 0) {
          const nextKey = remaining.sort().join("|");
          if (!this.settings.clusterNames[nextKey]) {
            this.settings.clusterNames[nextKey] = title;
          }
        }
        changed = true;
      }
    }
    return changed;
  }
  remapAssetPath(oldPath, newPath) {
    if (!oldPath || !newPath || oldPath === newPath) return false;
    let changed = false;
    for (const style of Object.values(this.settings.noteStyles)) {
      if (style.iconImage === oldPath) {
        style.iconImage = newPath;
        changed = true;
      }
    }
    for (const style of Object.values(this.settings.bubbleStyles)) {
      if (style.iconImage === oldPath) {
        style.iconImage = newPath;
        changed = true;
      }
    }
    return changed;
  }
  cleanupAssetPath(path) {
    if (!path) return false;
    let changed = false;
    for (const [notePath, style] of Object.entries(this.settings.noteStyles)) {
      if (style.iconImage === path) {
        delete style.iconImage;
        if (!style.icon) delete this.settings.noteStyles[notePath];
        changed = true;
      }
    }
    for (const [bubbleId, style] of Object.entries(this.settings.bubbleStyles)) {
      if (style.iconImage === path) {
        delete this.settings.bubbleStyles[bubbleId];
        changed = true;
      }
    }
    return changed;
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
};
