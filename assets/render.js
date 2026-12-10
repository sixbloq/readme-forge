/* README FORGE ── motor de render
   Un único dibujante de SVG parametrizado por tokens de tema. */
(function (global) {
  "use strict";

  const MONO = "'JetBrains Mono','SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace";
  const JP = "'Noto Sans CJK JP','Noto Sans JP','Hiragino Kaku Gothic ProN','Yu Gothic',sans-serif";

  const THEMES = {
    "brutalist-jp": {
      id: "brutalist-jp",
      name: "日本ブルータリズム",
      sub: "JAPANESE BRUTALISM",
      paper: "#E9E4D8", ink: "#141414", accent: "#D8312A",
      headerBg: "#141414", headerFg: "#E9E4D8",
      sealBg: "#D8312A", sealFg: "#E9E4D8",
      accentText: "#E9E4D8", grid: 0.05, border: 2, mono: MONO, jp: JP,
    },
    terminal: {
      id: "terminal",
      name: "ターミナル",
      sub: "TERMINAL",
      paper: "#08120A", ink: "#7DFF9A", accent: "#00FF66",
      headerBg: "#00FF66", headerFg: "#08120A",
      sealBg: "#08120A", sealFg: "#00FF66",
      accentText: "#08120A", grid: 0.07, border: 2, mono: MONO, jp: JP,
    },
    swiss: {
      id: "swiss",
      name: "スイス",
      sub: "SWISS",
      paper: "#FFFFFF", ink: "#111111", accent: "#D7263D",
      headerBg: "#111111", headerFg: "#FFFFFF",
      sealBg: "#D7263D", sealFg: "#FFFFFF",
      accentText: "#FFFFFF", grid: 0.04, border: 1, mono: MONO, jp: JP,
    },
    blueprint: {
      id: "blueprint",
      name: "設計図",
      sub: "BLUEPRINT",
      paper: "#0E1B2E", ink: "#D8E6FF", accent: "#4DA3FF",
      headerBg: "#4DA3FF", headerFg: "#0E1B2E",
      sealBg: "#0E1B2E", sealFg: "#4DA3FF",
      accentText: "#0E1B2E", grid: 0.1, border: 2, mono: MONO, jp: JP,
    },
    vaporwave: {
      id: "vaporwave",
      name: "蒸気波",
      sub: "VAPORWAVE",
      paper: "#1A0B2E", ink: "#FF9BD2", accent: "#00F0FF",
      headerBg: "#FF71CE", headerFg: "#1A0B2E",
      sealBg: "#00F0FF", sealFg: "#1A0B2E",
      accentText: "#1A0B2E", grid: 0.12, border: 2, mono: MONO, jp: JP,
    },
    risograph: {
      id: "risograph",
      name: "孔版印刷",
      sub: "RISO",
      paper: "#F3E9D2", ink: "#17221B", accent: "#FF4B3E",
      headerBg: "#17221B", headerFg: "#F3E9D2",
      sealBg: "#FF4B3E", sealFg: "#F3E9D2",
      accentText: "#F3E9D2", grid: 0.06, border: 2, mono: MONO, jp: JP,
    },
    dos: {
      id: "dos",
      name: "DOS",
      sub: "RETRO",
      paper: "#0000AA", ink: "#FFFFFF", accent: "#FFFF55",
      headerBg: "#FFFFFF", headerFg: "#0000AA",
      sealBg: "#FFFF55", sealFg: "#0000AA",
      accentText: "#0000AA", grid: 0.1, border: 2, mono: MONO, jp: JP,
    },
    kawaii: {
      id: "kawaii",
      name: "かわいい",
      sub: "KAWAII",
      paper: "#FFF1F5", ink: "#3A2E39", accent: "#FF7BAC",
      headerBg: "#FFB6D5", headerFg: "#3A2E39",
      sealBg: "#FF7BAC", sealFg: "#FFF1F5",
      accentText: "#FFF1F5", grid: 0.06, border: 2, mono: MONO, jp: JP,
    },
  };

  const WIDGETS = [
    { id: "about", no: "01", jp: "自己紹介", en: "ABOUT", alt: "Sobre mí" },
    { id: "stack", no: "02", jp: "技術", en: "STACK", alt: "Tecnologías" },
    { id: "skills", no: "03", jp: "技能", en: "SKILLS", alt: "Habilidades" },
    { id: "stats", no: "04", jp: "統計", en: "STATS", alt: "Estadísticas" },
    { id: "contact", no: "05", jp: "連絡", en: "CONTACT", alt: "Contacto" },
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
    return `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" ` +
      `fill="${o.fill || "none"}" stroke="${o.stroke || "none"}" stroke-width="${o.sw || t.border}"/>`;
  }

  function line(t, x1, y1, x2, y2, opacity) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${t.ink}" ` +
      `stroke-width="${t.border}" opacity="${opacity == null ? 1 : opacity}"/>`;
  }

  function frame(t, num, jp, en, body, height, handle) {
    const h = Math.round(56 + height + 6);
    const grid = [];
    for (let x = 0; x <= 1200; x += 40) grid.push(`<line x1="${x}" y1="0" x2="${x}" y2="${h}"/>`);
    for (let y = 0; y <= h; y += 40) grid.push(`<line x1="0" y1="${y}" x2="1200" y2="${y}"/>`);
    const titleX = 78;
    const enX = titleX + tw(jp, 19) + 12;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="${h}" viewBox="0 0 1200 ${h}" role="img" aria-label="6_BLOQ ─ ${esc(en)}">
  <rect width="1200" height="${h}" fill="${t.paper}"/>
  <g stroke="${t.ink}" stroke-width="1" opacity="${t.grid}">${grid.join("")}</g>
  ${body}
  <rect x="0" y="0" width="1200" height="56" fill="${t.headerBg}"/>
  <rect x="0" y="0" width="56" height="56" fill="${t.sealBg}"/>
  ${txt(t, 28, 37, num, { size: 22, weight: 900, fill: t.sealFg, anchor: "middle" })}
  ${txt(t, titleX, 36, jp, { size: 19, weight: 700, fill: t.headerFg, jp: true })}
  ${txt(t, enX, 36, "/ " + en, { size: 14, weight: 700, fill: t.headerFg, ls: 3, opacity: 0.85 })}
  ${txt(t, 1176, 35, "@" + handle + " ── PROFILE", { size: 12, fill: t.headerFg, anchor: "end", ls: 2, opacity: 0.7 })}
  <rect x="0" y="${h - 6}" width="1200" height="6" fill="${t.ink}"/>
  <rect x="0" y="${h - 6}" width="120" height="6" fill="${t.accent}"/>
</svg>
`;
  }

  // ── widgets ──────────────────────────────────────────────────
  function about(p, t) {
    const rows = [
      ["NAME", p.name, "名前"],
      ["ALIAS", p.alias, "別名"],
      ["BASE", `${p.location} ── ${p.tz}`, "拠点"],
      ["ROLE", p.role, "職種"],
      ["FOCUS", p.focus, "焦点"],
      ["FACT", p.fact, "雑学"],
    ].filter((row) => row[1]);
    if (!rows.length) return null;
    const parts = [];
    let y = 100;
    for (const [en, value, jp] of rows) {
      parts.push(txt(t, 40, y, en, { size: 11, weight: 700, ls: 2 }));
      parts.push(txt(t, 170, y, value, { size: 16 }));
      parts.push(txt(t, 1160, y, jp, { size: 13, anchor: "end", opacity: 0.45, jp: true }));
      parts.push(`<line x1="40" y1="${y + 14}" x2="1160" y2="${y + 14}" stroke="${t.ink}" stroke-width="1" opacity="0.12"/>`);
      y += 42;
    }
    y += 14;
    for (const [jp, value] of [["現在", p.now && `NOW ─ ${p.now}`], ["依頼", p.askMe && `ASK ME ─ ${p.askMe}`]]) {
      if (!value) continue;
      parts.push(rect(t, 40, y - 10, 9, 9, { fill: t.accent, stroke: "none" }));
      parts.push(txt(t, 60, y, value, { size: 13 }));
      parts.push(txt(t, 1160, y, jp, { size: 13, anchor: "end", opacity: 0.45, jp: true }));
      y += 30;
    }
    return frame(t, "01", "自己紹介", "ABOUT", parts.join(""), y + 10 - 56, p.handle);
  }

  function chips(t, x0, y, maxX, items, accent) {
    const parts = [];
    let x = x0;
    for (const item of items) {
      const w = tw(item, 12) + 26;
      if (x + w > maxX) { x = x0; y += 36; }
      parts.push(rect(t, x, y - 20, w, 28, { fill: accent ? t.accent : "none", stroke: t.ink }));
      parts.push(txt(t, x + 13, y, item, {
        size: 12, weight: 700, ls: 0.5,
        fill: accent ? t.accentText : t.ink,
      }));
      x += w + 8;
    }
    return { svg: parts.join(""), y: y + 36 };
  }

  function stack(p, t) {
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

  function skills(p, t) {
    const rows = p.skills || [];
    if (!rows.length) return null;
    const parts = [];
    let y = 100;
    rows.forEach((row, index) => {
      const level = Math.max(0, Math.min(5, Number(row.level) || 0));
      parts.push(txt(t, 40, y, String(index + 1).padStart(2, "0"), { size: 11, opacity: 0.45 }));
      parts.push(txt(t, 74, y, row.name, { size: 14, weight: 700 }));
      for (let seg = 0; seg < 5; seg++) {
        parts.push(rect(t, 400 + seg * 50, y - 13, 44, 16, {
          fill: seg < level ? (level >= 4 ? t.accent : t.ink) : "none",
          stroke: t.ink,
        }));
      }
      parts.push(txt(t, 668, y, `${level}/5`, { size: 11, opacity: 0.6 }));
      y += 40;
    });
    return frame(t, "03", "技能", "SKILLS", parts.join(""), y + 16 - 56, p.handle);
  }

  function stats(p, t) {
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

  function contact(p, t) {
    const items = (p.links || []).filter((item) => item && item.value);
    if (!items.length) return null;
    const columns = [items.slice(0, 4), items.slice(4)];
    const parts = [];
    columns.forEach((column, columnIndex) => {
      let y = 104;
      const x = 40 + columnIndex * 520;
      for (const item of column) {
        const boxW = tw(item.label, 10) + 18;
        parts.push(rect(t, x, y - 14, boxW, 20, { stroke: t.accent }));
        parts.push(txt(t, x + 9, y + 1, item.label, { size: 10, weight: 700, fill: t.accent, ls: 1.5 }));
        parts.push(txt(t, x, y + 27, item.value, { size: 13 }));
        y += 52;
      }
    });
    parts.push(rect(t, 1050, 180, 76, 76, { fill: t.accent, stroke: "none" }));
    parts.push(txt(t, 1088, 236, "六", { size: 48, weight: 900, fill: t.accentText, anchor: "middle", jp: true }));
    return frame(t, "05", "連絡", "CONTACT", parts.join(""), 300, p.handle);
  }

  const RENDERERS = { about, stack, skills, stats, contact };

  function renderWidget(id, profile, theme) {
    const t = typeof theme === "string" ? THEMES[theme] : theme;
    const renderer = RENDERERS[id];
    return renderer ? renderer(profile, t || THEMES["brutalist-jp"]) : null;
  }

  // ── markdown ────────────────────────────────────────────────
  function buildReadme(profile, themeId, enabled) {
    const files = [];
    const blocks = [];
    let num = 0;
    for (const widget of WIDGETS) {
      if (!enabled[widget.id]) continue;
      const svg = renderWidget(widget.id, profile, themeId);
      if (!svg) continue;
      num += 1;
      const file = `${widget.id}.svg`;
      files.push({ name: `assets/${file}`, text: svg });
      blocks.push(
        `## ▌${String(num).padStart(2, "0")} ── ${widget.jp} / ${widget.en.toUpperCase()}\n\n` +
        `<div align="center">\n  <img src="./assets/${file}" alt="${widget.alt} de ${esc(profile.handle)}" width="100%"/>\n</div>`
      );
    }
    if (enabled.contact && (profile.links || []).length) {
      const rows = profile.links.map((item) =>
        `| \`${item.label}\` | ${item.value} |`).join("\n");
      blocks.push(`| チャンネル | リンク |\n|:--|:--|\n${rows}`);
    }
    const md = `<!-- 6_BLOQ // PROFILE README ── generado con README FORGE -->\n\n` +
      blocks.join("\n\n---\n\n") + "\n";
    files.unshift({ name: "README.md", text: md });
    return { md, files };
  }

  global.RF = { THEMES, WIDGETS, renderWidget, buildReadme, esc, tw };
})(typeof window !== "undefined" ? window : globalThis);
