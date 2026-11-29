'use strict';

/* =========================================================
   Colorex — renk paleti aracı
   ========================================================= */

/* ---------- Pure helpers ---------- */

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const lerp = (a, b, t) => a + (b - a) * t;
const wrapHue = (h) => ((h % 360) + 360) % 360;

function normalizeHex(hex) {
    if (typeof hex !== 'string') return null;
    let h = hex.trim().replace(/^#/, '');
    if (/^[0-9a-f]{3}$/i.test(h)) h = h.split('').map((c) => c + c).join('');
    if (!/^[0-9a-f]{6}$/i.test(h)) return null;
    return '#' + h.toUpperCase();
}

function hexToRgb(hex) {
    const n = normalizeHex(hex);
    if (!n) return null;
    return {
        r: parseInt(n.slice(1, 3), 16),
        g: parseInt(n.slice(3, 5), 16),
        b: parseInt(n.slice(5, 7), 16),
    };
}

function rgbToHex({ r, g, b }) {
    return '#' + [r, g, b]
        .map((x) => clamp(Math.round(x), 0, 255).toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase();
}

function rgbToHsl({ r, g, b }) {
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const d = max - min;
    const l = (max + min) / 2;
    let h = 0, s = 0;
    if (d !== 0) {
        s = d / (1 - Math.abs(2 * l - 1));
        if (max === rn) h = ((gn - bn) / d) % 6;
        else if (max === gn) h = (bn - rn) / d + 2;
        else h = (rn - gn) / d + 4;
        h *= 60;
    }
    return { h: wrapHue(h), s: s * 100, l: l * 100 };
}

function hslToRgb({ h, s, l }) {
    const sn = clamp(s, 0, 100) / 100;
    const ln = clamp(l, 0, 100) / 100;
    const c = (1 - Math.abs(2 * ln - 1)) * sn;
    const hp = wrapHue(h) / 60;
    const x = c * (1 - Math.abs((hp % 2) - 1));
    let r = 0, g = 0, b = 0;
    if (hp < 1) [r, g, b] = [c, x, 0];
    else if (hp < 2) [r, g, b] = [x, c, 0];
    else if (hp < 3) [r, g, b] = [0, c, x];
    else if (hp < 4) [r, g, b] = [0, x, c];
    else if (hp < 5) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    const m = ln - c / 2;
    return {
        r: Math.round((r + m) * 255),
        g: Math.round((g + m) * 255),
        b: Math.round((b + m) * 255),
    };
}

const hslToHex = (hsl) => rgbToHex(hslToRgb(hsl));
const hexToHsl = (hex) => rgbToHsl(hexToRgb(hex));

function formatRgb({ r, g, b }) {
    return `rgb(${r}, ${g}, ${b})`;
}

function formatHsl({ h, s, l }) {
    return `hsl(${Math.round(h) % 360}, ${Math.round(s)}%, ${Math.round(l)}%)`;
}

const NUM = '(-?\\d+(?:\\.\\d+)?)';

function parseHex(str) {
    return normalizeHex(str);
}

function parseRgb(str) {
    if (typeof str !== 'string') return null;
    const re = new RegExp(`^\\s*(?:rgba?\\s*\\(\\s*${NUM}\\s*,\\s*${NUM}\\s*,\\s*${NUM}\\s*\\)|${NUM}\\s*,\\s*${NUM}\\s*,\\s*${NUM})\\s*$`, 'i');
    const m = str.match(re);
    if (!m) return null;
    const vals = (m[1] !== undefined ? m.slice(1, 4) : m.slice(4, 7)).map(Number);
    if (vals.some((v) => !Number.isFinite(v) || v < 0 || v > 255)) return null;
    const [r, g, b] = vals.map(Math.round);
    return rgbToHex({ r, g, b });
}

function parseHsl(str) {
    if (typeof str !== 'string') return null;
    const P = `${NUM}\\s*%?`;
    const re = new RegExp(`^\\s*(?:hsla?\\s*\\(\\s*${NUM}\\s*(?:deg)?\\s*,\\s*${P}\\s*,\\s*${P}\\s*\\)|${NUM}\\s*(?:deg)?\\s*,\\s*${P}\\s*,\\s*${P})\\s*$`, 'i');
    const m = str.match(re);
    if (!m) return null;
    const [h, s, l] = (m[1] !== undefined ? m.slice(1, 4) : m.slice(4, 7)).map(Number);
    if (![h, s, l].every(Number.isFinite)) return null;
    if (s < 0 || s > 100 || l < 0 || l > 100) return null;
    return hslToHex({ h, s, l });
}

function relativeLuminance({ r, g, b }) {
    const ch = (v) => {
        const c = v / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
}

function contrastRatio(l1, l2) {
    const [a, b] = l1 > l2 ? [l1, l2] : [l2, l1];
    return (a + 0.05) / (b + 0.05);
}

function textColorFor(hex) {
    const lum = relativeLuminance(hexToRgb(hex));
    return contrastRatio(lum, 0) >= contrastRatio(lum, 1) ? '#000' : '#fff';
}

function randomPleasantHex() {
    const h = Math.random() * 360;
    const s = 45 + Math.random() * 45;
    const l = 35 + Math.random() * 30;
    return hslToHex({ h, s, l });
}

function buildShades(hex) {
    const { h, s, l } = hexToHsl(hex);
    const shades = [];
    for (let i = 5; i >= 1; i--) {
        const t = i / 6;
        shades.push({
            hex: hslToHex({ h, s: lerp(s, s * 0.85, t), l: lerp(l, 97, t) }),
            label: `+${i * 10}%`,
        });
    }
    for (let i = 1; i <= 5; i++) {
        const t = i / 6;
        shades.push({
            hex: hslToHex({ h, s: lerp(s, Math.min(100, s * 1.05), t), l: lerp(l, 8, t) }),
            label: `−${i * 10}%`,
        });
    }
    return shades;
}

const HARMONY_MODES = ['analogous', 'complementary', 'triadic', 'tetradic'];

function buildHarmony(hex, mode) {
    const { h, s, l } = hexToHsl(hex);
    const shiftL = (d) => clamp(l + d, 5, 95);
    const make = (dh, ll = l, ss = s) => hslToHex({ h: h + dh, s: ss, l: ll });
    switch (mode) {
        case 'complementary':
            return [make(180), make(150, shiftL(-6)), make(210, shiftL(6))];
        case 'triadic':
            return [make(120), make(240), make(0, lerp(l, 85, 0.7), s * 0.8)];
        case 'tetradic':
            return [make(90), make(180), make(270)];
        case 'analogous':
        default:
            return [make(-30, shiftL(-5)), make(30), make(60, shiftL(5))];
    }
}

/* ---------- i18n ---------- */

const I18N = {
    en: {
        'brand.tagline': 'Color Studio',
        'selected.title': 'Selected color',
        'picker.label': 'Pick color',
        'copy.hex': 'Copy HEX',
        'copy.rgb': 'Copy RGB',
        'copy.hsl': 'Copy HSL',
        'generate.label': 'Random Color',
        'generate.hint': 'or press Space',
        'shades.title': 'Shades',
        'shades.sub': '5 lighter · 5 darker — click to copy',
        'harmony.toggle': 'Harmonious Colors',
        'harmony.analogous': 'Analogous',
        'harmony.complementary': 'Complementary',
        'harmony.triadic': 'Triadic',
        'harmony.tetradic': 'Tetradic',
        'footer.text': 'Colorex · a color tool for designers',
        'footer.support': 'Support the project',
        'toast.copied': '{value} copied',
        'toast.failed': 'Could not copy',
        'shade.title': 'Click to copy · Shift+click to use',
        'harmony.hint': 'Click a color to copy · Shift+click or double-click to use it',
        'harmony.desc.analogous': 'Neighbouring hues on the color wheel — for calm, cohesive compositions.',
        'harmony.desc.complementary': 'Opposite and split complements — for strong contrast and emphasis.',
        'harmony.desc.triadic': 'Three evenly spaced hues — vivid yet balanced palettes.',
        'harmony.desc.tetradic': 'Four-cornered scheme — for rich, multi-color designs.',
    },
    tr: {
        'brand.tagline': 'Renk Stüdyosu',
        'selected.title': 'Seçilen renk',
        'picker.label': 'Renk seç',
        'copy.hex': 'HEX kopyala',
        'copy.rgb': 'RGB kopyala',
        'copy.hsl': 'HSL kopyala',
        'generate.label': 'Rastgele Renk',
        'generate.hint': 'veya Boşluk tuşuna bas',
        'shades.title': 'Tonlar',
        'shades.sub': '5 açık · 5 koyu — kopyalamak için tıkla',
        'harmony.toggle': 'Uyumlu Renkler',
        'harmony.analogous': 'Analog',
        'harmony.complementary': 'Tamamlayıcı',
        'harmony.triadic': 'Triadik',
        'harmony.tetradic': 'Tetradik',
        'footer.text': 'Colorex · tasarımcılar için renk aracı',
        'footer.support': 'Projeyi destekle',
        'toast.copied': '{value} kopyalandı',
        'toast.failed': 'Kopyalanamadı',
        'shade.title': 'Kopyalamak için tıkla · Shift+tık ile kullan',
        'harmony.hint': 'Kopyalamak için bir renge tıkla · kullanmak için Shift+tık veya çift tık',
        'harmony.desc.analogous': 'Renk çemberinde komşu tonlar — sakin ve bütünlüklü kompozisyonlar için.',
        'harmony.desc.complementary': 'Karşıt ve bölünmüş tamamlayıcılar — güçlü kontrast ve vurgu için.',
        'harmony.desc.triadic': 'Çemberde eşit aralıklı üç renk — canlı ama dengeli paletler.',
        'harmony.desc.tetradic': 'Dört köşeli şema — zengin, çok renkli tasarımlar için.',
    },
};
const LANGS = Object.keys(I18N);

/* ---------- Storage (safe) ---------- */

const store = {
    get(key) {
        try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
        try { localStorage.setItem(key, String(value)); } catch { /* ignore */ }
    },
};

const KEYS = {
    last: 'colorex:last',
    open: 'colorex:harmonyOpen',
    lang: 'colorex:lang',
};

/* ---------- DOM ---------- */

const $ = (id) => document.getElementById(id);
const root = document.documentElement;
const el = {
    preview: $('preview'),
    previewName: $('preview-name'),
    picker: $('color-picker'),
    hex: $('hex-input'),
    rgb: $('rgb-input'),
    hsl: $('hsl-input'),
    generate: $('generate-btn'),
    shades: $('shades-container'),
    harmonyToggle: $('harmony-toggle'),
    harmonyPanel: $('harmony-panel'),
    harmonyContainer: $('harmony-container'),
    toast: $('toast'),
};

/* ---------- State ---------- */

const state = {
    color: null,
    harmonyOpen: store.get(KEYS.open) === 'true',
    lang: LANGS.includes(store.get(KEYS.lang)) ? store.get(KEYS.lang) : 'en',
};

function t(key, vars = {}) {
    const str = (I18N[state.lang] && I18N[state.lang][key]) ?? I18N.en[key] ?? key;
    return str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}

const formatters = {
    hex: (hex) => hex,
    rgb: (hex) => formatRgb(hexToRgb(hex)),
    hsl: (hex) => formatHsl(hexToHsl(hex)),
};

/* ---------- Rendering ---------- */

function renderShades(hex) {
    if (!el.shades) return;
    const title = t('shade.title');
    el.shades.innerHTML = buildShades(hex).map((sh) =>
        `<button class="shade" data-hex="${sh.hex}" style="--swatch:${sh.hex};--swatch-text:${textColorFor(sh.hex)}" title="${title}"><span class="shade-swatch"></span><span class="shade-label">${sh.label}</span><span class="shade-hex">${sh.hex}</span></button>`
    ).join('');
}

function renderHarmony(hex) {
    if (!el.harmonyContainer) return;
    const title = t('shade.title');
    el.harmonyContainer.innerHTML = HARMONY_MODES.map((mode) => {
        const chips = buildHarmony(hex, mode).map((c) =>
            `<button class="harmony-chip" data-hex="${c}" style="--swatch:${c};--swatch-text:${textColorFor(c)}" title="${title}"><span class="harmony-hex">${c}</span></button>`
        ).join('');
        return `<div class="harmony-group"><h3 class="harmony-group-title">${t(`harmony.${mode}`)}</h3><p class="harmony-group-desc">${t(`harmony.desc.${mode}`)}</p><div class="harmony-strip">${chips}</div></div>`;
    }).join('');
}

function renderHarmonyOpen() {
    if (el.harmonyPanel) el.harmonyPanel.classList.toggle('is-open', state.harmonyOpen);
    if (el.harmonyToggle) el.harmonyToggle.setAttribute('aria-expanded', state.harmonyOpen ? 'true' : 'false');
}

function setColor(input, { source = 'api' } = {}) {
    const hex = normalizeHex(input);
    if (!hex) return;
    state.color = hex;

    const { r, g, b } = hexToRgb(hex);
    root.style.setProperty('--base', hex);
    root.style.setProperty('--on-base', textColorFor(hex));
    root.style.setProperty('--base-soft', `rgba(${r}, ${g}, ${b}, 0.14)`);

    if (el.previewName) el.previewName.textContent = hex;
    if (el.picker && source !== 'picker') el.picker.value = hex.toLowerCase();

    ['hex', 'rgb', 'hsl'].forEach((key) => {
        const field = el[key];
        if (!field || source === key) return;
        field.value = formatters[key](hex);
        field.classList.remove('is-invalid');
    });

    renderShades(hex);
    renderHarmony(hex);

    try {
        history.replaceState(null, '', `${location.pathname}${location.search}#${hex.slice(1)}`);
    } catch { /* ignore */ }
    store.set(KEYS.last, hex);
}

function applyLanguage(lang) {
    state.lang = LANGS.includes(lang) ? lang : 'en';
    store.set(KEYS.lang, state.lang);
    root.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach((node) => {
        node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((node) => {
        node.setAttribute('aria-label', t(node.dataset.i18nAria));
    });
    document.querySelectorAll('[data-i18n-title]').forEach((node) => {
        node.setAttribute('title', t(node.dataset.i18nTitle));
    });
    document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
        const active = btn.dataset.lang === state.lang;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (state.color) {
        renderShades(state.color);
        renderHarmony(state.color);
    }
}

/* ---------- Clipboard & toast ---------- */

let toastTimer = null;
function showToast(message) {
    if (!el.toast) return;
    el.toast.textContent = message;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 1600);
}

function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
    return ok;
}

async function copyText(text) {
    let ok = false;
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            ok = true;
        }
    } catch { ok = false; }
    if (!ok) ok = fallbackCopy(text);
    showToast(ok ? t('toast.copied', { value: text }) : t('toast.failed'));
}

/* ---------- Events ---------- */

const parsers = { hex: parseHex, rgb: parseRgb, hsl: parseHsl };

['hex', 'rgb', 'hsl'].forEach((key) => {
    const field = el[key];
    if (!field) return;
    field.addEventListener('input', () => {
        const hex = parsers[key](field.value);
        field.classList.toggle('is-invalid', !hex);
        if (hex) setColor(hex, { source: key });
    });
    field.addEventListener('blur', () => {
        if (state.color) field.value = formatters[key](state.color);
        field.classList.remove('is-invalid');
    });
});

if (el.picker) {
    el.picker.addEventListener('input', () => setColor(el.picker.value, { source: 'picker' }));
}

document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
        const fmt = formatters[btn.dataset.copy];
        if (fmt && state.color) copyText(fmt(state.color));
    });
});

