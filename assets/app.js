/* README FORGE ── lógica de la interfaz */
(function () {
  "use strict";

  const { THEMES, WIDGETS, renderWidget, buildReadme } = window.RF;
  const I18N = window.RFI18N || { es: {} };

  // ── datos de arranque ────────────────────────────────────────
  const DEFAULT_PROFILE = {
    handle: "sixbloq",
    avatar: "",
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
    projects: [
      { name: "readme-forge", desc: "Generador de READMEs con widgets SVG y temas.", tech: "JS · SVG" },
      { name: "vaultforge", desc: "Gestor de contraseñas cifrado con Argon2id y AES-256-GCM.", tech: "Rust" },
      { name: "ssh-honeypot", desc: "Honeypot SSH con shell falsa y logs JSONL.", tech: "Python" },
    ],
    experience: [
      { role: "Desarrollador de software", place: "Freelance", period: "2022 ── ahora", desc: "Backend, FiveM y herramientas de seguridad." },
    ],
    certs: [
      { name: "Pre-Security", issuer: "TryHackMe", year: "2025" },
      { name: "Introduction to Cybersecurity", issuer: "Cisco", year: "2025" },
    ],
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
    enabled: { about: true, stack: true, skills: true, stats: true, projects: true, experience: true, certs: true, contact: true },
    custom: null,
    lang: "es",
  };

  const COLOR_TOKENS = [
    ["paper", "colorPaper"],
    ["ink", "colorInk"],
    ["accent", "colorAccent"],
    ["headerBg", "colorHeaderBg"],
    ["headerFg", "colorHeaderFg"],
    ["sealBg", "colorSealBg"],
    ["sealFg", "colorSealFg"],
  ];

  // ── idioma ──────────────────────────────────────────────────
  function t(key, vars) {
    const dict = I18N[state.lang] || {};
    let value = dict[key] || (I18N.es && I18N.es[key]) || key;
    if (vars) {
      for (const [name, replacement] of Object.entries(vars)) {
        value = value.replace(`{${name}}`, replacement);
      }
    }
    return value;
  }

  function loadLang() {
    try {
      const saved = localStorage.getItem("rf-lang");
      if (saved && ["es", "en", "fr"].includes(saved)) return saved;
    } catch (error) { /* sin almacenamiento */ }
    const nav = (navigator.language || "es").slice(0, 2);
    return ["es", "en", "fr"].includes(nav) ? nav : "es";
  }

  function applyLanguage(lang) {
    state.lang = ["es", "en", "fr"].includes(lang) ? lang : "es";
    document.documentElement.lang = state.lang;
    document.title = t("docTitle");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPh);
    });
    document.querySelectorAll(".lang").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === state.lang));
    });
    try {
      localStorage.setItem("rf-lang", state.lang);
    } catch (error) { /* sin almacenamiento */ }
    renderCustomControls();
    syncCustomControls();
    syncAvatar();
    render();
  }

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

  function parseProjects(text) {
    return text.split("\n").map((line) => {
      const [name, desc, tech] = line.split("|").map((s) => s.trim());
      return name ? { name, desc: desc || "", tech: tech || "" } : null;
    }).filter(Boolean);
  }
  function formatProjects(items) {
    return items.map((i) => [i.name, i.desc, i.tech].join(" | ")).join("\n");
  }

  function parseExperience(text) {
    return text.split("\n").map((line) => {
      const [role, place, period, desc] = line.split("|").map((s) => s.trim());
      return role ? { role, place: place || "", period: period || "", desc: desc || "" } : null;
    }).filter(Boolean);
  }
  function formatExperience(items) {
    return items.map((i) => [i.role, i.place, i.period, i.desc].join(" | ")).join("\n");
  }

  function parseCerts(text) {
    return text.split("\n").map((line) => {
      const [name, issuer, year] = line.split("|").map((s) => s.trim());
      return name ? { name, issuer: issuer || "", year: year || "" } : null;
    }).filter(Boolean);
  }
  function formatCerts(items) {
    return items.map((i) => [i.name, i.issuer, i.year].join(" | ")).join("\n");
  }

  // ── formulario ───────────────────────────────────────────────
  function syncForm() {
    $$("[data-bind]").forEach((el) => { el.value = state.profile[el.dataset.bind] ?? ""; });
    $("#input-stack").value = formatStack(state.profile.stack);
    $("#input-skills").value = formatSkills(state.profile.skills);
    $("#input-links").value = formatLinks(state.profile.links);
    $("#input-langs").value = formatLangs(state.profile.stats.languages);
    $("#input-projects").value = formatProjects(state.profile.projects || []);
    $("#input-experience").value = formatExperience(state.profile.experience || []);
    $("#input-certs").value = formatCerts(state.profile.certs || []);
    $("#stat-repos").value = state.profile.stats.repos;
    $("#stat-stars").value = state.profile.stats.stars;
    $("#stat-years").value = state.profile.stats.years;
    syncAvatar();
  }

  function syncAvatar() {
    const box = $("#avatar-preview");
    if (!box) return;
    box.innerHTML = "";
    if (!state.profile.avatar) { box.textContent = t("avatarNone"); return; }
    const img = document.createElement("img");
    img.src = state.profile.avatar;
    img.alt = "Foto de perfil";
    box.appendChild(img);
  }

  function cropToSquare(img, size) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;
    const side = Math.min(w, h);
    ctx.drawImage(img, (w - side) / 2, (h - side) / 2, side, side, 0, 0, size, size);
    return canvas.toDataURL("image/png");
  }

  function imageToDataUrl(src, size) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(cropToSquare(img, size));
      img.onerror = reject;
      img.src = src;
    });
  }

  function resizeImage(file, size) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => imageToDataUrl(reader.result, size).then(resolve, reject);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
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
    $("#input-projects").addEventListener("input", (e) => {
      state.profile.projects = parseProjects(e.target.value);
      schedule();
    });
    $("#input-experience").addEventListener("input", (e) => {
      state.profile.experience = parseExperience(e.target.value);
      schedule();
    });
    $("#input-certs").addEventListener("input", (e) => {
      state.profile.certs = parseCerts(e.target.value);
      schedule();
    });
    $("#avatar-input").addEventListener("change", async (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      try {
        state.profile.avatar = await resizeImage(file, 160);
        syncAvatar();
        schedule();
      } catch (error) {
        console.error("avatar:", error);
      }
    });
    $("#avatar-clear").addEventListener("click", () => {
      state.profile.avatar = "";
      syncAvatar();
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
      button.textContent = t("download");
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
    if (response.status === 403) throw new Error(t("githubLimit"));
    if (response.status === 404) throw new Error(t("githubNotFound"));
    if (!response.ok) throw new Error(t("githubError", { status: response.status }));
    return response.json();
  }

  async function importGithub(username) {
    const note = $("#export-note");
    note.textContent = t("githubReading");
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
      if (user.avatar_url) {
        try {
          state.profile.avatar = await imageToDataUrl(user.avatar_url, 160);
        } catch (error) {
          /* el avatar se puede subir a mano */
        }
      }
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
      note.textContent = t("githubImported", { user: user.login });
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

    document.querySelectorAll(".lang").forEach((button) => {
      button.addEventListener("click", () => applyLanguage(button.dataset.lang));
    });
    applyLanguage(loadLang());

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
      note.textContent = t("zipDone");
      setTimeout(() => { note.textContent = ""; }, 3000);
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
