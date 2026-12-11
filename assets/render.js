/* README FORGE ── motor de render
   Un único dibujante de SVG parametrizado por tokens de tema. */
(function (global) {
  "use strict";

  const MONO = "'JetBrains Mono','SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace";
  const JP = "'Noto Sans CJK JP','Noto Sans JP','Hiragino Kaku Gothic ProN','Yu Gothic',sans-serif";
  const SANS = "'Helvetica Neue', Helvetica, Arial, 'Liberation Sans', sans-serif";
  const SERIF = "'Times New Roman', Times, 'Liberation Serif', serif";
  const ROUND = "'Nunito', 'Quicksand', 'Comic Sans MS', 'Trebuchet MS', sans-serif";

  const THEMES = {
    "brutalist-jp": {
      id: "brutalist-jp",
      accentInk: "#A8231A",
      step: 40,
      motif: "sun",
      vertical: "日本ブルータリズム",
      aboutStyle: "rows", stackStyle: "chips", statsStyle: "grid", contactStyle: "columns",
      name: "日本ブルータリズム",
      sub: "JAPANESE BRUTALISM",
      paper: "#E9E4D8", ink: "#141414", accent: "#D8312A",
      headerBg: "#141414", headerFg: "#E9E4D8",
      sealBg: "#D8312A", sealFg: "#E9E4D8",
      accentText: "#FFFFFF", grid: 0.05, border: 2, mono: MONO, jp: JP,
      header: "bar", chip: "outline", gauge: "blocks", radius: 0, seal: "square", tilt: true,
    },
    terminal: {
      id: "terminal",
      step: 16,
      motif: "scanlines",
      prompt: "$ ",
      aboutStyle: "terminal", stackStyle: "inline", statsStyle: "hero", contactStyle: "list",
      name: "ターミナル",
      sub: "TERMINAL",
      paper: "#08120A", ink: "#7DFF9A", accent: "#00FF66",
      headerBg: "#00FF66", headerFg: "#08120A",
      sealBg: "#08120A", sealFg: "#00FF66",
      accentText: "#08120A", grid: 0.07, border: 2, mono: MONO, jp: JP,
      header: "window", chip: "underline", gauge: "ascii", radius: 0, seal: "square",
    },
    swiss: {
      id: "swiss",
      step: 60,
      motif: "swiss",
      aboutStyle: "rows", stackStyle: "columns", statsStyle: "columns", contactStyle: "columns",
      name: "スイス",
      sub: "SWISS",
      paper: "#FFFFFF", ink: "#111111", accent: "#D7263D",
      headerBg: "#111111", headerFg: "#FFFFFF",
      sealBg: "#D7263D", sealFg: "#FFFFFF",
      accentText: "#FFFFFF", grid: 0.04, border: 1, mono: SANS, jp: JP,
      header: "plain", chip: "solid", gauge: "bar", radius: 0, seal: "circle",
    },
    blueprint: {
      id: "blueprint",
      step: 40,
      motif: "blueprint",
      titleBlock: true,
      aboutStyle: "rows", stackStyle: "chips", statsStyle: "grid", contactStyle: "chips",
      name: "設計図",
      sub: "BLUEPRINT",
      paper: "#0E1B2E", ink: "#D8E6FF", accent: "#4DA3FF",
      headerBg: "#4DA3FF", headerFg: "#0E1B2E",
      sealBg: "#0E1B2E", sealFg: "#4DA3FF",
      accentText: "#0E1B2E", grid: 0.1, border: 2, mono: MONO, jp: JP,
      header: "tab", chip: "outline", gauge: "blocks", radius: 0, seal: "square",
    },
    vaporwave: {
      id: "vaporwave",
      step: 48,
      motif: "vapor",
      gradientAccent: ["#FF71CE", "#00F0FF"],
      aboutStyle: "poster", stackStyle: "chips", statsStyle: "hero", contactStyle: "columns",
      name: "蒸気波",
      sub: "VAPORWAVE",
      paper: "#1A0B2E", ink: "#FF9BD2", accent: "#00F0FF",
      headerBg: "#FF71CE", headerFg: "#1A0B2E",
      sealBg: "#00F0FF", sealFg: "#1A0B2E",
      accentText: "#1A0B2E", grid: 0.12, border: 2, mono: SERIF, jp: JP,
      header: "window", chip: "solid", gauge: "bar", radius: 10, seal: "circle",
    },
    risograph: {
      id: "risograph",
      accentInk: "#B3261E",
      step: 24,
      motif: "halftone",
      glitch: true,
      aboutStyle: "rows", stackStyle: "inline", statsStyle: "grid", contactStyle: "chips",
      name: "孔版印刷",
      sub: "RISO",
      paper: "#F3E9D2", ink: "#17221B", accent: "#FF4B3E",
      headerBg: "#17221B", headerFg: "#F3E9D2",
      sealBg: "#B3261E", sealFg: "#F3E9D2",
      accentText: "#101A13", grid: 0.06, border: 2, mono: MONO, jp: JP,
      header: "plain", chip: "outline", gauge: "blocks", radius: 0, seal: "circle",
    },
    dos: {
      id: "dos",
      step: 8,
      motif: "bevel",
      prompt: "C:\\> ",
      aboutStyle: "terminal", stackStyle: "inline", statsStyle: "columns", contactStyle: "list",
      name: "DOS",
      sub: "RETRO",
      paper: "#0000AA", ink: "#FFFFFF", accent: "#FFFF55",
      headerBg: "#FFFFFF", headerFg: "#0000AA",
      sealBg: "#FFFF55", sealFg: "#0000AA",
      accentText: "#0000AA", grid: 0.1, border: 2, mono: MONO, jp: JP,
      header: "bar", chip: "solid", gauge: "ascii", radius: 0, seal: "square",
    },
    kawaii: {
      id: "kawaii",
      accentInk: "#B03A6E",
      step: 32,
      motif: "hearts",
      face: true,
      aboutStyle: "poster", stackStyle: "chips", statsStyle: "hero", contactStyle: "chips",
      name: "かわいい",
      sub: "KAWAII",
      paper: "#FFF1F5", ink: "#3A2E39", accent: "#FF7BAC",
      headerBg: "#FFB6D5", headerFg: "#3A2E39",
      sealBg: "#FF7BAC", sealFg: "#3A2E39",
      accentText: "#3A2E39", grid: 0.06, border: 3, mono: ROUND, jp: JP,
      header: "tab", chip: "solid", gauge: "dots", radius: 16, seal: "circle",
    },
    cybercore: {
      id: "cybercore",
      step: 24,
      motif: "cyber",
      chamfer: true, glitch: true,
      aboutStyle: "terminal", stackStyle: "columns", statsStyle: "hero", contactStyle: "list",
      name: "サイバーコア",
      sub: "CYBERCORE",
      paper: "#06070D", ink: "#E8F3FF", accent: "#00E5FF",
      headerBg: "#0D1226", headerFg: "#00E5FF",
      sealBg: "#FF2E97", sealFg: "#06070D",
      accentText: "#06070D", grid: 0.14, border: 2, mono: MONO, jp: JP,
      header: "window", chip: "solid", gauge: "bar", radius: 0, seal: "square", glyph: "電",
    },
    "frutiger-aero": {
      id: "frutiger-aero",
      accentInk: "#2E7D32",
      step: 64,
      motif: "aero",
      gradientAccent: ["#8EF0B0", "#00A8E8"],
      aboutStyle: "rows", stackStyle: "chips", statsStyle: "columns", contactStyle: "columns",
      name: "フルーティガー・エアロ",
      sub: "FRUTIGER AERO",
      paper: "#E9F7FF", ink: "#0B4F6C", accent: "#7ED957",
      headerBg: "#0077B6", headerFg: "#FFFFFF",
      sealBg: "#7ED957", sealFg: "#0B4F6C",
      accentText: "#0B4F6C", grid: 0.05, border: 2, mono: SANS, jp: JP,
      header: "window", chip: "solid", gauge: "bar", radius: 14, seal: "circle", glyph: "水",
    },
    "brutalist-ru": {
      id: "brutalist-ru",
      step: 48,
      motif: "constructivist",
      aboutStyle: "poster", stackStyle: "columns", statsStyle: "columns", contactStyle: "list",
      name: "ロシア・ブルータリズム",
      sub: "RUSSIAN BRUTALISM",
      paper: "#F0E6D2", ink: "#1A1A1A", accent: "#C8102E",
      headerBg: "#1A1A1A", headerFg: "#F0E6D2",
      sealBg: "#C8102E", sealFg: "#F0E6D2",
      accentText: "#F0E6D2", grid: 0.06, border: 3, mono: SANS, jp: JP,
      header: "tab", chip: "solid", gauge: "blocks", radius: 0, seal: "square", glyph: "工",
    },
    laincore: {
      id: "laincore",
      accentInk: "#A99BD0",
      step: 20,
      motif: "wire",
      aboutStyle: "terminal", stackStyle: "inline", statsStyle: "grid", contactStyle: "list",
      name: "レインコア",
      sub: "LAINCORE",
      paper: "#141118", ink: "#B9B3C9", accent: "#7C6BA8",
      headerBg: "#1E1A26", headerFg: "#B9B3C9",
      sealBg: "#7C6BA8", sealFg: "#141118",
      accentText: "#FFFFFF", grid: 0.1, border: 1, mono: MONO, jp: JP,
      header: "plain", chip: "underline", gauge: "dots", radius: 0, seal: "circle", glyph: "層",
    },
    dreamcore: {
      id: "dreamcore",
      accentInk: "#B23B7E",
      step: 48,
      motif: "dream",
      aboutStyle: "poster", stackStyle: "chips", statsStyle: "hero", contactStyle: "chips",
      name: "ドリームコア",
      sub: "DREAMCORE",
      paper: "#F6ECFF", ink: "#6B5B8E", accent: "#FF9ECF",
      headerBg: "#E6D6FF", headerFg: "#574775",
      sealBg: "#B23B7E", sealFg: "#FFFFFF",
      accentText: "#2A1B36", grid: 0.04, border: 2, mono: ROUND, jp: JP,
      header: "plain", chip: "solid", gauge: "bar", radius: 16, seal: "circle", glyph: "夢",
    },
    lgbt: {
      id: "lgbt",
      step: 40,
      motif: "rainbow",
      pride: true,
      aboutStyle: "rows", stackStyle: "columns", statsStyle: "columns", contactStyle: "columns",
      name: "レインボー",
      sub: "LGBT",
      paper: "#FFF7FA", ink: "#1F1F28", accent: "#B5179E",
      headerBg: "#1F1F28", headerFg: "#FFFFFF",
      sealBg: "#B5179E", sealFg: "#FFFFFF",
      accentText: "#FFFFFF", grid: 0.04, border: 2, mono: SANS, jp: JP,
      header: "window", chip: "solid", gauge: "bar", radius: 8, seal: "circle", glyph: "虹",
      stripe: ["#E40303", "#FF8C00", "#FFED00", "#008026", "#24408E", "#732982"],
    },
    furry: {
      id: "furry",
      accentInk: "#A64B1E",
      step: 32,
      motif: "paws",
      paw: true,
      aboutStyle: "poster", stackStyle: "chips", statsStyle: "grid", contactStyle: "list",
      name: "ファーリー",
      sub: "FURRY",
      paper: "#FFF1E0", ink: "#3B2A20", accent: "#E07A3F",
      headerBg: "#3B2A20", headerFg: "#FFF1E0",
      sealBg: "#A64B1E", sealFg: "#FFF1E0",
      accentText: "#1F1410", grid: 0.05, border: 2, mono: ROUND, jp: JP,
      header: "tab", chip: "solid", gauge: "dots", radius: 12, seal: "circle", glyph: "爪",
    },
    witchcore: {
      id: "witchcore",
      step: 56,
      motif: "magic",
      wax: true,
      aboutStyle: "rows", stackStyle: "columns", statsStyle: "hero", contactStyle: "columns",
      name: "ウィッチコア",
      sub: "WITCHCORE",
      paper: "#F2E8CF", ink: "#2A1B12", accent: "#7A1F2B",
      headerBg: "#2A1B12", headerFg: "#F2E8CF",
      sealBg: "#C9A227", sealFg: "#2A1B12",
      accentText: "#F2E8CF", grid: 0.05, border: 2,
      mono: "'Times New Roman', Times, 'Liberation Serif', serif", jp: JP,
      header: "plain", chip: "outline", gauge: "ascii", radius: 0, seal: "circle", glyph: "魔",
    },
    internetcore: {
      id: "internetcore",
      accentInk: "#005A00",
      step: 16,
      motif: "web",
      construction: true,
      aboutStyle: "terminal", stackStyle: "inline", statsStyle: "columns", contactStyle: "list",
      name: "インターネットコア",
      sub: "INTERNETCORE",
      paper: "#D4D0C8", ink: "#000080", accent: "#008000",
      headerBg: "#000080", headerFg: "#FFFFFF",
      sealBg: "#008000", sealFg: "#FFFFFF",
      accentText: "#FFFFFF", grid: 0.08, border: 2,
      mono: "'Courier New', Courier, 'Liberation Mono', monospace", jp: JP,
      header: "window", chip: "outline", gauge: "blocks", radius: 0, seal: "square", glyph: "網",
    },
    neumorphism: {
      id: "neumorphism",
      motif: "neu",
      step: 40,
      aboutStyle: "rows", stackStyle: "chips", statsStyle: "grid", contactStyle: "columns",
      name: "ニューモーフィズム",
      sub: "NEUMORPHISM",
      paper: "#E0E5EC", ink: "#3B4453", accent: "#B8C5D6",
      headerBg: "#E0E5EC", headerFg: "#3B4453",
      sealBg: "#D1D9E6", sealFg: "#3B4453",
      accentInk: "#4E5E75",
      accentText: "#25303F", grid: 0.03, border: 2, mono: SANS, jp: JP,
      header: "plain", chip: "outline", gauge: "bar", radius: 10, seal: "circle", glyph: "柔",
    },
  };

  const WIDGETS = [
    { id: "about", no: "01", jp: "自己紹介", en: "ABOUT", alt: "Sobre mí" },
    { id: "stack", no: "02", jp: "技術", en: "STACK", alt: "Tecnologías" },
    { id: "skills", no: "03", jp: "技能", en: "SKILLS", alt: "Habilidades" },
    { id: "stats", no: "04", jp: "統計", en: "STATS", alt: "Estadísticas" },
    { id: "projects", no: "05", jp: "作品", en: "PROJECTS", alt: "Proyectos" },
    { id: "experience", no: "06", jp: "経歴", en: "EXPERIENCE", alt: "Experiencia" },
    { id: "certs", no: "07", jp: "認定", en: "CERTS", alt: "Certificaciones" },
    { id: "contact", no: "08", jp: "連絡", en: "CONTACT", alt: "Contacto" },
  ];

  // ── utilidades ────────────────────────────────────────────────
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function tw(text, size) {
    let total = 0;
    for (const ch of String(text)) total += ch.codePointAt(0) > 0x2e80 ? size : size * 0.6;
    return total;
  }

  function clip(text, maxWidth, size) {
    const value = String(text == null ? "" : text);
    if (tw(value, size) <= maxWidth) return value;
    let out = value;
    while (out.length > 1 && tw(out + "…", size) > maxWidth) out = out.slice(0, -1);
    return out + "…";
  }

  function txt(t, x, y, value, o) {
    o = o || {};
    const font = o.jp ? t.jp : t.mono;
    const attrs = [
      `x="${x}"`, `y="${y}"`, `font-family="${font}"`,
      `font-size="${o.size || 15}"`, `font-weight="${o.weight || 400}"`,
      `fill="${o.fill || t.ink}"`, `text-anchor="${o.anchor || "start"}"`,
    ];
    if (o.ls) attrs.push(`letter-spacing="${o.ls}"`);
    if (o.opacity != null) attrs.push(`opacity="${o.opacity}"`);
    return `<text ${attrs.join(" ")}>${esc(value)}</text>`;
  }

  function rect(t, x, y, w, h, o) {
    o = o || {};
    if (o.chamfer) {
      const c = Math.min(o.chamfer, w / 2, h / 2);
      const x2 = x + w, y2 = y + h;
      return `<path d="M ${x + c} ${y} H ${x2 - c} L ${x2} ${y + c} V ${y2 - c} L ${x2 - c} ${y2} H ${x + c} L ${x} ${y2 - c} V ${y + c} Z" ` +
        `fill="${o.fill || "none"}" stroke="${o.stroke || "none"}" stroke-width="${o.sw || t.border}"/>`;
    }
    const rx = o.rx ? ` rx="${o.rx}"` : "";
    return `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}"${rx} ` +
      `fill="${o.fill || "none"}" stroke="${o.stroke || "none"}" stroke-width="${o.sw || t.border}"/>`;
  }

  function line(t, x1, y1, x2, y2, opacity) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${t.ink}" ` +
      `stroke-width="${t.border}" opacity="${opacity == null ? 1 : opacity}"/>`;
  }

  function sealBg(t, label) {
    if ((t.seal || "square") === "circle") {
      return `<circle cx="28" cy="28" r="26" fill="${t.sealBg}"/>` +
        txt(t, 28, 36, label, { size: 20, weight: 900, fill: t.sealFg, anchor: "middle" });
    }
    return `<rect x="0" y="0" width="56" height="56" fill="${t.sealBg}"/>` +
      txt(t, 28, 37, label, { size: 22, weight: 900, fill: t.sealFg, anchor: "middle" });
  }

  function header(t, num, jp, en, handle) {
    const style = t.header || "bar";
    const pre = t.prompt || "";

    function title(x, y, size, fill) {
      const offset = pre ? tw(pre, size) : 0;
      const parts = [];
      if (pre) parts.push(txt(t, x, y, pre, { size, weight: 700, fill, opacity: 0.7 }));
      if (t.glitch) {
        parts.push(txt(t, x + offset + 2, y + 1, jp, {
          size, weight: 700, jp: true, fill: t.sealBg, opacity: 0.55,
        }));
      }
      parts.push(txt(t, x + offset, y, jp, { size, weight: 700, jp: true, fill }));
      parts.push(txt(t, x + offset + tw(jp, size) + 12, y, "/ " + en, {
        size: size * 0.74, weight: 700, fill, ls: 3, opacity: 0.85,
      }));
      return parts.join("");
    }

    function meta(x, y, fill, opacity) {
      const label = "@" + handle + " ── PROFILE";
      if (!t.titleBlock) {
        const badgeX = x - tw(label, 12) - 20;
        const badge = t.face
          ? sealFace(badgeX, y - 4, 8, fill)
          : t.paw ? sealPaw(badgeX, y - 4, 11, fill) : "";
        return badge + txt(t, x, y, label, { size: 12, fill, anchor: "end", ls: 2, opacity });
      }
      return `<rect x="${x - 216}" y="10" width="216" height="36" fill="none" stroke="${fill}" stroke-width="1" opacity="0.6"/>` +
        `<line x1="${x - 216}" y1="28" x2="${x}" y2="28" stroke="${fill}" stroke-width="1" opacity="0.4"/>` +
        txt(t, x - 208, 24, "DWG 6_BLOQ", { size: 9, fill, ls: 1 }) +
        txt(t, x, 24, num, { size: 9, fill, anchor: "end", ls: 1 }) +
        txt(t, x - 208, 41, "SCALE 1:1", { size: 8, fill, opacity: 0.7 }) +
        txt(t, x, 41, "REV 2026", { size: 8, fill, anchor: "end", opacity: 0.7 });
    }

    if (style === "plain") {
      return txt(t, 40, 48, num, { size: 44, weight: 900, fill: accentInk(t) }) +
        title(128, 38, 22, t.ink) +
        meta(1176, 38, t.ink, 0.55) +
        `<line x1="0" y1="56" x2="1200" y2="56" stroke="${t.ink}" stroke-width="${Math.max(2, t.border)}"/>`;
    }
    if (style === "tab") {
      const titleW = (pre ? tw(pre, 19) : 0) + tw(jp, 19) + tw(en, 14) + 110;
      return sealBg(t, num) +
        `<rect x="56" y="0" width="${titleW}" height="56" fill="${t.headerBg}"/>` +
        title(72, 36, 19, t.headerFg) +
        meta(1176, 35, t.ink, 0.55) +
        `<line x1="0" y1="56" x2="1200" y2="56" stroke="${t.ink}" stroke-width="${Math.max(2, t.border)}"/>`;
    }
    if (style === "window") {
      return `<rect x="0" y="0" width="1200" height="56" fill="${t.headerBg}"/>` +
        `<circle cx="26" cy="28" r="7" fill="${t.accent}"/>` +
        `<circle cx="50" cy="28" r="7" fill="${t.headerFg}" opacity="0.5"/>` +
        `<circle cx="74" cy="28" r="7" fill="${t.headerFg}" opacity="0.22"/>` +
        txt(t, 106, 36, num, { size: 14, weight: 900, fill: t.headerFg, opacity: 0.6 }) +
        title(138, 36, 19, t.headerFg) +
        meta(1176, 35, t.headerFg, 0.6);
    }
    return `<rect x="0" y="0" width="1200" height="56" fill="${t.headerBg}"/>` +
      sealBg(t, num) +
      title(78, 36, 19, t.headerFg) +
      meta(1176, 35, t.headerFg, 0.7);
  }

  function starPath(x, y, s) {
    return `M ${x} ${y - s} L ${x + s * 0.28} ${y - s * 0.28} L ${x + s} ${y} ` +
      `L ${x + s * 0.28} ${y + s * 0.28} L ${x} ${y + s} ` +
      `L ${x - s * 0.28} ${y + s * 0.28} L ${x - s} ${y} ` +
      `L ${x - s * 0.28} ${y - s * 0.28} Z`;
  }

  function heartPath(x, y, s) {
    return `M ${x} ${y + s * 0.9} C ${x - s} ${y + s * 0.2} ${x - s * 0.8} ${y - s * 0.7} ${x} ${y - s * 0.25} ` +
      `C ${x + s * 0.8} ${y - s * 0.7} ${x + s} ${y + s * 0.2} ${x} ${y + s * 0.9} Z`;
  }

  function pawPath(x, y, s) {
    return `<ellipse cx="${x}" cy="${y + s * 0.35}" rx="${s * 0.55}" ry="${s * 0.45}"/>` +
      `<circle cx="${x - s * 0.55}" cy="${y - s * 0.25}" r="${s * 0.2}"/>` +
      `<circle cx="${x - s * 0.2}" cy="${y - s * 0.5}" r="${s * 0.2}"/>` +
      `<circle cx="${x + s * 0.2}" cy="${y - s * 0.5}" r="${s * 0.2}"/>` +
      `<circle cx="${x + s * 0.55}" cy="${y - s * 0.25}" r="${s * 0.2}"/>`;
  }

  function sealPaw(cx, cy, s, color) {
    return `<g fill="${color}">${pawPath(cx, cy, s)}</g>`;
  }

  function sealFace(cx, cy, r, color) {
    return `<circle cx="${cx - r * 0.45}" cy="${cy - r * 0.2}" r="${r * 0.16}" fill="${color}"/>` +
      `<circle cx="${cx + r * 0.45}" cy="${cy - r * 0.2}" r="${r * 0.16}" fill="${color}"/>` +
      `<path d="M ${cx - r * 0.45} ${cy + r * 0.35} Q ${cx} ${cy + r * 0.8} ${cx + r * 0.45} ${cy + r * 0.35}" ` +
      `fill="none" stroke="${color}" stroke-width="${Math.max(2, r * 0.14)}" stroke-linecap="round"/>`;
  }

  // ── motivos de fondo por estética ────────────────────────────
  const MOTIFS = {
    sun(t) {
      return `<circle cx="1030" cy="220" r="150" fill="${t.accent}" opacity="0.06"/>` +
        `<circle cx="1030" cy="220" r="118" fill="none" stroke="${t.accent}" stroke-width="1" opacity="0.1"/>`;
    },
    constructivist(t, h) {
      return `<path d="M 0 0 L 250 0 L 0 ${Math.min(360, h)} Z" fill="${t.accent}" opacity="0.08"/>` +
        `<rect x="820" y="0" width="180" height="${h}" fill="${t.ink}" opacity="0.03" transform="rotate(-12 910 ${h / 2})"/>` +
        `<circle cx="1060" cy="140" r="60" fill="${t.accent}" opacity="0.07"/>`;
    },
    scanlines(t, h) {
      const parts = [];
      for (let y = 0; y < h; y += 5) {
        parts.push(`<line x1="0" y1="${y}" x2="1200" y2="${y}" stroke="${t.ink}" stroke-width="1" opacity="0.04"/>`);
      }
      return parts.join("");
    },
    swiss(t, h) {
      return `<rect x="0" y="${h * 0.72}" width="1200" height="1" fill="${t.ink}" opacity="0.12"/>` +
        `<rect x="840" y="56" width="1" height="${h - 62}" fill="${t.ink}" opacity="0.12"/>` +
        `<circle cx="1090" cy="120" r="26" fill="${t.accent}" opacity="0.12"/>`;
    },
    blueprint(t, h) {
      const parts = [];
      for (let x = 40; x < 1200; x += 80) {
        parts.push(`<line x1="${x}" y1="56" x2="${x}" y2="66" stroke="${t.ink}" stroke-width="1" opacity="0.2"/>`);
      }
      for (let y = 80; y < h; y += 80) {
        parts.push(`<line x1="0" y1="${y}" x2="10" y2="${y}" stroke="${t.ink}" stroke-width="1" opacity="0.2"/>`);
      }
      parts.push(`<line x1="40" y1="56" x2="40" y2="${h}" stroke="${t.ink}" stroke-width="1" stroke-dasharray="4 6" opacity="0.12"/>`);
      parts.push(`<line x1="0" y1="${h - 40}" x2="1200" y2="${h - 40}" stroke="${t.ink}" stroke-width="1" stroke-dasharray="4 6" opacity="0.12"/>`);
      return parts.join("");
    },
    vapor(t, h) {
      const parts = [];
      const cx = 980, cy = 200, r = 120;
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${t.accent}" opacity="0.16"/>`);
      for (let y = cy - r + 8; y < cy + r; y += 12) {
        parts.push(`<rect x="${cx - r}" y="${y}" width="${2 * r}" height="4" fill="${t.paper}" opacity="0.85"/>`);
      }
      for (let i = 0; i < 8; i++) {
        const x = 600 + i * 80;
        parts.push(`<line x1="${x}" y1="${h - 6}" x2="600" y2="${h - 140}" stroke="${t.ink}" stroke-width="1" opacity="0.08"/>`);
      }
      for (let j = 0; j < 4; j++) {
        const y = h - 140 + j * 34;
        parts.push(`<line x1="0" y1="${y}" x2="1200" y2="${y}" stroke="${t.ink}" stroke-width="1" opacity="0.08"/>`);
      }
      return parts.join("");
    },
    halftone(t, h) {
      const parts = [];
      for (let y = 70; y < h; y += 22) {
        for (let x = 10; x < 1200; x += 22) {
          parts.push(`<circle cx="${x}" cy="${y}" r="2.2" fill="${t.accent}" opacity="0.1"/>`);
        }
      }
      return parts.join("");
    },
    bevel(t, h) {
      return `<rect x="4" y="60" width="1192" height="${h - 70}" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.7"/>` +
        `<rect x="6" y="62" width="1188" height="${h - 74}" fill="none" stroke="${t.ink}" stroke-width="1" opacity="0.5"/>`;
    },
    hearts(t) {
      const spots = [[1050, 150, 18], [1100, 260, 12], [980, 340, 10], [120, 380, 14], [1120, 90, 9]];
      return spots.map(([x, y, s]) => `<path d="${heartPath(x, y, s)}" fill="${t.accent}" opacity="0.12"/>`).join("");
    },
    cyber(t, h) {
      const parts = [];
      for (let y = 60; y < h; y += 6) {
        parts.push(`<line x1="0" y1="${y}" x2="1200" y2="${y}" stroke="${t.ink}" stroke-width="1" opacity="0.03"/>`);
      }
      const c = 26;
      for (const [x, y, dx, dy] of [[0, 56, 1, 1], [1200, 56, -1, 1], [0, h - 6, 1, -1], [1200, h - 6, -1, -1]]) {
        parts.push(`<path d="M ${x} ${y + dy * c} V ${y} H ${x + dx * c}" fill="none" stroke="${t.accent}" stroke-width="3" opacity="0.5"/>`);
      }
      parts.push(`<circle cx="1120" cy="${h - 80}" r="40" fill="none" stroke="${t.accent}" stroke-width="1" opacity="0.15" stroke-dasharray="6 8"/>`);
      return parts.join("");
    },
    aero(t) {
      const bubbles = [[1000, 130, 60], [1080, 220, 26], [920, 300, 40], [1110, 360, 14], [120, 330, 30], [180, 420, 16]];
      const parts = bubbles.map(([x, y, r]) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" opacity="0.16"/>` +
        `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${t.ink}" stroke-width="1" opacity="0.12"/>`);
      parts.push(`<path d="M 0 56 H 1200 V 120 Q 900 190 600 120 Q 300 60 0 140 Z" fill="#FFFFFF" opacity="0.25"/>`);
      return parts.join("");
    },
    wire(t, h) {
      const nodes = [[900, 120], [1050, 90], [980, 230], [1120, 300], [860, 320], [1010, 380], [150, 150], [260, 300], [90, 380]];
      const links = [[0, 1], [0, 2], [2, 3], [1, 3], [2, 4], [4, 5], [2, 5], [6, 7], [7, 8], [6, 8]];
      const parts = links.map(([a, b]) =>
        `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}" stroke="${t.ink}" stroke-width="1" opacity="0.12"/>`);
      for (const [x, y] of nodes) {
        parts.push(`<circle cx="${x}" cy="${y}" r="3" fill="none" stroke="${t.accent}" stroke-width="1" opacity="0.35"/>`);
      }
      for (let y2 = 60; y2 < h; y2 += 6) {
        parts.push(`<line x1="0" y1="${y2}" x2="1200" y2="${y2}" stroke="${t.ink}" stroke-width="1" opacity="0.025"/>`);
      }
      return parts.join("");
    },
    dream(t) {
      const clouds = [[980, 150, 70], [1060, 170, 50], [900, 170, 45], [160, 360, 60], [230, 350, 40], [110, 350, 35]];
      const parts = clouds.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${t.accent}" opacity="0.1"/>`);
      const stars = [[1050, 110, 10], [920, 250, 7], [1110, 300, 5], [200, 250, 8], [150, 430, 6]];
      stars.forEach(([x, y, s]) => parts.push(`<path d="${starPath(x, y, s)}" fill="${t.accent}" opacity="0.35"/>`));
      return parts.join("");
    },
    rainbow(t, h) {
      const colors = t.stripe || [];
      const step = (h - 62) / Math.max(1, colors.length);
      return colors.map((color, index) =>
        `<rect x="0" y="${56 + index * step}" width="8" height="${step}" fill="${color}" opacity="0.7"/>`).join("");
    },
    paws(t) {
      const spots = [[1030, 160, 26], [1090, 300, 18], [940, 380, 14], [150, 300, 20]];
      return spots.map(([x, y, s]) => `<g fill="${t.accent}" opacity="0.14">${pawPath(x, y, s)}</g>`).join("");
    },
    magic(t, h) {
      const parts = [];
      const stars = [[1000, 140, 12], [1080, 240, 7], [930, 320, 9], [180, 200, 8], [120, 400, 10], [1120, 420, 6]];
      stars.forEach(([x, y, s]) => parts.push(`<path d="${starPath(x, y, s)}" fill="${t.sealBg}" opacity="0.5"/>`));
      parts.push(`<path d="M 1060 120 a 26 26 0 1 1 -20 -44 a 20 20 0 1 0 20 44 Z" fill="${t.sealBg}" opacity="0.25"/>`);
      parts.push(`<rect x="14" y="70" width="1172" height="${h - 90}" fill="none" stroke="${t.sealBg}" stroke-width="1" opacity="0.35"/>`);
      parts.push(`<rect x="20" y="76" width="1160" height="${h - 102}" fill="none" stroke="${t.sealBg}" stroke-width="1" opacity="0.2"/>`);
      return parts.join("");
    },
    web(t, h) {
      const parts = [];
      for (let y = 64; y < h; y += 8) {
        for (let x = 4; x < 1200; x += 8) {
          if ((x + y) % 16 === 0) {
            parts.push(`<rect x="${x}" y="${y}" width="2" height="2" fill="${t.ink}" opacity="0.06"/>`);
          }
        }
      }
      parts.push(`<rect x="4" y="60" width="1192" height="${h - 70}" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.8"/>`);
      parts.push(`<rect x="6" y="62" width="1188" height="${h - 74}" fill="none" stroke="${t.ink}" stroke-width="1" opacity="0.5"/>`);
      return parts.join("");
    },
    neu(t) {
      const blobs = [[980, 140, 90], [1090, 320, 50], [120, 360, 70], [200, 150, 40]];
      return blobs.map(([x, y, r]) =>
        `<circle cx="${x - 4}" cy="${y - 4}" r="${r}" fill="#FFFFFF" opacity="0.55"/>` +
        `<circle cx="${x + 5}" cy="${y + 5}" r="${r}" fill="${t.ink}" opacity="0.1"/>` +
        `<circle cx="${x}" cy="${y}" r="${r}" fill="${t.paper}"/>`).join("");
    },
  };

  function motif(t, h) {
    const fn = MOTIFS[t.motif];
    return fn ? fn(t, h) : "";
  }

  function bottomRule(t, h) {
    if (t.stripe && t.stripe.length) {
      const width = 1200 / t.stripe.length;
      return t.stripe.map((color, index) =>
        `<rect x="${index * width}" y="${h - 6}" width="${width}" height="6" fill="${color}"/>`).join("");
    }
    return `<rect x="0" y="${h - 6}" width="1200" height="6" fill="${t.ink}"/>` +
      `<rect x="0" y="${h - 6}" width="120" height="6" fill="${t.accent}"/>`;
  }

  function frame(t, num, jp, en, body, height, handle) {
    const sectionNo = t.num || num;
    const h = Math.round(56 + height + 6);
    const step = t.step || 40;
    const grid = [];
    for (let x = 0; x <= 1200; x += step) grid.push(`<line x1="${x}" y1="0" x2="${x}" y2="${h}"/>`);
    for (let y = 0; y <= h; y += step) grid.push(`<line x1="0" y1="${y}" x2="1200" y2="${y}"/>`);
    const defs = t.gradientAccent
      ? `<defs><linearGradient id="${t.uid}-grad" x1="0" y1="0" x2="1" y2="1">` +
        `<stop offset="0" stop-color="${t.gradientAccent[0]}"/>` +
        `<stop offset="1" stop-color="${t.gradientAccent[1]}"/>` +
        `</linearGradient></defs>`
      : "";
    const construction = t.construction
      ? Array.from({ length: 30 }, (_, i) =>
        `<rect x="${i * 40}" y="56" width="20" height="8" fill="${t.accent}"/>` +
        `<rect x="${i * 40 + 20}" y="56" width="20" height="8" fill="${t.ink}"/>`).join("")
      : "";
    const vertical = t.vertical
      ? Array.from(t.vertical).map((ch, i) =>
        (92 + i * 17 < h - 14)
          ? txt(t, 16, 92 + i * 17, ch, { size: 13, jp: true, opacity: 0.35 })
          : "").join("")
      : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="${h}" viewBox="0 0 1200 ${h}" role="img" aria-label="6_BLOQ ─ ${esc(en)}">
  ${defs}
  <rect width="1200" height="${h}" fill="${t.paper}"/>
  <g stroke="${t.ink}" stroke-width="1" opacity="${t.grid}">${grid.join("")}</g>
  ${motif(t, h)}
  ${construction}
  ${vertical}
  ${body}
  ${header(t, sectionNo, jp, en, handle)}
  ${bottomRule(t, h)}
</svg>
`;
  }

  // ── widgets ──────────────────────────────────────────────────
  function aboutRows(p, t) {
    const rows = [
      ["NAME", p.name, "名前"],
      ["ALIAS", p.alias, "別名"],
      ["BASE", [p.location, p.tz].filter(Boolean).join(" ── "), "拠点"],
      ["ROLE", p.role, "職種"],
      ["FOCUS", p.focus, "焦点"],
      ["FACT", p.fact, "雑学"],
    ].filter((row) => row[1]);
    if (!rows.length) return null;
    const parts = [];
    let y = 100;
    for (const [en, value, jp] of rows) {
      parts.push(txt(t, 40, y, en, { size: 11, weight: 700, ls: 2 }));
      parts.push(txt(t, 170, y, clip(value, 900, 16), { size: 16 }));
      parts.push(txt(t, 1160, y, jp, { size: 13, anchor: "end", opacity: 0.45, jp: true }));
      parts.push(`<line x1="40" y1="${y + 14}" x2="1160" y2="${y + 14}" stroke="${t.ink}" stroke-width="1" opacity="0.12"/>`);
      y += 42;
    }
    y += 14;
    for (const [jp, value] of [["現在", p.now && `NOW ─ ${p.now}`], ["依頼", p.askMe && `ASK ME ─ ${p.askMe}`]]) {
      if (!value) continue;
      parts.push(rect(t, 40, y - 10, 9, 9, { fill: t.accent, stroke: "none" }));
      parts.push(txt(t, 60, y, clip(value, 1000, 13), { size: 13 }));
      parts.push(txt(t, 1160, y, jp, { size: 13, anchor: "end", opacity: 0.45, jp: true }));
      y += 30;
    }
    return frame(t, "01", "自己紹介", "ABOUT", parts.join(""), y + 10 - 56, p.handle);
  }

  function chips(t, x0, y, maxX, items, accent) {
    const parts = [];
    const style = t.chip || "outline";
    let x = x0;
    for (const raw of items) {
      const item = clip(raw, maxX - x0 - 26, 12);
      const w = tw(item, 12) + 26;
      if (x + w > maxX) { x = x0; y += 36; }
      if (style === "underline") {
        parts.push(txt(t, x, y, item, { size: 12, weight: 700, fill: accent ? t.accent : t.ink }));
        parts.push(`<line x1="${x}" y1="${y + 6}" x2="${x + tw(item, 12)}" y2="${y + 6}" ` +
          `stroke="${accent ? t.accent : t.ink}" stroke-width="3"/>`);
      } else {
        const solid = style === "solid";
        parts.push(rect(t, x, y - 20, w, 28, {
          fill: solid ? (accent ? accentPaint(t) : t.ink) : "none",
          stroke: t.ink,
          rx: t.radius || 0,
          chamfer: t.chamfer ? 7 : 0,
        }));
        parts.push(txt(t, x + 13, y, item, {
          size: 12, weight: 700, ls: 0.5,
          fill: solid ? (accent ? t.accentText : t.paper) : (accent ? t.accent : t.ink),
        }));
      }
      x += w + 8;
    }
    return { svg: parts.join(""), y: y + 36 };
  }

  function stackChips(p, t) {
    const groups = Object.entries(p.stack || {}).filter(([, items]) => items && items.length);
    if (!groups.length) return null;
    const parts = [];
    let y = 96;
    groups.forEach(([name, items], index) => {
      const accent = index === groups.length - 1;
      parts.push(rect(t, 40, y - 10, 9, 9, { fill: t.accent, stroke: "none" }));
      parts.push(txt(t, 60, y, name, { size: 14, jp: true, opacity: 0.8 }));
      const out = chips(t, 40, y + 32, 1160, items, accent);
      parts.push(out.svg);
      y = out.y + 14;
    });
    return frame(t, "02", "技術", "STACK", parts.join(""), y - 56, p.handle);
  }

  function gauge(t, y, level) {
    const style = t.gauge || "blocks";
    const parts = [];
    const segFill = (seg) => {
      if (seg >= level) return "none";
      if (t.pride && t.stripe) return t.stripe[seg % t.stripe.length];
      return level >= 4 ? t.accent : t.ink;
    };
    if (style === "bar") {
      parts.push(rect(t, 400, y - 8, 236, 14, { stroke: t.ink }));
      if (t.pride && t.stripe) {
        for (let seg = 0; seg < level; seg++) {
          parts.push(rect(t, 400 + seg * 236 / 5, y - 8, 236 / 5, 14, {
            fill: segFill(seg), stroke: "none",
          }));
        }
      } else {
        parts.push(rect(t, 400, y - 8, 236 * level / 5, 14, {
          fill: level >= 4 ? t.accent : t.ink, stroke: "none",
        }));
      }
    } else if (style === "ascii") {
      if (t.pride && t.stripe) {
        for (let seg = 0; seg < level; seg++) {
          parts.push(txt(t, 400 + seg * tw("█", 17), y + 2, "█", {
            size: 17, weight: 700, fill: segFill(seg),
          }));
        }
      } else {
        parts.push(txt(t, 400, y + 2, "█".repeat(level), {
          size: 17, weight: 700, fill: level >= 4 ? accentInk(t) : t.ink,
        }));
      }
      parts.push(txt(t, 400 + tw("█", 17) * level, y + 2, "░".repeat(5 - level), {
        size: 17, weight: 700, fill: t.ink, opacity: 0.22,
      }));
    } else if (style === "dots") {
      for (let seg = 0; seg < 5; seg++) {
        parts.push(`<circle cx="${414 + seg * 44}" cy="${y - 5}" r="9" ` +
          `fill="${segFill(seg)}" stroke="${t.ink}" stroke-width="${t.border}"/>`);
      }
    } else {
      for (let seg = 0; seg < 5; seg++) {
        parts.push(rect(t, 400 + seg * 50, y - 13, 44, 16, {
          fill: segFill(seg),
          stroke: t.ink,
          rx: t.radius || 0,
        }));
      }
    }
    return parts.join("");
  }

  function skills(p, t) {
    const rows = p.skills || [];
    if (!rows.length) return null;
    const parts = [];
    const LEVEL_JP = ["", "入門", "初級", "初中級", "中〜上級", "上級"];
    let y = 100;
    rows.forEach((row, index) => {
      const level = Math.max(0, Math.min(5, Number(row.level) || 0));
      parts.push(txt(t, 40, y, String(index + 1).padStart(2, "0"), { size: 11, opacity: 0.45 }));
      parts.push(txt(t, 74, y, row.name, { size: 14, weight: 700 }));
      parts.push(gauge(t, y, level));
      parts.push(txt(t, 668, y, `${level}/5`, { size: 11, opacity: 0.6 }));
      parts.push(txt(t, 1160, y, LEVEL_JP[level] || "", { size: 12, anchor: "end", opacity: 0.45, jp: true }));
      y += 40;
    });
    return frame(t, "03", "技能", "SKILLS", parts.join(""), y + 16 - 56, p.handle);
  }

  function statsGrid(p, t) {
    const s = p.stats || {};
    const langs = (s.languages || []).slice(0, 5);
    if (!s.repos && !s.stars && !langs.length) return null;
    const top = langs.length ? langs[0][0] : "─";
    function cell(x, y, jp, en, value, size) {
      return txt(t, x + 22, y + 39, jp, { size: 15, jp: true, opacity: 0.75 }) +
        rect(t, x + 22, y + 30, 9, 9, { fill: t.accent, stroke: "none" }) +
        txt(t, x + 22, y + 62, en, { size: 12, weight: 700, ls: 3 }) +
        txt(t, x + 20, y + 122, value, { size: size || 64, weight: 800, ls: -2 });
    }
    const parts = [
      line(t, 672, 56, 672, 344),
      line(t, 336, 56, 336, 200),
      line(t, 0, 200, 672, 200),
      cell(0, 56, "リポジトリ", "REPOS", String(s.repos || 0)),
      cell(336, 56, "スター", "STARS", String(s.stars || 0)),
      cell(0, 200, "年", "YEARS", String(s.years || 0).padStart(2, "0")),
      cell(336, 200, "言語", "TOP LANG", top, 42),
      rect(t, 700, 80, 9, 9, { fill: t.accent, stroke: "none" }),
      txt(t, 718, 89, "言語", { size: 15, jp: true, opacity: 0.75 }),
      txt(t, 752, 89, "/ LANGUAGES", { size: 12, weight: 700, ls: 3 }),
    ];
    langs.forEach(([name, pct], index) => {
      const cy = 140 + index * 40;
      const width = Math.max(3, 300 * (Number(pct) || 0) / 100);
      parts.push(txt(t, 700, cy + 5, name, { size: 13, weight: 700, ls: 1 }));
      parts.push(txt(t, 1176, cy + 5, `${Number(pct).toFixed(1)}%`, { size: 12, anchor: "end", opacity: 0.7 }));
      parts.push(rect(t, 812, cy - 7, 300, 14, { stroke: t.ink }));
      parts.push(rect(t, 812, cy - 7, width, 14, { fill: index === 0 ? t.accent : t.ink, stroke: "none" }));
    });
    return frame(t, "04", "統計", "STATS", parts.join(""), 288, p.handle);
  }

  function contactColumns(p, t) {
    const items = (p.links || []).filter((item) => item && item.value);
    if (!items.length) return null;
    const columns = [items.slice(0, 4), items.slice(4)];
    const parts = [];
    const avatarW = p.avatar ? 120 : 0;
    columns.forEach((column, columnIndex) => {
      let y = 104;
      const x = 40 + avatarW + columnIndex * (avatarW ? 470 : 520);
      for (const item of column) {
        const ls = 1.5;
        const textW = tw(item.label, 10) + ls * Math.max(0, item.label.length - 1);
        const boxW = textW + 16;
        parts.push(rect(t, x, y - 14, boxW, 20, { stroke: t.accent }));
        parts.push(txt(t, x + 8, y - 0.5, item.label, { size: 10, weight: 700, fill: accentInk(t), ls }));
        parts.push(txt(t, x, y + 27, clip(item.value, 380, 13), { size: 13 }));
        y += 52;
      }
    });
    if (p.avatar) {
      parts.push(avatar(t, p, 100, 180, 54));
      parts.push(txt(t, 100, 262, "@" + p.handle, { size: 11, anchor: "middle", opacity: 0.6 }));
    }
    let inner;
    if (t.wax) {
      inner = `<circle cx="1088" cy="218" r="38" fill="${t.accent}"/>` +
        `<path d="${starPath(1088, 218, 20)}" fill="${t.sealBg}"/>`;
    } else {
      const shape = (t.seal || "square") === "circle"
        ? `<circle cx="1088" cy="218" r="38" fill="${t.accent}"/>`
        : rect(t, 1050, 180, 76, 76, { fill: t.accent, stroke: "none" });
      let glyph;
      if (t.face) glyph = sealFace(1088, 222, 18, t.sealFg);
      else if (t.paw) glyph = sealPaw(1088, 218, 26, t.sealFg);
      else glyph = txt(t, 1088, 236, t.glyph || "六", { size: 48, weight: 900, fill: t.sealFg, anchor: "middle", jp: true });
      inner = shape + glyph;
    }
    parts.push(t.tilt ? `<g transform="rotate(-4 1088 218)">${inner}</g>` : inner);
    const maxRows = Math.max(1, ...columns.map((column) => column.length));
    const cardHeight = Math.max(300, 104 + maxRows * 52 + 30 - 56);
    return frame(t, "05", "連絡", "CONTACT", parts.join(""), cardHeight, p.handle);
  }

  // ── variantes de maquetación ────────────────────────────────
  function about(p, t) {
    if (t.aboutStyle === "poster") return aboutPoster(p, t);
    if (t.aboutStyle === "terminal") return aboutTerminal(p, t);
    return aboutRows(p, t);
  }

  function aboutPoster(p, t) {
    const parts = [];
    let y = 104;
    parts.push(txt(t, 40, y, p.name || p.handle, { size: 36, weight: 800, ls: -1 }));
    y += 30;
    if (p.alias) { parts.push(txt(t, 40, y, clip(p.alias, 640, 14), { size: 14, opacity: 0.7 })); y += 24; }
    if (p.role) { parts.push(txt(t, 40, y, clip(p.role, 640, 13), { size: 13 })); y += 30; }
    for (const [tag, value] of [["NOW", p.now], ["ASK", p.askMe]]) {
      if (!value) continue;
      parts.push(txt(t, 40, y, tag, { size: 10, weight: 800, fill: accentInk(t), ls: 2 }));
      parts.push(txt(t, 84, y, clip(value, 600, 12), { size: 12 }));
      y += 24;
    }
    parts.push(line(t, 720, 88, 720, Math.max(y, 300), 0.15));
    let yr = 104;
    for (const [key, value] of [["BASE", [p.location, p.tz].filter(Boolean).join(" ── ")], ["FOCUS", p.focus], ["FACT", p.fact]]) {
      if (!value) continue;
      parts.push(txt(t, 760, yr, key, { size: 10, weight: 700, ls: 2, opacity: 0.6 }));
      parts.push(txt(t, 760, yr + 18, clip(value, 380, 13), { size: 13 }));
      yr += 46;
    }
    const bottom = Math.max(y, yr);
    return frame(t, "01", "自己紹介", "ABOUT", parts.join(""), bottom - 56 + 8, p.handle);
  }

  function aboutTerminal(p, t) {
    const parts = [];
    let y = 96;
    parts.push(txt(t, 40, y, "$ whoami", { size: 13, weight: 700, fill: accentInk(t) }));
    y += 28;
    for (const [key, value] of [
      ["name", p.name], ["alias", p.alias], ["base", [p.location, p.tz].filter(Boolean).join(" ── ")],
      ["role", p.role], ["focus", p.focus], ["fact", p.fact],
    ]) {
      if (!value) continue;
      parts.push(txt(t, 40, y, "> " + key.padEnd(6), { size: 12, opacity: 0.6 }));
      parts.push(txt(t, 150, y, clip(value, 900, 13), { size: 13 }));
      y += 24;
    }
    y += 10;
    for (const [cmd, value] of [["$ cat now.txt", p.now], ["$ cat ask.txt", p.askMe]]) {
      if (!value) continue;
      parts.push(txt(t, 40, y, cmd, { size: 12, weight: 700, fill: accentInk(t) }));
      parts.push(txt(t, 200, y, clip(value, 800, 12), { size: 12 }));
      y += 24;
    }
    parts.push(`<rect x="40" y="${y - 12}" width="9" height="15" fill="${t.accent}"/>`);
    y += 6;
    return frame(t, "01", "自己紹介", "ABOUT", parts.join(""), y - 56 + 8, p.handle);
  }

  function stack(p, t) {
    if (t.stackStyle === "columns") return stackColumns(p, t);
    if (t.stackStyle === "inline") return stackInline(p, t);
    return stackChips(p, t);
  }

  function stackColumns(p, t) {
    const groups = Object.entries(p.stack || {}).filter(([, items]) => items && items.length);
    if (!groups.length) return null;
    const cols = Math.min(groups.length, 5);
    const colW = 1120 / cols;
    const parts = [];
    let bottom = 96;
    const rowH = [];
    groups.forEach(([, items], index) => {
      const row = Math.floor(index / cols);
      rowH[row] = Math.max(rowH[row] || 0, 16 + items.length * 22 + 28);
    });
    const rowY = [];
    rowH.forEach((height, row) => { rowY[row] = row ? rowY[row - 1] + rowH[row - 1] : 100; });
    groups.forEach(([name, items], index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      const x = 40 + col * colW;
      const y = rowY[row];
      parts.push(rect(t, x, y - 22, 9, 9, { fill: t.accent, stroke: "none" }));
      parts.push(txt(t, x + 20, y - 12, clip(name, colW - 30, 12), { size: 12, weight: 800, ls: 1.5 }));
      items.forEach((item, i) => {
        parts.push(txt(t, x, y + 16 + i * 22, "· " + item, { size: 12 }));
      });
      bottom = Math.max(bottom, y + 16 + items.length * 22);
    });
    return frame(t, "02", "技術", "STACK", parts.join(""), bottom - 56 + 10, p.handle);
  }

  function stackInline(p, t) {
    const groups = Object.entries(p.stack || {}).filter(([, items]) => items && items.length);
    if (!groups.length) return null;
    const parts = [];
    let y = 96;
    for (const [name, items] of groups) {
      parts.push(txt(t, 40, y, name, { size: 11, weight: 800, fill: accentInk(t), ls: 2 }));
      const label = items.join(" · ");
      const room = 1160 - (40 + tw(name, 11) + 18);
      parts.push(txt(t, 40 + tw(name, 11) + 18, y, clip(label, room, 13), { size: 13 }));
      y += 36;
    }
    return frame(t, "02", "技術", "STACK", parts.join(""), y - 56 + 6, p.handle);
  }

  function stats(p, t) {
    if (t.statsStyle === "hero") return statsHero(p, t);
    if (t.statsStyle === "columns") return statsColumns(p, t);
    return statsGrid(p, t);
  }

  function statsHero(p, t) {
    const s = p.stats || {};
    const langs = (s.languages || []).slice(0, 5);
    if (!s.repos && !s.stars && !langs.length) return null;
    const parts = [];
    const top = langs[0] || ["─", 0];
    parts.push(txt(t, 40, 130, `${top[1]}%`, { size: 92, weight: 800, fill: accentInk(t), ls: -4 }));
    parts.push(txt(t, 46, 162, top[0], { size: 18, weight: 700, ls: 2 }));
    const y = 210;
    [["REPOS", s.repos], ["STARS", s.stars], ["YEARS", s.years]].forEach(([key, value], i) => {
      parts.push(txt(t, 40 + i * 190, y, key, { size: 10, weight: 700, ls: 2, opacity: 0.6 }));
      parts.push(txt(t, 40 + i * 190, y + 38, String(value || 0), { size: 36, weight: 800 }));
    });
    let bottom = 266;
    if (langs.length) {
      let x = 40;
      langs.forEach(([, pct], i) => {
        const w = 1120 * pct / 100;
        parts.push(rect(t, x, 276, w, 18, { fill: i === 0 ? t.accent : t.ink, stroke: t.ink, sw: 1 }));
        x += w;
      });
      const ly = 326;
      langs.forEach(([name, pct], i) => {
        const x = 40 + (i % 3) * 380;
        const yy = ly + Math.floor(i / 3) * 22;
        parts.push(rect(t, x, yy - 9, 8, 8, { fill: i === 0 ? t.accent : t.ink, stroke: "none" }));
        parts.push(txt(t, x + 16, yy, name, { size: 11, weight: 700 }));
        parts.push(txt(t, x + 210, yy, `${pct}%`, { size: 11, opacity: 0.6 }));
      });
      bottom = ly + Math.ceil(langs.length / 3) * 22 + 6;
    }
    return frame(t, "04", "統計", "STATS", parts.join(""), bottom - 56, p.handle);
  }

  function statsColumns(p, t) {
    const s = p.stats || {};
    const langs = (s.languages || []).slice(0, 5);
    if (!s.repos && !s.stars && !langs.length) return null;
    const parts = [];
    const metrics = [["REPOS", s.repos], ["STARS", s.stars], ["YEARS", s.years],
      ["TOP LANG", langs.length ? langs[0][0] : "─"]];
    metrics.forEach(([key, value], i) => {
      const x = 40 + i * 290;
      parts.push(txt(t, x, 104, key, { size: 10, weight: 700, ls: 2, opacity: 0.6 }));
      parts.push(txt(t, x, 146, String(value || 0), { size: 38, weight: 800 }));
      if (i) parts.push(line(t, x - 26, 84, x - 26, 160, 0.15));
    });
    let y = 210;
    if (langs.length) {
      parts.push(txt(t, 40, y, "言語 / LANGUAGES", { size: 11, weight: 800, ls: 2 }));
      y += 26;
      langs.forEach(([name, pct], i) => {
        parts.push(txt(t, 40, y, name, { size: 12, weight: 700 }));
        parts.push(rect(t, 220, y - 11, 800, 14, { stroke: t.ink }));
        parts.push(rect(t, 220, y - 11, 800 * pct / 100, 14, {
          fill: i === 0 ? t.accent : t.ink, stroke: "none",
        }));
        parts.push(txt(t, 1040, y, `${pct}%`, { size: 11, opacity: 0.6 }));
        y += 34;
      });
    }
    return frame(t, "04", "統計", "STATS", parts.join(""), y - 56 + 4, p.handle);
  }

  function contact(p, t) {
    if (t.contactStyle === "list") return contactList(p, t);
    if (t.contactStyle === "chips") return contactChips(p, t);
    return contactColumns(p, t);
  }

  function contactList(p, t) {
    const items = (p.links || []).filter((item) => item && item.value);
    if (!items.length) return null;
    const parts = [];
    let y = 100;
    for (const item of items) {
      const ls = 1.5;
      const textW = tw(item.label, 10) + ls * Math.max(0, item.label.length - 1);
      parts.push(rect(t, 40, y - 14, textW + 16, 20, { stroke: t.accent }));
      parts.push(txt(t, 48, y - 0.5, item.label, { size: 10, weight: 700, fill: accentInk(t), ls }));
      parts.push(txt(t, 160, y, clip(item.value, 800, 14), { size: 14 }));
      parts.push(line(t, 40, y + 16, 1160, y + 16, 0.1));
      y += 38;
    }
    parts.push(avatar(t, p, 1088, 150, 54));
    return frame(t, "05", "連絡", "CONTACT", parts.join(""), y - 56 + 4, p.handle);
  }

  function contactChips(p, t) {
    const items = (p.links || []).filter((item) => item && item.value);
    if (!items.length) return null;
    const parts = [];
    const maxX = p.avatar ? 980 : 1160;
    let x = 40, y = 100;
    for (const item of items) {
      const label = `${item.label}  ${item.value}`;
      const w = tw(label, 12) + 26;
      if (x + w > maxX) { x = 40; y += 36; }
      parts.push(rect(t, x, y - 20, w, 28, { stroke: t.ink, rx: t.radius || 0 }));
      parts.push(txt(t, x + 13, y - 2, label, { size: 12, weight: 700 }));
      x += w + 8;
    }
    parts.push(avatar(t, p, 1088, 150, 54));
    return frame(t, "05", "連絡", "CONTACT", parts.join(""), y + 20 - 56, p.handle);
  }

  function projects(p, t) {
    const items = p.projects || [];
    if (!items.length) return null;
    const parts = [];
    let y = 100;
    items.forEach((item, index) => {
      parts.push(txt(t, 40, y, String(index + 1).padStart(2, "0"), { size: 11, opacity: 0.45 }));
      parts.push(txt(t, 74, y, clip(item.name || "─", 700, 15), { size: 15, weight: 800 }));
      if (item.tech) {
        parts.push(txt(t, 1160, y, clip(item.tech, 240, 10), {
          size: 10, weight: 700, fill: accentInk(t), anchor: "end", ls: 1,
        }));
      }
      if (item.desc) parts.push(txt(t, 74, y + 20, clip(item.desc, 1000, 12), { size: 12, opacity: 0.75 }));
      parts.push(`<line x1="40" y1="${y + 32}" x2="1160" y2="${y + 32}" stroke="${t.ink}" stroke-width="1" opacity="0.1"/>`);
      y += 58;
    });
    return frame(t, "05", "作品", "PROJECTS", parts.join(""), y - 56 + 6, p.handle);
  }

  function experience(p, t) {
    const items = p.experience || [];
    if (!items.length) return null;
    const parts = [];
    let y = 100;
    parts.push(`<line x1="48" y1="${y - 10}" x2="48" y2="${y + (items.length - 1) * 62}" stroke="${t.ink}" stroke-width="1" opacity="0.2"/>`);
    items.forEach((item) => {
      parts.push(`<circle cx="48" cy="${y - 4}" r="5" fill="${t.accent}"/>`);
      parts.push(txt(t, 74, y, clip(item.role || "─", 700, 15), { size: 15, weight: 800 }));
      if (item.period) {
        parts.push(txt(t, 1160, y, clip(item.period, 220, 10), {
          size: 10, weight: 700, anchor: "end", opacity: 0.6, ls: 1,
        }));
      }
      if (item.place) parts.push(txt(t, 74, y + 20, clip(item.place, 700, 12), { size: 12, weight: 700, fill: accentInk(t) }));
      if (item.desc) parts.push(txt(t, 74, y + 38, clip(item.desc, 1000, 12), { size: 12, opacity: 0.7 }));
      y += 62;
    });
    return frame(t, "06", "経歴", "EXPERIENCE", parts.join(""), y - 56 + 4, p.handle);
  }

  function certs(p, t) {
    const items = p.certs || [];
    if (!items.length) return null;
    const parts = [];
    items.forEach((item, index) => {
      const x = 40 + (index % 2) * 560;
      const y = 100 + Math.floor(index / 2) * 56;
      parts.push(rect(t, x, y - 16, 9, 9, { fill: t.accent, stroke: "none" }));
      parts.push(txt(t, x + 20, y, clip(item.name || "─", 430, 13), { size: 13, weight: 700 }));
      const meta = [item.issuer, item.year].filter(Boolean).join(" ── ");
      if (meta) parts.push(txt(t, x + 20, y + 18, clip(meta, 430, 11), { size: 11, opacity: 0.6 }));
    });
    const rows = Math.ceil(items.length / 2);
    return frame(t, "07", "認定", "CERTS", parts.join(""), 100 + rows * 56 - 56 + 4, p.handle);
  }

  function avatar(t, p, cx, cy, r) {
    if (!p.avatar) return "";
    const id = `${t.uid}-avatar`;
    return `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs>` +
      `<image href="${esc(p.avatar)}" x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" ` +
      `preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${t.ink}" stroke-width="${t.border}"/>`;
  }

  const RENDERERS = { about, stack, skills, stats, projects, experience, certs, contact };

  let renderSeq = 0;

  function accentPaint(t) {
    return t.gradientAccent ? `url(#${t.uid}-grad)` : t.accent;
  }

  function accentInk(t) {
    return t.accentInk || t.accent;
  }

  function renderWidget(id, profile, theme) {
    const base = typeof theme === "string" ? THEMES[theme] : theme;
    const widget = WIDGETS.find((item) => item.id === id);
    const t = {
      ...(base || THEMES["brutalist-jp"]),
      uid: "rf" + (++renderSeq),
      num: widget ? widget.no : "01",
    };
    const renderer = RENDERERS[id];
    return renderer ? renderer(profile, t) : null;
  }

  // ── markdown ────────────────────────────────────────────────
  function buildReadme(profile, themeId, enabled) {
    const files = [];
    const blocks = [];
    for (const widget of WIDGETS) {
      if (!enabled[widget.id]) continue;
      const svg = renderWidget(widget.id, profile, themeId);
      if (!svg) continue;
      const file = `${widget.id}.svg`;
      files.push({ name: `assets/${file}`, text: svg });
      blocks.push(
        `## ▌${widget.no} ── ${widget.jp} / ${widget.en.toUpperCase()}\n\n` +
        `<div align="center">\n  <img src="./assets/${file}" alt="${widget.alt} de ${esc(profile.handle)}" width="100%"/>\n</div>`
      );
    }
    if (enabled.contact && (profile.links || []).length) {
      const rows = profile.links.map((item) =>
        `| \`${String(item.label).replace(/\|/g, "\\|")}\` | ${String(item.value).replace(/\|/g, "\\|")} |`).join("\n");
      blocks.push(`| チャンネル | リンク |\n|:--|:--|\n${rows}`);
    }
    const md = `<!-- 6_BLOQ // PROFILE README ── generado con README FORGE -->\n\n` +
      blocks.join("\n\n---\n\n") + "\n";
    files.unshift({ name: "README.md", text: md });
    return { md, files };
  }

  global.RF = { THEMES, WIDGETS, renderWidget, buildReadme, esc, tw };
})(typeof window !== "undefined" ? window : globalThis);
