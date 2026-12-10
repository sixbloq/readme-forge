/* README FORGE ── lógica de la interfaz */
(function () {
  "use strict";

  const { THEMES, WIDGETS, renderWidget, buildReadme } = window.RF;

  // ── datos de arranque ────────────────────────────────────────
  const DEFAULT_PROFILE = {
    handle: "sixbloq",
    name: "Ignacio Adonis Saavedra Guerra",
    alias: "sixbloq ── 6_bloq",
    location: "Santiago, Chile",
    tz: "UTC-3",
    role: "Desarrollo de software · Ciberseguridad (Pentesting)",
    focus: "Backend · FiveM · VR · Seguridad ofensiva",
    fact: "Duermo mucho",
    now: "estudiando Ciberseguridad (Pentesting) y hacking ético.",
    askMe: "RolePlay · Backend · Diseño · Animación · Edición.",
    stack: {
      "LENGUAJES": ["JavaScript", "Python", "Node.js", "C++", "Lua", "Bash", "Git"],
      "DATOS": ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
      "PENTESTING": ["Kali Linux", "BlackArch", "Arch Linux", "Burp Suite", "Wireshark", "Linux"],
      "VR": ["Unity", "Unreal Engine", "Meta Quest", "OpenXR", "VRChat", "Udon", "Blender"],
      "FiveM": ["FiveM Scripting", "ESX", "QBCore", "QBox"],
    },
    skills: [
      { name: "Lua", level: 4 },
      { name: "Python", level: 4 },
      { name: "Bash", level: 4 },
      { name: "VR ─ Unity / Unreal", level: 3 },
      { name: "Bases de datos", level: 3 },
      { name: "C++", level: 3 },
      { name: "JavaScript", level: 3 },
      { name: "Node.js", level: 2 },
      { name: "Pentesting ─ Kali / BlackArch", level: 2 },
    ],
    stats: {
      repos: 18,
      stars: 17,
      years: 4,
      languages: [["PYTHON", 72.1], ["RUST", 14.2], ["TYPESCRIPT", 12.4], ["SHELL", 0.6], ["OTROS", 0.6]],
    },
    links: [
      { label: "GITHUB", value: "github.com/sixbloq" },
      { label: "MAIL", value: "ignacio.saavedra@sixbloq.dev" },
      { label: "MAIL", value: "supernsprivado@gmail.com" },
      { label: "DISCORD", value: "923050489262800928" },
      { label: "YOUTUBE", value: "@6_bloq" },
      { label: "INSTAGRAM", value: "@6_bloq" },
      { label: "LINKEDIN", value: "ignacio-saavedra-guerra" },
    ],
  };

  const state = {
    profile: JSON.parse(JSON.stringify(DEFAULT_PROFILE)),
    theme: "brutalist-jp",
    enabled: { about: true, stack: true, skills: true, stats: true, contact: true },
    custom: null,
  };

  const COLOR_TOKENS = [
    ["paper", "PAPEL"],
    ["ink", "TINTA"],
    ["accent", "ACENTO"],
    ["headerBg", "FONDO CAB."],
    ["headerFg", "TEXTO CAB."],
    ["sealBg", "FONDO SELLO"],
    ["sealFg", "TEXTO SELLO"],
  ];

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  // ── serialización de las listas ───────────────────────────────
  function parseStack(text) {
    const out = {};
    for (const line of text.split("\n")) {
      const match = line.match(/^([^:]+):\s*(.+)$/);
      if (!match) continue;
      const items = match[2].split(",").map((s) => s.trim()).filter(Boolean);
      if (items.length) out[match[1].trim().toUpperCase()] = items;
    }
    return out;
  }
  function formatStack(stack) {
    return Object.entries(stack).map(([key, items]) => `${key}: ${items.join(", ")}`).join("\n");
  }
  function parseSkills(text) {
    return text.split("\n").map((line) => {
      const match = line.match(/^(.+?):\s*([0-5])$/);
      return match ? { name: match[1].trim(), level: Number(match[2]) } : null;
    }).filter(Boolean);
  }
  function formatSkills(skills) {
    return skills.map((s) => `${s.name}: ${s.level}`).join("\n");
  }
  function parseLinks(text) {
    return text.split("\n").map((line) => {
      const index = line.indexOf(":");
      if (index < 1) return null;
      const value = line.slice(index + 1).trim();
      return value ? { label: line.slice(0, index).trim().toUpperCase(), value } : null;
    }).filter(Boolean);
  }
  function formatLinks(links) {
    return links.map((l) => `${l.label}: ${l.value}`).join("\n");
  }
  function parseLangs(text) {
    return text.split("\n").map((line) => {
      const match = line.match(/^(.+?):\s*([\d.]+)$/);
      return match ? [match[1].trim().toUpperCase(), Number(match[2])] : null;
    }).filter(Boolean);
  }
  function formatLangs(langs) {
    return langs.map(([name, pct]) => `${name}: ${pct}`).join("\n");
  }

  // ── formulario ───────────────────────────────────────────────
  function syncForm() {
    $$("[data-bind]").forEach((el) => { el.value = state.profile[el.dataset.bind] ?? ""; });
    $("#input-stack").value = formatStack(state.profile.stack);
    $("#input-skills").value = formatSkills(state.profile.skills);
    $("#input-links").value = formatLinks(state.profile.links);
    $("#input-langs").value = formatLangs(state.profile.stats.languages);
    $("#stat-repos").value = state.profile.stats.repos;
    $("#stat-stars").value = state.profile.stats.stars;
    $("#stat-years").value = state.profile.stats.years;
  }

  function bindForm() {
    $$("[data-bind]").forEach((el) => {
      el.addEventListener("input", () => { state.profile[el.dataset.bind] = el.value; schedule(); });
    });
    $("#input-stack").addEventListener("input", (e) => { state.profile.stack = parseStack(e.target.value); schedule(); });
    $("#input-skills").addEventListener("input", (e) => { state.profile.skills = parseSkills(e.target.value); schedule(); });
    $("#input-links").addEventListener("input", (e) => { state.profile.links = parseLinks(e.target.value); schedule(); });
    $("#input-langs").addEventListener("input", (e) => {
      state.profile.stats.languages = parseLangs(e.target.value);
      schedule();
    });
    for (const [id, key] of [["#stat-repos", "repos"], ["#stat-stars", "stars"], ["#stat-years", "years"]]) {
      $(id).addEventListener("input", (e) => {
        state.profile.stats[key] = Number(e.target.value) || 0;
        schedule();
      });
    }
  }

  // ── estilos y secciones ─────────────────────────────────────
  function renderThemes() {
    const box = $("#themes");
    box.innerHTML = "";
    for (const theme of Object.values(THEMES)) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "theme";
      button.setAttribute("aria-pressed", String(theme.id === state.theme));
      button.innerHTML =
        `<span class="swatch"><span style="background:${theme.paper}"></span>` +
        `<span style="background:${theme.ink}"></span>` +
        `<span style="background:${theme.accent}"></span></span>` +
        `<span class="theme-name">${theme.name}</span>` +
        `<span class="theme-sub">${theme.sub}</span>`;
      button.addEventListener("click", () => {
        state.theme = theme.id;
        syncCustomControls();
        renderThemes();
        render();
      });
      box.appendChild(button);
    }
  }

  function renderWidgetToggles() {
    const box = $("#widgets");
    box.innerHTML = "";
    for (const widget of WIDGETS) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "widget-toggle";
      button.setAttribute("aria-pressed", String(!!state.enabled[widget.id]));
      button.innerHTML = `<span class="box"></span>${widget.no} ${widget.en}`;
      button.addEventListener("click", () => {
        state.enabled[widget.id] = !state.enabled[widget.id];
        renderWidgetToggles();
        render();
      });
      box.appendChild(button);
    }
  }

  // ── personalización de colores ─────────────────────────────
  function registerCustom() {
    THEMES.custom = { ...state.custom, id: "custom", name: "カスタム", sub: "CUSTOM" };
  }

  function syncCustomControls() {
    const theme = THEMES[state.theme] || THEMES["brutalist-jp"];
    for (const [token] of COLOR_TOKENS) {
      const input = document.querySelector(`#custom-colors input[data-token="${token}"]`);
      if (!input) continue;
      input.value = theme[token] || "#000000";
      const code = input.closest(".color-row").querySelector("code");
      if (code) code.textContent = (theme[token] || "#000000").toUpperCase();
    }
    $("#custom-header").value = theme.header || "bar";
    $("#custom-chip").value = theme.chip || "outline";
    $("#custom-gauge").value = theme.gauge || "blocks";
    $("#custom-seal").value = theme.seal || "square";
    $("#custom-about").value = theme.aboutStyle || "rows";
    $("#custom-stack-layout").value = theme.stackStyle || "chips";
    $("#custom-stats").value = theme.statsStyle || "grid";
    $("#custom-contact").value = theme.contactStyle || "columns";
    $("#custom-radius").value = theme.radius || 0;
  }

  function applyCustom(patch) {
    const base = state.theme === "custom" ? state.custom : { ...THEMES[state.theme] };
    state.custom = { ...base, ...patch };
    registerCustom();
    state.theme = "custom";
    try {
      localStorage.setItem("rf-custom", JSON.stringify(state.custom));
    } catch (error) {
      /* sin almacenamiento (file:// o modo privado) */
    }
    renderThemes();
    render();
  }

  function renderCustomControls() {
    const box = $("#custom-colors");
    box.innerHTML = "";
    for (const [token, label] of COLOR_TOKENS) {
      const row = document.createElement("label");
      row.className = "color-row";
      row.innerHTML = `<input type="color" data-token="${token}"/><span>${label}</span><code></code>`;
      box.appendChild(row);
      const input = row.querySelector("input");
      input.addEventListener("input", () => {
        row.querySelector("code").textContent = input.value.toUpperCase();
        applyCustom({ [token]: input.value });
      });
    }
  }

  function bindCustom() {
    for (const [id, key] of [
      ["#custom-header", "header"],
      ["#custom-chip", "chip"],
      ["#custom-gauge", "gauge"],
      ["#custom-seal", "seal"],
      ["#custom-about", "aboutStyle"],
      ["#custom-stack-layout", "stackStyle"],
      ["#custom-stats", "statsStyle"],
      ["#custom-contact", "contactStyle"],
    ]) {
      $(id).addEventListener("change", (event) => applyCustom({ [key]: event.target.value }));
    }
    $("#custom-radius").addEventListener("input", (event) => {
      applyCustom({ radius: Number(event.target.value) });
    });
  }

  // ── vista previa ─────────────────────────────────────────────
  let timer = 0;
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(render, 120);
  }

  function render() {
    const cards = $("#pane-cards");
    cards.innerHTML = "";
    for (const widget of WIDGETS) {
      if (!state.enabled[widget.id]) continue;
      const svg = renderWidget(widget.id, state.profile, state.theme);
      if (!svg) continue;
      const wrap = document.createElement("div");
      wrap.className = "card-preview";
      wrap.innerHTML =
        `<div class="card-label"><span>${widget.no} / ${widget.jp} ── ${widget.en}</span>` +
        `<span>${widget.id}.svg</span></div>` + svg;
      cards.appendChild(wrap);
    }

    const { md, files } = buildReadme(state.profile, state.theme, state.enabled);
    $("#pane-md").textContent = md;
    renderFiles(files);
  }

  function renderFiles(files) {
    const pane = $("#pane-files");
    pane.innerHTML = "";
    for (const file of files) {
      const row = document.createElement("div");
      row.className = "file-row";
      const size = new TextEncoder().encode(file.text).length;
      row.innerHTML =
        `<div><div class="file-name">${file.name}</div>` +
        `<div class="file-size">${(size / 1024).toFixed(1)} KiB</div></div>`;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn";
      button.textContent = "DESCARGAR";
      button.addEventListener("click", () => download(file.name.split("/").pop(), file.text));
      row.appendChild(button);
      pane.appendChild(row);
    }
  }

  // ── pestañas ────────────────────────────────────────────────
  function bindTabs() {
    $$(".tab").forEach((button) => {
      button.addEventListener("click", () => {
        $$(".tab").forEach((other) => other.classList.toggle("active", other === button));
        for (const name of ["cards", "md", "files"]) {
          $(`#pane-${name}`).classList.toggle("hidden", name !== button.dataset.tab);
        }
      });
    });
  }

  // ── descargas ───────────────────────────────────────────────
  function download(name, text, mime) {
    const blob = new Blob([text], { type: (mime || "text/plain") + ";charset=utf-8" });
    downloadBlob(name, blob);
  }

  function downloadBlob(name, blob) {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = name;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  // ── importar de GitHub ──────────────────────────────────────
  async function githubJson(url) {
    const response = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
    if (response.status === 403) throw new Error("límite de la API alcanzado; espera una hora o usa un token");
    if (response.status === 404) throw new Error("usuario no encontrado");
    if (!response.ok) throw new Error(`GitHub respondió ${response.status}`);
    return response.json();
  }

  async function importGithub(username) {
    const note = $("#export-note");
    note.textContent = "leyendo GitHub…";
    try {
      const user = await githubJson(`https://api.github.com/users/${encodeURIComponent(username)}`);
      let repos = [];
      for (let page = 1; page <= 3; page++) {
        const batch = await githubJson(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&page=${page}&sort=pushed`);
        repos = repos.concat(batch);
        if (batch.length < 100) break;
      }
      repos = repos.filter((repo) => !repo.fork);
      const stars = repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
      const since = Number(String(user.created_at || "2022").slice(0, 4));
      const langs = {};
      for (const repo of repos) {
        if (!repo.language) continue;
        langs[repo.language] = (langs[repo.language] || 0) + (repo.size || 1);
      }
      const total = Object.values(langs).reduce((a, b) => a + b, 0) || 1;
      const languages = Object.entries(langs)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([name, size]) => [name.toUpperCase(), Math.round(size / total * 1000) / 10]);

      state.profile.handle = user.login;
      state.profile.name = user.name || state.profile.name;
      state.profile.location = user.location || state.profile.location;
      state.profile.stats = {
        repos: user.public_repos || repos.length,
        stars,
        years: Math.max(1, new Date().getFullYear() - since),
        languages,
      };
      const gitLink = state.profile.links.find((link) => link.label === "GITHUB");
      if (gitLink) gitLink.value = `github.com/${user.login}`;
      syncForm();
      render();
      note.textContent = `importado @${user.login}`;
      setTimeout(() => { note.textContent = ""; }, 4000);
    } catch (error) {
      note.textContent = `error: ${error.message}`;
    }
  }

  // ── arranque ────────────────────────────────────────────────
  function init() {
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem("rf-custom") || "null");
    } catch (error) {
      saved = null;
    }
    state.custom = { ...THEMES["brutalist-jp"], ...(saved || {}) };
    registerCustom();
    bindForm();
    bindTabs();
    renderCustomControls();
    bindCustom();
    syncCustomControls();
    renderThemes();
    renderWidgetToggles();
    syncForm();
    render();

    $("#gh-fetch").addEventListener("click", () => {
      const value = $("#gh-user").value.trim();
      if (value) importGithub(value);
    });
    $("#gh-user").addEventListener("keydown", (event) => {
      if (event.key === "Enter") $("#gh-fetch").click();
    });
    $("#btn-export").addEventListener("click", () => {
      const { files } = buildReadme(state.profile, state.theme, state.enabled);
      downloadBlob("readme-forge.zip", RFZip.makeZip(files));
      const note = $("#export-note");
      note.textContent = "ZIP generado";
      setTimeout(() => { note.textContent = ""; }, 3000);
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
