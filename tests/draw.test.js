/**
 * Tests for draw.js pure helper functions.
 * Canvas-based functions (drawPlaceholder, drawCheckerboard, etc.) require a DOM
 * and are integration-tested manually via the browser.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  parseHex,
  getBrightness,
  contrastingColor,
  calculateFontSize,
  formatDimensions,
} from '../src/draw.js';

// ─── parseHex ─────────────────────────────────────────────────────────────────

describe('parseHex', () => {
  it('parses 6-digit hex with #', () => {
    assert.deepEqual(parseHex('#ff0000'), { r: 255, g: 0, b: 0 });
  });

  it('parses 6-digit hex without #', () => {
    assert.deepEqual(parseHex('00ff00'), { r: 0, g: 255, b: 0 });
  });

  it('parses 3-digit hex', () => {
    assert.deepEqual(parseHex('#f00'), { r: 255, g: 0, b: 0 });
  });

  it('parses white correctly', () => {
    assert.deepEqual(parseHex('#ffffff'), { r: 255, g: 255, b: 255 });
  });

  it('parses black correctly', () => {
    assert.deepEqual(parseHex('#000000'), { r: 0, g: 0, b: 0 });
  });

  it('parses mid-grey correctly', () => {
    assert.deepEqual(parseHex('#808080'), { r: 128, g: 128, b: 128 });
  });

  it('parses a mixed color', () => {
    assert.deepEqual(parseHex('#1a2b3c'), { r: 26, g: 43, b: 60 });
  });
});

// ─── getBrightness ────────────────────────────────────────────────────────────

describe('getBrightness', () => {
  it('returns 0 for black', () => {
    assert.equal(getBrightness('#000000'), 0);
  });

  it('returns 255 for white', () => {
    assert.equal(getBrightness('#ffffff'), 255);
  });

  it('returns a value in [0, 255] for any color', () => {
    const v = getBrightness('#3498db');
    assert.ok(v >= 0 && v <= 255, `Expected 0-255, got ${v}`);
  });

  it('pure red is darker than pure green (luminance)', () => {
    // BT.601: green has much higher weight (587) than red (299)
    assert.ok(getBrightness('#00ff00') > getBrightness('#ff0000'));
  });

  it('pure green has higher brightness than pure blue', () => {
    assert.ok(getBrightness('#00ff00') > getBrightness('#0000ff'));
  });

  it('returns a value close to 127 for mid-grey (#808080)', () => {
    const v = getBrightness('#808080');
    assert.ok(v >= 120 && v <= 135, `Expected ~127, got ${v}`);
  });
});

// ─── contrastingColor ─────────────────────────────────────────────────────────

describe('contrastingColor', () => {
  it('returns #000000 for white background', () => {
    assert.equal(contrastingColor('#ffffff'), '#000000');
  });

  it('returns #ffffff for black background', () => {
    assert.equal(contrastingColor('#000000'), '#ffffff');
  });

  it('returns #000000 for light yellow', () => {
    assert.equal(contrastingColor('#ffff99'), '#000000');
  });

  it('returns #ffffff for dark navy', () => {
    assert.equal(contrastingColor('#001f3f'), '#ffffff');
  });

  it('returns #000000 for light grey (#cccccc)', () => {
    assert.equal(contrastingColor('#cccccc'), '#000000');
  });

  it('returns #ffffff for dark red (#8b0000)', () => {
    assert.equal(contrastingColor('#8b0000'), '#ffffff');
  });

  it('returns a string starting with #', () => {
    const result = contrastingColor('#3498db');
    assert.ok(result.startsWith('#'));
    assert.equal(result.length, 7);
  });
});

// ─── calculateFontSize ────────────────────────────────────────────────────────

describe('calculateFontSize', () => {
  it('returns at least 10 for very small canvases', () => {
    assert.ok(calculateFontSize(10, 10) >= 10);
  });

  it('scales with canvas dimensions', () => {
    const small = calculateFontSize(100, 100);
    const large = calculateFontSize(1000, 1000);
    assert.ok(large > small);
  });

  it('uses the shorter side for proportion', () => {
    // 400×300: shorter = 300, ratio 0.1 → 30
    assert.equal(calculateFontSize(400, 300, 0.1), 30);
  });

  it('uses the shorter side when height < width', () => {
    assert.equal(calculateFontSize(800, 200, 0.1), 20);
  });

  it('uses a custom ratio', () => {
    assert.equal(calculateFontSize(500, 500, 0.2), 100);
  });

  it('default ratio is 0.1', () => {
    // 300×300: 300 * 0.1 = 30
    assert.equal(calculateFontSize(300, 300), 30);
  });

  it('returns integer (rounded) value', () => {
    const v = calculateFontSize(333, 333, 0.1);
    assert.equal(v, Math.round(v));
  });
});

// ─── formatDimensions ─────────────────────────────────────────────────────────

describe('formatDimensions', () => {
  it('formats 400×300', () => {
    assert.equal(formatDimensions(400, 300), '400×300');
  });

  it('formats square dimensions', () => {
    assert.equal(formatDimensions(1080, 1080), '1080×1080');
  });

  it('formats favicon size', () => {
    assert.equal(formatDimensions(32, 32), '32×32');
  });

  it('uses the multiplication sign (×, U+00D7)', () => {
    const result = formatDimensions(100, 200);
    assert.ok(result.includes('\u00d7'));
  });

  it('returns a string', () => {
    assert.equal(typeof formatDimensions(1, 1), 'string');
  });
});