if (el.generate) {
    el.generate.addEventListener('click', () => setColor(randomPleasantHex(), { source: 'generate' }));
}

document.addEventListener('keydown', (e) => {
    if (e.code !== 'Space' && e.key !== ' ') return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const t = e.target;
    if (t && (t.isContentEditable || t.closest?.('input, textarea, button, select'))) return;
    e.preventDefault();
    setColor(randomPleasantHex(), { source: 'generate' });
});

if (el.shades) {
    el.shades.addEventListener('click', (e) => {
        const btn = e.target.closest('.shade[data-hex]');
        if (!btn) return;
        if (e.shiftKey) setColor(btn.dataset.hex, { source: 'shade' });
        else copyText(btn.dataset.hex);
    });
    el.shades.addEventListener('dblclick', (e) => {
        const btn = e.target.closest('.shade[data-hex]');
        if (btn) setColor(btn.dataset.hex, { source: 'shade' });
    });
}

if (el.harmonyContainer) {
    el.harmonyContainer.addEventListener('click', (e) => {
        const chip = e.target.closest('.harmony-chip[data-hex]');
        if (!chip) return;
        if (e.shiftKey) setColor(chip.dataset.hex, { source: 'harmony' });
        else copyText(chip.dataset.hex);
    });
    el.harmonyContainer.addEventListener('dblclick', (e) => {
        const chip = e.target.closest('.harmony-chip[data-hex]');
        if (chip) setColor(chip.dataset.hex, { source: 'harmony' });
    });
}

if (el.harmonyToggle) {
    el.harmonyToggle.addEventListener('click', () => {
        state.harmonyOpen = !state.harmonyOpen;
        store.set(KEYS.open, state.harmonyOpen);
        renderHarmonyOpen();
    });
}

document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

window.addEventListener('hashchange', () => {
    const hex = normalizeHex(location.hash);
    if (hex && hex !== state.color) setColor(hex, { source: 'hash' });
});

/* ---------- Init ---------- */

renderHarmonyOpen();
applyLanguage(state.lang);
setColor(
    normalizeHex(location.hash) || normalizeHex(store.get(KEYS.last)) || randomPleasantHex(),
    { source: 'init' }
);
