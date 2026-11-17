# Download Button — Liquid Fill Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/liquid-fill-download-button/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Runnable HTML/CSS/JavaScript recreation of the supplied 11.2-second screen recording.

## Run
Extract the ZIP and open `index.html` in a modern browser. No npm, bundler, server, or external assets are required.

## Recreated from the video
- Dark page with centered heading: **Download Button / Liquid Fill Animation**.
- Two pale lavender demo panels with two download-button treatments in each panel.
- Blue download button with a separate right-side liquid/check vessel.
- Compact white square download control and dark horizontal download button.
- States: Download → Downloading → Open file.
- Green liquid rises inside the vessel; the arrow/check icon transitions with the fill.
- Both controls within a panel trigger the same download animation.
- Reset animations control.
- Responsive single-column mobile layout.

## Visible source fragments preserved as implementation guidance
The recording shows three small source panels:
- `index.html`: `.brim`, `.brim__btn`, `.brim__label`, `data-lab="idle|work|done"`, `.brim__well`, `.brim__liquid`, `.brim__fill`, `.brim__stream`, SVG arrow legs and check.
- `app.css`: registered `@property --p` with numeric syntax; `.brim__fill` translated vertically from `--p`; the meniscus fill uses a changing curved top and scale derived from `--p`.
- `app.js`: reads a `fetch()` response `content-length`, uses `res.body.getReader()`, accumulates `value.length`, and calls `onProgress(got / total)` when total is known.

This reconstruction keeps those class names and the byte-stream progress idea. The original full source is not legible in the video, so remaining code is newly authored to reproduce the visible design and behaviour, not a verbatim source dump.

## Interaction details
- Click any button in a panel. It reads a local generated `ReadableStream` and uses received bytes / total bytes to update the fill progress.
- When complete, the label becomes **Open file** and the check mark appears.
- Click again to download a small generated demo file.
- The stream is generated locally in the browser; no remote endpoint is requested.

## Project files
- `index.html`
- `style.css`
- `app.js`
- `README.md`

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
