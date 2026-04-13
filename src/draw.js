/**
 * draw.js — Canvas drawing functions for placeholder-img
 * Pure helpers are exported for testing; canvas functions require a DOM.
 */

// ─── Pure helpers ─────────────────────────────────────────────────────────────

/**
 * Parse a 3- or 6-digit hex color string (with or without #) into {r,g,b}.
 * @param {string} hex
 * @returns {{ r: number, g: number, b: number }}
 */
export function parseHex(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) {
    h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  }
  const n = parseInt(h, 16);
  return {
    r: (n >> 16) & 0xff,
    g: (n >> 8)  & 0xff,
    b:  n        & 0xff,
  };
}

/**
 * Calculate perceived brightness (0–255) for a hex color.
 * Uses the ITU-R BT.601 luma formula.
 * @param {string} hex
 * @returns {number}
 */
export function getBrightness(hex) {
  const { r, g, b } = parseHex(hex);
  return (r * 299 + g * 587 + b * 114) / 1000;
}

/**
 * Return "#ffffff" or "#000000" depending on which offers better contrast
 * against the given background hex color.
 * @param {string} bgHex
 * @returns {string}
 */
export function contrastingColor(bgHex) {
  return getBrightness(bgHex) >= 128 ? '#000000' : '#ffffff';
}

/**
 * Calculate a reasonable font size based on canvas dimensions.
 * @param {number} width
 * @param {number} height
 * @param {number} [ratio=0.1] fraction of the shorter side
 * @returns {number} font size in px
 */
export function calculateFontSize(width, height, ratio = 0.1) {
  return Math.max(10, Math.round(Math.min(width, height) * ratio));
}

/**
 * Format dimensions into a display string.
 * @param {number} w
 * @param {number} h
 * @returns {string} e.g. "400×300"
 */
export function formatDimensions(w, h) {
  return `${w}\u00d7${h}`;
}

// ─── Canvas pattern drawing ───────────────────────────────────────────────────

/**
 * Fill a checkerboard pattern onto the canvas.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} w
 * @param {number} h
 * @param {number} size cell size in px
 * @param {string} color1
 * @param {string} color2
 */
export function drawCheckerboard(ctx, w, h, size, color1, color2) {
  const cols = Math.ceil(w / size);
  const rows = Math.ceil(h / size);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      ctx.fillStyle = (row + col) % 2 === 0 ? color1 : color2;
      ctx.fillRect(col * size, row * size, size, size);
    }
  }
}

/**
 * Draw a grid of lines.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} w
 * @param {number} h
 * @param {number} size cell size in px
 * @param {string} color line color
 */
export function drawGrid(ctx, w, h, size, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= w; x += size) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = 0; y <= h; y += size) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();
}

/**
 * Draw diagonal stripes.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} w
 * @param {number} h
 * @param {number} size stripe width in px
 * @param {string} color1
 * @param {string} color2
 */
export function drawDiagonalStripes(ctx, w, h, size, color1, color2) {
  ctx.fillStyle = color1;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = color2;
  const step = size * 2;
  const diag = w + h;
  for (let i = -diag; i < diag * 2; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + size, 0);
    ctx.lineTo(i + size + h, h);
    ctx.lineTo(i + h, h);
    ctx.closePath();
    ctx.fill();
  }
}

/**
 * Draw noise (random pixel dithering).
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} w
 * @param {number} h
 * @param {string} color1 base color
 * @param {string} color2 noise color
 * @param {number} [density=0.3] fraction of pixels to paint in color2
 */
export function drawNoise(ctx, w, h, color1, color2, density = 0.3) {
  ctx.fillStyle = color1;
  ctx.fillRect(0, 0, w, h);
  const imageData = ctx.getImageData(0, 0, w, h);
  const { r, g, b } = parseHex(color2);
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    if (Math.random() < density) {
      data[i]     = r;
      data[i + 1] = g;
      data[i + 2] = b;
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(imageData, 0, 0);
}

/**
 * Draw a linear gradient (color1 → color2, top to bottom).
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} w
 * @param {number} h
 * @param {string} color1
 * @param {string} color2
 */
export function drawGradient(ctx, w, h, color1, color2) {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, color1);
  grad.addColorStop(1, color2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

// ─── Main draw function ───────────────────────────────────────────────────────

/**
 * Draw a placeholder image onto the given canvas element.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {{
 *   width: number,
 *   height: number,
 *   bgColor: string,
 *   textColor: string,
 *   text: string,
 *   fontSize: number,
 *   fontFamily: string,
 *   pattern: 'solid'|'checkerboard'|'grid'|'diagonalStripes'|'noise'|'gradient',
 * }} options
 */
export function drawPlaceholder(canvas, options) {
  const {
    width,
    height,
    bgColor    = '#cccccc',
    textColor  = '#555555',
    text       = '',
    fontSize   = 0,
    fontFamily = 'sans-serif',
    pattern    = 'solid',
  } = options;

  canvas.width  = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');

  // Derive a secondary color for patterns by blending bg towards contrast
  const secondary = contrastingColor(bgColor) === '#ffffff'
    ? lighten(bgColor, 0.15)
    : darken(bgColor, 0.15);

  switch (pattern) {
    case 'checkerboard': {
      const cell = Math.max(8, Math.round(Math.min(width, height) / 10));
      drawCheckerboard(ctx, width, height, cell, bgColor, secondary);
      break;
    }
    case 'grid': {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);
      const cell = Math.max(8, Math.round(Math.min(width, height) / 8));
      drawGrid(ctx, width, height, cell, secondary);
      break;
    }
    case 'diagonalStripes': {
      const stripe = Math.max(8, Math.round(Math.min(width, height) / 12));
      drawDiagonalStripes(ctx, width, height, stripe, bgColor, secondary);
      break;
    }
    case 'noise': {
      drawNoise(ctx, width, height, bgColor, secondary, 0.25);
      break;
    }
    case 'gradient': {
      drawGradient(ctx, width, height, bgColor, secondary);
      break;
    }
    default: // solid
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);
  }

  // Draw text
  const label   = text.trim() || formatDimensions(width, height);
  const fs      = fontSize > 0 ? fontSize : calculateFontSize(width, height, 0.08);
  ctx.font      = `bold ${fs}px ${fontFamily}`;
  ctx.fillStyle = textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Wrap text if it overflows
  const maxWidth = width * 0.85;
  const words    = label.split(' ');
  if (words.length > 1 && ctx.measureText(label).width > maxWidth) {
    // Simple two-line wrap
    const mid   = Math.floor(words.length / 2);
    const line1 = words.slice(0, mid).join(' ');
    const line2 = words.slice(mid).join(' ');
    ctx.fillText(line1, width / 2, height / 2 - fs * 0.6, maxWidth);
    ctx.fillText(line2, width / 2, height / 2 + fs * 0.6, maxWidth);
  } else {
    ctx.fillText(label, width / 2, height / 2, maxWidth);
  }
}

// ─── Internal utilities ───────────────────────────────────────────────────────

function clamp(v) { return Math.max(0, Math.min(255, Math.round(v))); }

function lighten(hex, amount) {
  const { r, g, b } = parseHex(hex);
  return `#${toHex(clamp(r + 255 * amount))}${toHex(clamp(g + 255 * amount))}${toHex(clamp(b + 255 * amount))}`;
}

function darken(hex, amount) {
  const { r, g, b } = parseHex(hex);
  return `#${toHex(clamp(r - 255 * amount))}${toHex(clamp(g - 255 * amount))}${toHex(clamp(b - 255 * amount))}`;
}

function toHex(n) { return n.toString(16).padStart(2, '0'); }
