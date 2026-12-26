# softwear-lab.github.io

Welcome to the **Softwear Lab** homepage! This is a personal portfolio and hub bridging the gap between tactile textile craft and software engineering.

## 🚀 Live Page
The website is hosted on GitHub Pages: [https://softwear-lab.github.io](https://softwear-lab.github.io)

## 🛠 Features Included
- **Interactive Studio Viewports**: Embedded viewports for all 5 Softwear Lab web tools with standalone launch links, lazy loading, and reload controls:
  - [Knitting Chart Generator](https://softwear-lab.github.io/knitting-chart-generator/) — Convert images into stitch-by-stitch knitting charts (dithering, K-Means, AYAB lace mode, PNG/1-bit BMP/SVG/XLS/PDF export).
  - [Punchcard Scanner](https://softwear-lab.github.io/punchcard-scanner/) — Digitize physical punchcards, cross-stitch charts, and crochet filet patterns into 1-bit charts.
  - [Bitmap Alphabet Chart](https://softwear-lab.github.io/bitmap-alphabet-chart/) — Bit-exact 1-bit bitmap alphabet typesetter with 19 public-domain vintage fonts and KH-930 exports.
  - [Garment Shaping Calculator](https://softwear-lab.github.io/garment-shaping-calc/) — Brother KH-930 / KR-850 gauge and row-by-row shaping calculator (Sock, Hood/Balaclava, Taper, Sloped Shoulder, Curve).
  - [Stitch Library](https://softwear-lab.github.io/stitch-library/) — Curated Brother KH-930 + KR-850 stitch-structure gallery (14 stitches) with SVG swatches, charts, and carriage diagrams.
- **Cross-Tool Handoffs & Sync**: `postMessage` bridge for automatic Light / Dark theme sync, **EN / PL** language sync, and 1-click chart handoffs from Punchcard Scanner and Bitmap Alphabet Chart into Knitting Chart Generator.
- **Shared Neo-CLI Design System**: Canonical `tokens.css` synchronized across all companion tool repositories via `machine-knitting-workspace/tools/sync_tokens.py`.
- **Blog & Curated Resources**: Markdown-driven studio blog posts (`blog/`) and categorized textile-computing reference lists (`resources/`).

## 💻 Local Development & Testing
To preview the webpage locally, run a static server from the project directory:

```bash
# Using Python
python3 -m http.server 8000

# Using Node (http-server)
npx http-server .
```

Then open your browser and navigate to `http://localhost:8000`.

Run the Playwright hub test suite:

```bash
python3 tests/test_hub.py
```

## 📁 Repository Structure
- `index.html`: Studio hub shell, navigation, tool switcher, blog, and resources views.
- `tokens.css`: Canonical Softwear Lab Neo-CLI design tokens (dark & light themes).
- `style.css`: Hub layout, viewport framing, drawer, and responsive styles.
- `script.js`: Tool catalog, iframe embedding, `postMessage` theme/language/handoff bridge, and Markdown loader.
- `blog/`: Markdown studio articles.
- `resources/`: Markdown curated resource collections.
- `tests/test_hub.py`: Playwright end-to-end hub verification suite.
