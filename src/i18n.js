export const TRANSLATIONS = {
  ja: {
    title: 'プレースホルダー画像生成',
    subtitle: 'ブラウザ完結、サーバー不要',
    width: '幅',
    height: '高さ',
    bgColor: '背景色',
    textColor: '文字色',
    customText: 'カスタムテキスト',
    customTextPlaceholder: '空白で寸法を表示',
    fontSize: 'フォントサイズ',
    fontFamily: 'フォント',
    pattern: 'パターン',
    patterns: {
      solid: '単色',
      checkerboard: 'チェッカー',
      grid: 'グリッド',
      diagonalStripes: '斜めストライプ',
      noise: 'ノイズ',
      gradient: 'グラデーション',
    },
    presets: 'プリセット',
    preview: 'プレビュー',
    dataUrl: 'Data URL',
    copyUrl: 'URLをコピー',
    copied: 'コピーしました',
    downloadPng: 'PNGをダウンロード',
    bulkGenerate: '一括生成',
    bulkSizes: 'サイズセット',
    bulkDownload: 'ZIP不可：個別ダウンロード',
    generate: '生成',
    dragHint: 'プレビューをドラッグしてリサイズ',
    theme: {
      dark: 'ダーク',
      light: 'ライト',
    },
    lang: 'English',
  },
  en: {
    title: 'Placeholder Image Generator',
    subtitle: 'Client-side, no server needed',
    width: 'Width',
    height: 'Height',
    bgColor: 'Background',
    textColor: 'Text Color',
    customText: 'Custom Text',
    customTextPlaceholder: 'Leave empty for dimensions',
    fontSize: 'Font Size',
    fontFamily: 'Font',
    pattern: 'Pattern',
    patterns: {
      solid: 'Solid',
      checkerboard: 'Checkerboard',
      grid: 'Grid',
      diagonalStripes: 'Diagonal Stripes',
      noise: 'Noise',
      gradient: 'Gradient',
    },
    presets: 'Presets',
    preview: 'Preview',
    dataUrl: 'Data URL',
    copyUrl: 'Copy URL',
    copied: 'Copied!',
    downloadPng: 'Download PNG',
    bulkGenerate: 'Bulk Generate',
    bulkSizes: 'Size Set',
    bulkDownload: 'No ZIP: download individually',
    generate: 'Generate',
    dragHint: 'Drag preview to resize',
    theme: {
      dark: 'Dark',
      light: 'Light',
    },
    lang: '日本語',
  },
};

export function t(lang, key) {
  const keys = key.split('.');
  let obj = TRANSLATIONS[lang] || TRANSLATIONS.en;
  for (const k of keys) {
    if (obj == null) return key;
    obj = obj[k];
  }
  return obj ?? key;
}
