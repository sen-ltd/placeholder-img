import { drawPlaceholder, contrastingColor } from './draw.js';
import { PRESETS, BULK_SETS } from './presets.js';
import { t, TRANSLATIONS } from './i18n.js';

// ─── State ────────────────────────────────────────────────────────────────────

let lang  = 'ja';
let theme = 'dark';

const state = {
  width:      400,
  height:     300,
  bgColor:    '#cccccc',
  textColor:  '#555555',
  customText: '',
  fontSize:   0,       // 0 = auto
  fontFamily: 'sans-serif',
  pattern:    'solid',
};

// ─── DOM refs ─────────────────────────────────────────────────────────────────

const canvas        = document.getElementById('preview-canvas');
const wInput        = document.getElementById('input-w');
const hInput        = document.getElementById('input-h');
const bgPicker      = document.getElementById('bg-picker');
const bgHex         = document.getElementById('bg-hex');
const txtPicker     = document.getElementById('txt-picker');
const txtHex        = document.getElementById('txt-hex');
const customTextEl  = document.getElementById('custom-text');
const fontSizeEl    = document.getElementById('font-size');
const fontFamilyEl  = document.getElementById('font-family');
const patternEl     = document.getElementById('pattern-select');
const presetGrid    = document.getElementById('preset-grid');
const dataUrlEl     = document.getElementById('data-url');
const copyBtn       = document.getElementById('copy-btn');
const downloadBtn   = document.getElementById('download-btn');
const bulkSetEl     = document.getElementById('bulk-set');
const bulkList      = document.getElementById('bulk-list');
const themeBtn      = document.getElementById('theme-btn');
const langBtn       = document.getElementById('lang-btn');
const dragHint      = document.getElementById('drag-hint');

// ─── Render ───────────────────────────────────────────────────────────────────

function render() {
  drawPlaceholder(canvas, state);
  dataUrlEl.value = canvas.toDataURL('image/png');
}

// ─── Auto text-color when bg changes ─────────────────────────────────────────

function syncAutoTextColor() {
  if (!state.customText && state.textColor === contrastingColor(state.bgColor)) return;
  // only auto-sync if user hasn't manually changed text color
}

// ─── Sync state → inputs ──────────────────────────────────────────────────────

function populatePatternOptions() {
  patternEl.innerHTML = '';
  const patterns = ['solid','checkerboard','grid','diagonalStripes','noise','gradient'];
  patterns.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p;
    opt.textContent = t(lang, `patterns.${p}`);
    if (p === state.pattern) opt.selected = true;
    patternEl.appendChild(opt);
  });
}

function buildPresets() {
  presetGrid.innerHTML = '';
  PRESETS.forEach(({ name, w, h }) => {
    const btn = document.createElement('button');
    btn.className = 'preset-btn';
    btn.innerHTML = `<span class="preset-name">${name}</span><span class="preset-dim">${w}×${h}</span>`;
    btn.addEventListener('click', () => {
      state.width  = w;
      state.height = h;
      wInput.value = w;
      hInput.value = h;
      render();
    });
    presetGrid.appendChild(btn);
  });
}

function buildBulkSets() {
  bulkSetEl.innerHTML = '';
  BULK_SETS.forEach((set, i) => {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = set.name;
    bulkSetEl.appendChild(opt);
  });
  updateBulkList();
}

function updateBulkList() {
  const idx = parseInt(bulkSetEl.value, 10);
  const set = BULK_SETS[idx];
  bulkList.innerHTML = '';
  set.sizes.forEach(({ label, w, h }) => {
    const li   = document.createElement('li');
    li.className = 'bulk-item';

    const info = document.createElement('span');
    info.textContent = `${label} — ${w}×${h}`;

    const btn  = document.createElement('button');
    btn.textContent = '↓ PNG';
    btn.className   = 'bulk-dl-btn';
    btn.addEventListener('click', () => downloadSize(w, h, label));

    li.appendChild(info);
    li.appendChild(btn);
    bulkList.appendChild(li);
  });
}

function downloadSize(w, h, label) {
  const tmp = document.createElement('canvas');
  drawPlaceholder(tmp, { ...state, width: w, height: h });
  const a      = document.createElement('a');
  a.href       = tmp.toDataURL('image/png');
  a.download   = `placeholder-${label.replace(/\s+/g, '-').toLowerCase()}-${w}x${h}.png`;
  a.click();
}

// ─── i18n ─────────────────────────────────────────────────────────────────────

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(lang, key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(lang, el.getAttribute('data-i18n-placeholder'));
  });
  langBtn.textContent = t(lang, 'lang');
  populatePatternOptions();
}

