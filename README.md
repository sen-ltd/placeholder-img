# placeholder-img

Client-side placeholder image generator — runs entirely in the browser, zero dependencies, no build step.

**Live demo**: https://sen.ltd/portfolio/placeholder-img/

---

## Features

- **6 patterns**: solid, checkerboard, grid, diagonal stripes, noise, gradient
- **11 presets**: Square, HD 16:9, Full HD, 4:3, OGP, Twitter Card, Instagram, and more
- **Bulk generation**: download multiple sizes for a preset set (Social Media, Web Standard, Responsive)
- **Drag to resize** the preview canvas directly
- **Custom text**, font family, and font size
- **Background & text color** pickers with hex input
- **Download PNG** or copy Data URL
- **Japanese / English UI**
- **Dark / Light theme**

## Getting started

```sh
git clone https://github.com/masaru87/placeholder-img.git
cd placeholder-img
python3 -m http.server 8080
# Open http://localhost:8080
```

No `npm install` required.

## Running tests

```sh
node --test tests/*.test.js
```

Tests cover pure helper functions: `parseHex`, `getBrightness`, `contrastingColor`,
`calculateFontSize`, and `formatDimensions`.

## File structure

```
placeholder-img/
├── index.html        # Single-page app
├── style.css         # Dark / light theme
├── src/
│   ├── main.js       # DOM wiring, events, state
│   ├── draw.js       # Canvas drawing + pure helpers
│   ├── presets.js    # Size presets and bulk sets
│   └── i18n.js       # ja / en translations
├── tests/
│   └── draw.test.js  # Node --test unit tests
└── assets/           # Screenshots and marketing assets
```

## License

MIT © 2026 [SEN LLC (SEN 合同会社)](https://sen.ltd)

<!-- sen-publish:links -->
## Links

- 🌐 Demo: https://sen.ltd/portfolio/placeholder-img/
- 📝 dev.to: https://dev.to/sendotltd/a-fully-local-placeholder-image-generator-no-more-blocking-viaplaceholdercom-25h8
<!-- /sen-publish:links -->