// ─── Theme ────────────────────────────────────────────────────────────────────

function applyTheme() {
  document.documentElement.setAttribute('data-theme', theme);
  themeBtn.textContent = t(lang, `theme.${theme === 'dark' ? 'light' : 'dark'}`);
}

// ─── Drag-to-resize ───────────────────────────────────────────────────────────

let dragging = false;
let dragStart = { x: 0, y: 0, w: 0, h: 0 };

canvas.addEventListener('mousedown', e => {
  dragging   = true;
  dragStart  = { x: e.clientX, y: e.clientY, w: state.width, h: state.height };
  canvas.classList.add('dragging');
});

window.addEventListener('mousemove', e => {
  if (!dragging) return;
  const dx = e.clientX - dragStart.x;
  const dy = e.clientY - dragStart.y;
  state.width  = Math.max(16, dragStart.w + dx);
  state.height = Math.max(16, dragStart.h + dy);
  wInput.value = state.width;
  hInput.value = state.height;
  render();
});

window.addEventListener('mouseup', () => {
  if (!dragging) return;
  dragging = false;
  canvas.classList.remove('dragging');
});

// Touch support
canvas.addEventListener('touchstart', e => {
  const touch = e.touches[0];
  dragging  = true;
  dragStart = { x: touch.clientX, y: touch.clientY, w: state.width, h: state.height };
  e.preventDefault();
}, { passive: false });

window.addEventListener('touchmove', e => {
  if (!dragging) return;
  const touch = e.touches[0];
  const dx = touch.clientX - dragStart.x;
  const dy = touch.clientY - dragStart.y;
  state.width  = Math.max(16, dragStart.w + dx);
  state.height = Math.max(16, dragStart.h + dy);
  wInput.value = state.width;
  hInput.value = state.height;
  render();
  e.preventDefault();
}, { passive: false });

window.addEventListener('touchend', () => { dragging = false; });

// ─── Input events ─────────────────────────────────────────────────────────────

wInput.addEventListener('input', () => {
  const v = parseInt(wInput.value, 10);
  if (v > 0) { state.width = v; render(); }
});

hInput.addEventListener('input', () => {
  const v = parseInt(hInput.value, 10);
  if (v > 0) { state.height = v; render(); }
});

bgPicker.addEventListener('input', () => {
  state.bgColor = bgPicker.value;
  bgHex.value   = bgPicker.value;
  render();
});

bgHex.addEventListener('input', () => {
  const v = bgHex.value.trim();
  if (/^#[0-9a-f]{6}$/i.test(v)) {
    state.bgColor  = v;
    bgPicker.value = v;
    render();
  }
});

txtPicker.addEventListener('input', () => {
  state.textColor = txtPicker.value;
  txtHex.value    = txtPicker.value;
  render();
});

txtHex.addEventListener('input', () => {
  const v = txtHex.value.trim();
  if (/^#[0-9a-f]{6}$/i.test(v)) {
    state.textColor = v;
    txtPicker.value = v;
    render();
  }
});

customTextEl.addEventListener('input', () => {
  state.customText = customTextEl.value;
  render();
});

fontSizeEl.addEventListener('input', () => {
  state.fontSize = parseInt(fontSizeEl.value, 10) || 0;
  render();
});

fontFamilyEl.addEventListener('change', () => {
  state.fontFamily = fontFamilyEl.value;
  render();
});

patternEl.addEventListener('change', () => {
  state.pattern = patternEl.value;
  render();
});

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(dataUrlEl.value).then(() => {
    const orig = copyBtn.textContent;
    copyBtn.textContent = t(lang, 'copied');
    setTimeout(() => { copyBtn.textContent = t(lang, 'copyUrl'); }, 1500);
  });
});

downloadBtn.addEventListener('click', () => {
  const a      = document.createElement('a');
  a.href       = canvas.toDataURL('image/png');
  a.download   = `placeholder-${state.width}x${state.height}.png`;
  a.click();
});

bulkSetEl.addEventListener('change', updateBulkList);

themeBtn.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  applyTheme();
});

langBtn.addEventListener('click', () => {
  lang = lang === 'ja' ? 'en' : 'ja';
  applyTranslations();
  applyTheme();
});

// ─── Init ─────────────────────────────────────────────────────────────────────

function init() {
  wInput.value       = state.width;
  hInput.value       = state.height;
  bgPicker.value     = state.bgColor;
  bgHex.value        = state.bgColor;
  txtPicker.value    = state.textColor;
  txtHex.value       = state.textColor;

  buildPresets();
  buildBulkSets();
  applyTranslations();
  applyTheme();
  render();
}

init();
