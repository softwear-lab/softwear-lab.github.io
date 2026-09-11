// Softwear Lab portfolio & interactive workspace script

// 1. State tracking & tool metadata mapping
let activeToolId = 'knitting';
let activeViewId = 'studio';

const toolCatalog = {
  knitting: {
    id: 'knitting',
    name: 'Knitting Chart Generator',
    tag: 'Design Tool',
    iconClass: 'fas fa-table',
    desc: 'Create, customize, and download grid-based patterns for knitting. Design complex colorwork or stitch charts with visual grids and custom palettes.',
    url: 'https://softwear-lab.github.io/knitting-chart-generator/',
    localPath: '../knitting-chart-generator/index.html',
    displayUrl: 'softwear-lab.github.io/knitting-chart-generator/'
  },
  punchcard: {
    id: 'punchcard',
    name: 'Punchcard Scanner',
    tag: 'Computer Vision',
    iconClass: 'fas fa-qrcode',
    desc: 'Scan and digitize physical knitting machine punchcards using your camera or image file. Automatically detects grid patterns and exports digital formats.',
    url: 'https://softwear-lab.github.io/punchcard-scanner/',
    localPath: '../punchcard-scanner/index.html',
    displayUrl: 'softwear-lab.github.io/punchcard-scanner/'
  }
};

// 1b. Blog files directory: all post properties and content live directly in blog/*.md files
const blogFiles = [
  'blog/digitizing-vintage-knitting-patterns.md',
  'blog/from-pixels-to-stitches.md'
];

let blogCatalog = [];
let currentBlogSlug = '';
let blogCatalogPromise = null;

// 1c. Useful Resources directory: all category sections and links live in resources/*.md files
const resourceFiles = [
  'resources/machine-knitting-hardware.md',
  'resources/algorithmic-textiles.md',
  'resources/pixel-art-palettes.md',
  'resources/readings-theory.md'
];

let resourcesCatalog = [];
let resourcesCatalogPromise = null;

// 1d. Embedded fallback content for offline resilience (file://) and GitHub Pages CDN transitions
const fallbackMarkdownContent = {
  "blog/digitizing-vintage-knitting-patterns.md": "---\ntitle: \"Digitizing Vintage Knitting Patterns: How the Punchcard Scanner Works\"\ndate: \"September 2026\"\nreadingTime: \"7 min read\"\nbadge: \"Computer Vision & Retro Craft\"\nbadgeIcon: \"fas fa-qrcode\"\nauthor: \"Anna (Softwear Lab)\"\navatar: \"https://avatars.githubusercontent.com/u/5852683?v=4\"\ntags: [\"PunchcardScanner\", \"ComputerVision\", \"MachineKnitting\", \"ImageProcessing\", \"AYAB\", \"OpenSource\"]\nslug: \"digitizing-vintage-knitting-patterns\"\nexcerpt: \"How computer vision, homography warping, and localized adaptive thresholding can rescue vintage 24-stitch knitting punchcards directly in your browser.\"\nctaTool: \"punchcard\"\nctaText: \"Launch Punchcard Scanner\"\n---\n\nIn domestic machine knitting, a punchcard is essentially a mechanical ROM cartridge. A single 24-stitch card encodes repeating textile patterns through perforations that physically trip needle selector cams. But vintage punchcards age: paper tears, plastic degrades, and manually transcribing hundreds of tiny holes into digital software is notoriously tedious. To solve this, I built the **Punchcard Scanner** \u2014 an in-browser computer vision utility that extracts, aligns, and digitizes punchcards directly from your camera or photo scans.\n\n## The Mechanics of a Punchcard\n\nIn standard domestic machines (such as the vintage Brother KH-881 or Silver Reed SK-280), punchcards have **24 columns** corresponding to needle repeats, flanked by sprocket transport holes along both margins. As the knitter passes the carriage across the needle bed, a ratcheting drum advances the card by one row:\n\n> **The Binary Grammar of Stitch Cam Selection:**  \n> \u2022 **Punched Hole (1)**: Trips the selector cam \u2192 needle knits with contrasting pattern yarn (Fair Isle colorwork, tuck stitch, slip stitch, or lace transfer).  \n> \u2022 **Blank Space (0)**: Cam remains untripped \u2192 needle knits standard background yarn.\n\n## How the Scanner Works Under the Hood\n\nBuilding a client-side scanner that runs entirely inside the user's browser without sending images to an external server required solving three classic computer vision challenges:\n\n### 1. Perspective Correction & Homography Warp\nUsers rarely hold their phone camera perfectly parallel to a punchcard. Slight tilt causes trapezoidal distortion where top rows appear narrower than bottom rows. The scanner uses 4 interactive corner anchor points to calculate an affine homography matrix, projecting the skewed photo back into a perfectly rectilinear orthographic plane.\n\n### 2. Adaptive Thresholding\nVintage punchcard sheets vary wildly: translucent orange Mylar, aged yellow cardstock, or matte blue paper. Domestic lighting also introduces shadows and gradient glares. Rather than using a rigid global threshold, the scanner evaluates localized luminance differences to cleanly segment open circular voids from cardstock.\n\n### 3. Centroid Radial Sampling\nOnce the grid is rectified, the algorithm calculates the expected $(x, y)$ centroid coordinates for every one of the 24 columns across all rows, inspecting the radial density of dark pixels around each node center:\n\n```javascript\n// Sample localized pixel luminance to classify punched hole vs solid cardstock\nfunction samplePunchcardHole(imageData, centerX, centerY, sampleRadius = 4) {\n  let darkPixelCount = 0;\n  let totalSampled = 0;\n  \n  for (let dx = -sampleRadius; dx <= sampleRadius; dx++) {\n    for (let dy = -sampleRadius; dy <= sampleRadius; dy++) {\n      if (dx * dx + dy * dy <= sampleRadius * sampleRadius) {\n        const px = Math.floor(centerX + dx);\n        const py = Math.floor(centerY + dy);\n        const idx = (py * imageData.width + px) * 4;\n        \n        // Relative luminance: Y = 0.299R + 0.587G + 0.114B\n        const luminance = 0.299 * imageData.data[idx] + \n                          0.587 * imageData.data[idx + 1] + \n                          0.114 * imageData.data[idx + 2];\n        \n        // Dark hole detection threshold\n        if (luminance < 110) darkPixelCount++;\n        totalSampled++;\n      }\n    }\n  }\n  \n  // Return boolean 1 if hole threshold reached, else 0 (unpunched)\n  return (darkPixelCount / totalSampled) > 0.45 ? 1 : 0;\n}\n```\n\n## How to Use the Punchcard Scanner: Step-by-Step\n\nYou can try this workflow right now inside the workspace:\n\n1. **Prepare Your Card**: Place the physical punchcard flat on a solid, contrasting surface with even ambient light.\n2. **Open Viewfinder or Upload**: In **Tool Studio \u2192 Punchcard Scanner**, enable your webcam or drag-and-drop a photo/scan of your card.\n3. **Align the Grid Pins**: Move the 4 corner alignment markers so they match the top-left, top-right, bottom-left, and bottom-right registration marks of the punchcard grid.\n4. **Review & Edit Matrix**: The app immediately renders the digitized pattern. You can click on any individual cell in the preview to toggle it if paper creases or dust caused a false positive.\n5. **Export & Knit**:\n   - **SVG / PNG Knitting Chart**: Import into knitting pattern software or view as visual colorwork.\n   - **AYAB Machine File**: Send directly to an Arduino/microcontroller-hacked Brother knitting machine.\n   - **1:1 Printable Punching Template**: Print to paper and use as an exact stencil to punch out fresh replacement cards.\n",
  "blog/from-pixels-to-stitches.md": "---\ntitle: \"From Pixels to Stitches: Building Algorithmic Knitting Chart Generators\"\ndate: \"August 2026\"\nreadingTime: \"5 min read\"\nbadge: \"Algorithms & Textiles\"\nbadgeIcon: \"fas fa-terminal\"\nauthor: \"Anna (Softwear Lab)\"\navatar: \"https://avatars.githubusercontent.com/u/5852683?v=4\"\ntags: [\"KnittingCharts\", \"GenerativeCode\", \"TextileTech\", \"CanvasAPI\", \"OpenSource\"]\nslug: \"from-pixels-to-stitches\"\nexcerpt: \"Why knit stitches are not square: conquering gauge aspect ratio transformations when mapping digital pixel art to real-world textiles.\"\nctaTool: \"knitting\"\nctaText: \"Open Knitting Chart Generator\"\n---\n\nTo a computer scientist, a digital image is a rigid 2D matrix of square pixels. But to a textile maker, a knitted fabric is a fluid topological graph of interlocked yarn loops. Bridging these two abstractions requires confronting one fundamental mathematical challenge: **knit stitches are not square.**\n\n## The Aspect Ratio Dilemma\n\nWhen makers map standard pixel art directly onto knitting charts on a 1:1 square grid, their finished sweaters, cardigans, or tapestries end up vertically squashed or horizontally distorted. A standard hand or machine stockinette stitch typically has an aspect ratio between **4:3 (1.33:1)** and **10:7 (1.43:1)** width-to-height depending on yarn tension and needle gauge:\n\n> **The Knit Stitches Gauge Equation:**  \n> Stitch Aspect Ratio $R = \\frac{\\text{Stitch Width}}{\\text{Row Height}} = \\frac{\\text{Gauge Rows per 10cm}}{\\text{Gauge Stitches per 10cm}}$  \n> Because standard knit fabric typically contains more vertical rows than horizontal stitches per unit measure, each stitch is notably wider than it is tall!\n\n## Canvas Affine Transformation\n\nIn the **Knitting Chart Generator**, our rendering pass computes a dynamic affine transformation on an HTML5 Canvas to map pixel coordinates into calibrated stitch gauge dimensions:\n\n```javascript\n// Calculate physical pixel cell dimensions from knit gauge\nfunction getStitchCellDimensions(gaugeStitches, gaugeRows, baseCellWidth = 24) {\n  const gaugeRatio = gaugeStitches / gaugeRows; // e.g. 20 st / 28 rows = ~0.714\n  const cellHeight = Math.round(baseCellWidth * gaugeRatio);\n  \n  return {\n    width: baseCellWidth,\n    height: cellHeight, // Height is compressed compared to a 1:1 square!\n    aspectRatio: (baseCellWidth / cellHeight).toFixed(2)\n  };\n}\n\n// Render dynamic chart cell node on HTML5 Canvas\nfunction drawStitchNode(ctx, col, row, cellW, cellH, color) {\n  const x = col * cellW;\n  const y = row * cellH;\n  \n  ctx.fillStyle = color;\n  ctx.fillRect(x, y, cellW, cellH);\n  \n  ctx.strokeStyle = \"rgba(48, 54, 61, 0.4)\";\n  ctx.strokeRect(x, y, cellW, cellH);\n}\n```\n\n## Designing for Hand vs. Machine Knitting\n\nHand knitters can easily adjust needle size or tension swatches, but machine knitters are constrained by the physical bed pitch (e.g. 4.5mm standard gauge, 9mm chunky gauge). Accounting for aspect ratio at the design stage guarantees that circles remain round and motifs don't stretch unintentionally.\n",
  "resources/machine-knitting-hardware.md": "---\ntitle: \"Machine Knitting & Hardware\"\ndescription: \"Open-source controllers, punchcard standards, and machine hacks.\"\nicon: \"fas fa-microchip\"\nitems:\n  - name: \"AYAB Project (All Yarns Are Beautiful)\"\n    url: \"https://ayab-knitting.com/\"\n    desc: \"Open hardware and GUI replacing vintage Brother knitting machine computers with modern microcontrollers.\"\n    tag: \"Open Hardware / Python\"\n    event: \"ayab\"\n  - name: \"Machine Knitting Etc.\"\n    url: \"http://machineknittingetc.com/\"\n    desc: \"Free service and user manual repository for vintage Brother, Silver Reed, and Studio knitting machines.\"\n    tag: \"Archive / Manuals\"\n    event: \"machine-knitting-etc\"\n  - name: \"Needles of Steel\"\n    url: \"https://www.needlesofsteel.org.uk/\"\n    desc: \"Comprehensive database of patterns, punchcard stitch grids, and mechanical maintenance techniques.\"\n    tag: \"Patterns / Reference\"\n    event: \"needles-of-steel\"\n---\n\n### [AYAB Project (All Yarns Are Beautiful)](https://ayab-knitting.com/)\nOpen hardware and GUI replacing vintage Brother knitting machine computers with modern microcontrollers.\n`Open Hardware / Python`\n\n### [Machine Knitting Etc.](http://machineknittingetc.com/)\nFree service and user manual repository for vintage Brother, Silver Reed, and Studio knitting machines.\n`Archive / Manuals`\n\n### [Needles of Steel](https://www.needlesofsteel.org.uk/)\nComprehensive database of patterns, punchcard stitch grids, and mechanical maintenance techniques.\n`Patterns / Reference`\n",
  "resources/algorithmic-textiles.md": "---\ntitle: \"Algorithmic Textiles & Generative Craft\"\ndescription: \"Translating programmatic geometry into stitches and fabric topologies.\"\nicon: \"fas fa-bezier-curve\"\nitems:\n  - name: \"Stitch-Maps by JC Briar\"\n    url: \"https://stitch-maps.com/\"\n    desc: \"Graphic visualizer showing how stitches distort, bend, and align in real-world knitted textiles.\"\n    tag: \"Visualization / Tool\"\n    event: \"stitch-maps\"\n  - name: \"Carnegie Mellon Textiles Lab\"\n    url: \"https://textiles-lab.github.io/\"\n    desc: \"Pioneering academic research on automated 3D knitting compilers, Knit-Script, and computational stitch simulation.\"\n    tag: \"Academic Research\"\n    event: \"cmu-textiles\"\n  - name: \"OpenKnit / Kniterate\"\n    url: \"https://www.kniterate.com/\"\n    desc: \"Open-source digital fabrication initiative bringing 3D printing workflows to industrial knitwear.\"\n    tag: \"Digital Fabrication\"\n    event: \"kniterate\"\n---\n\n### [Stitch-Maps by JC Briar](https://stitch-maps.com/)\nGraphic visualizer showing how stitches distort, bend, and align in real-world knitted textiles.\n`Visualization / Tool`\n\n### [Carnegie Mellon Textiles Lab](https://textiles-lab.github.io/)\nPioneering academic research on automated 3D knitting compilers, Knit-Script, and computational stitch simulation.\n`Academic Research`\n\n### [OpenKnit / Kniterate](https://www.kniterate.com/)\nOpen-source digital fabrication initiative bringing 3D printing workflows to industrial knitwear.\n`Digital Fabrication`\n",
  "resources/pixel-art-palettes.md": "---\ntitle: \"Pixel Art & Palette Utilities\"\ndescription: \"Color reduction, dithering, and grid editors tailored for fiber design.\"\nicon: \"fas fa-palette\"\nitems:\n  - name: \"Lospec Palette Database\"\n    url: \"https://lospec.com/palette-list\"\n    desc: \"Curated indexed color palettes, ideal for 2-color to 4-color jacquard yarn color selection.\"\n    tag: \"Color Palettes\"\n    event: \"lospec\"\n  - name: \"Dither it!\"\n    url: \"https://ditherit.com/\"\n    desc: \"Browser-based image dithering and color reduction engine applying Floyd-Steinberg and Bayer matrices.\"\n    tag: \"Image Processing\"\n    event: \"ditherit\"\n  - name: \"Piskel Sprite Editor\"\n    url: \"https://www.piskelapp.com/\"\n    desc: \"Free online pixel art and sprite animation tool useful for prototyping repeat motifs.\"\n    tag: \"Pixel Editor\"\n    event: \"piskel\"\n---\n\n### [Lospec Palette Database](https://lospec.com/palette-list)\nCurated indexed color palettes, ideal for 2-color to 4-color jacquard yarn color selection.\n`Color Palettes`\n\n### [Dither it!](https://ditherit.com/)\nBrowser-based image dithering and color reduction engine applying Floyd-Steinberg and Bayer matrices.\n`Image Processing`\n\n### [Piskel Sprite Editor](https://www.piskelapp.com/)\nFree online pixel art and sprite animation tool useful for prototyping repeat motifs.\n`Pixel Editor`\n",
  "resources/readings-theory.md": "---\ntitle: \"Readings & Textile Computing Theory\"\ndescription: \"Foundational texts connecting Jacquard weaving, Ada Lovelace, and modern computing.\"\nicon: \"fas fa-book-open\"\nitems:\n  - name: \"Zeroes + Ones: Digital Women + the New Technoculture\"\n    url: \"https://www.are.na/block/7635218\"\n    desc: \"Sadie Plant's landmark book connecting the Jacquard loom, punchcards, and computing history.\"\n    tag: \"Theory / Essay\"\n    event: \"zeroes-and-ones\"\n  - name: \"A Stitch Meshing Approach to Knitted Cloth\"\n    url: \"https://kuiwuchn.github.io/stitchmeshing/StitchMeshing.pdf\"\n    desc: \"Computer graphics paper by Yuksel, Crane, et al. modeling 3D yarn loops through splines and topology.\"\n    tag: \"ACM SIGGRAPH Paper\"\n    event: \"stitch-meshing-paper\"\n---\n\n### [Zeroes + Ones: Digital Women + the New Technoculture](https://www.are.na/block/7635218)\nSadie Plant's landmark book connecting the Jacquard loom, punchcards, and computing history.\n`Theory / Essay`\n\n### [A Stitch Meshing Approach to Knitted Cloth](https://kuiwuchn.github.io/stitchmeshing/StitchMeshing.pdf)\nComputer graphics paper by Yuksel, Crane, et al. modeling 3D yarn loops through splines and topology.\n`ACM SIGGRAPH Paper`\n"
};

/**
 * Resolves full asset URL relative to the document base
 */
function resolveAssetUrl(filePath) {
  try {
    const base = document.baseURI || window.location.href;
    return new URL(filePath, base).href;
  } catch (e) {
    return filePath;
  }
}

/**
 * Fetches markdown file with transparent fallback to embedded content
 */
async function fetchMarkdownText(filePath) {
  try {
    const targetUrl = resolveAssetUrl(filePath);
    const response = await fetch(targetUrl);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.text();
  } catch (err) {
    if (fallbackMarkdownContent && fallbackMarkdownContent[filePath]) {
      console.info(`[Softwear Lab] Using fallback markdown for ${filePath} (${err.message})`);
      return fallbackMarkdownContent[filePath];
    }
    throw err;
  }
}


/**
 * Resolves optimal tool URL based on current origin & local development environment
 */
function resolveToolUrl(toolId) {
  const info = toolCatalog[toolId];
  if (!info) return '';

  const isLocal = window.location.protocol === 'file:' || 
                  window.location.hostname === 'localhost' || 
                  window.location.hostname === '127.0.0.1';

  if (isLocal) {
    // In local development, check relative sibling path first
    return info.localPath || info.url;
  }

  return info.url;
}

/**
 * Safely tracks custom events with Umami Analytics
 */
function trackEvent(eventName, eventData = {}) {
  if (window.umami && typeof window.umami.track === 'function') {
    try {
      window.umami.track(eventName, eventData);
    } catch (err) {
      // Silently ignore in dev/offline environments
    }
  }
}

// ==========================================================================
// 2. Core Interactive Functions (Defined BEFORE usage)
// ==========================================================================

/**
 * Switch main view between 'studio', 'blog', and 'resources'
 */
function switchMainView(viewId, isUserAction = false) {
  const validViews = ['studio', 'blog', 'resources'];
  if (!validViews.includes(viewId)) return;

  activeViewId = viewId;

  if (isUserAction) {
    trackEvent('switch-view', { view: viewId });
  }

  // 1. Toggle active content view section
  const allViews = document.querySelectorAll('.content-view');
  allViews.forEach(view => {
    if (view.id === `view-${viewId}`) {
      view.classList.add('active');
    } else {
      view.classList.remove('active');
    }
  });

  // 2. Toggle active state on sidebar navigation buttons
  const allNavItems = document.querySelectorAll('.sidebar-nav-item');
  allNavItems.forEach(item => {
    if (item.dataset.view === viewId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // 3. Update URL hash without jumping
  if (window.location.hash !== `#${viewId}`) {
    try {
      history.replaceState(null, '', `#${viewId}`);
    } catch (e) {
      window.location.hash = `#${viewId}`;
    }
  }

  // 4. Close mobile sidebar drawer if open
  closeSidebar();

  // 5. If switching to studio, ensure active tool iframe is rendered
  if (viewId === 'studio') {
    switchToolTab(activeToolId || 'knitting', false);
  } else if (viewId === 'blog') {
    loadBlogEntry(currentBlogSlug, false);
  } else if (viewId === 'resources') {
    loadResources();
  }
}

/**
 * Mobile sidebar drawer controllers
 */
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;
  if (sidebar.classList.contains('open')) {
    closeSidebar();
  } else {
    openSidebar();
  }
}

function openSidebar() {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (sidebar) sidebar.classList.add('open');
  if (backdrop) backdrop.classList.add('active');
  trackEvent('open-sidebar');
}

function closeSidebar() {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (sidebar) sidebar.classList.remove('open');
  if (backdrop) backdrop.classList.remove('active');
}

/**
 * Parse YAML-style frontmatter from markdown files
 */
function parseFrontmatter(mdText) {
  const normalized = mdText.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---')) {
    return { meta: {}, content: mdText };
  }
  const endIndex = normalized.indexOf('\n---', 3);
  if (endIndex === -1) {
    return { meta: {}, content: mdText };
  }
  const yamlBlock = normalized.substring(3, endIndex).trim();
  const content = normalized.substring(endIndex + 4).trim();

  // If js-yaml CDN library is available, use standard YAML parsing
  if (window.jsyaml && typeof window.jsyaml.load === 'function') {
    try {
      const meta = window.jsyaml.load(yamlBlock) || {};
      return { meta, content };
    } catch (e) {
      console.warn('jsyaml parsing failed, falling back to manual parser:', e);
    }
  }

  // Built-in fallback parser supporting nested lists of objects and primitives
  const meta = {};
  const lines = yamlBlock.split('\n');
  let currentKey = null;
  let currentList = null;
  let currentObj = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    // List item (e.g. "  - name: ...")
    if (trimmed.startsWith('- ') && currentKey) {
      if (!Array.isArray(meta[currentKey])) {
        meta[currentKey] = [];
      }
      currentList = meta[currentKey];
      const itemContent = trimmed.substring(2).trim();
      const colonIdx = itemContent.indexOf(':');
      if (colonIdx !== -1) {
        currentObj = {};
        const k = itemContent.substring(0, colonIdx).trim();
        const v = itemContent.substring(colonIdx + 1).trim().replace(/^['"]|['"]$/g, '');
        currentObj[k] = v;
        currentList.push(currentObj);
      } else {
        currentObj = null;
        currentList.push(itemContent.replace(/^['"]|['"]$/g, ''));
      }
      continue;
    }

    // Property of list object (e.g. "    url: ...")
    if (line.startsWith(' ') || line.startsWith('\t')) {
      if (currentObj && trimmed.includes(':')) {
        const colonIdx = trimmed.indexOf(':');
        const k = trimmed.substring(0, colonIdx).trim();
        const v = trimmed.substring(colonIdx + 1).trim().replace(/^['"]|['"]$/g, '');
        currentObj[k] = v;
        continue;
      }
    }

    // Top-level key: value
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx !== -1) {
      const key = trimmed.substring(0, colonIdx).trim();
      let val = trimmed.substring(colonIdx + 1).trim();
      currentKey = key;
      currentObj = null;

      if (!val) {
        meta[key] = [];
        continue;
      }

      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.substring(1, val.length - 1);
      } else if (val.startsWith('[') && val.endsWith(']')) {
        try {
          val = JSON.parse(val.replace(/'/g, '"'));
        } catch (e) {
          val = val.substring(1, val.length - 1).split(',').map(s => s.trim().replace(/^['"]|['"]$/g, ''));
        }
      }
      meta[key] = val;
    }
  }

  return { meta, content };
}

/**
 * Parses markdown to HTML using Marked if available, with built-in regex fallback
 */
function parseMarkdown(content) {
  if (window.marked && typeof window.marked.parse === 'function') {
    return window.marked.parse(content);
  }

  // Fallback regex markdown converter for offline/resilience
  let html = content
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/^\> (.*$)/gim, '<div class="article-callout info"><div class="callout-icon"><i class="fas fa-info-circle"></i></div><div class="callout-body">$1</div></div>')
    .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/gim, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/gim, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/```javascript([\s\S]*?)```/gim, '<div class="code-block-wrapper"><div class="code-block-header"><span class="code-lang"><i class="fas fa-code"></i> javascript</span></div><pre><code>$1</code></pre></div>')
    .replace(/```([\s\S]*?)```/gim, '<div class="code-block-wrapper"><pre><code>$1</code></pre></div>')
    .replace(/`([^`]+)`/gim, '<code>$1</code>')
    .replace(/\n\n+/g, '</p><p>');

  return `<p>${html}</p>`;
}

/**
 * Asynchronously loads all markdown files in blogFiles, extracting all properties
 * and content directly from the .md frontmatter into the in-memory catalog.
 */
async function ensureBlogCatalog() {
  if (blogCatalog.length > 0) return blogCatalog;
  if (blogCatalogPromise) return blogCatalogPromise;

  blogCatalogPromise = (async () => {
    const posts = [];
    await Promise.all(blogFiles.map(async (filePath) => {
      try {
        const mdText = await fetchMarkdownText(filePath);
        const { meta, content } = parseFrontmatter(mdText);
        const fileSlug = filePath.replace(/^.*[\\\/]/, '').replace(/\.md$/, '');
        const slug = meta.slug || fileSlug;

        posts.push({
          file: filePath,
          rawMd: mdText,
          content,
          slug,
          id: slug,
          title: meta.title || fileSlug,
          date: meta.date || '',
          readingTime: meta.readingTime || '',
          badge: meta.badge || 'Article',
          badgeIcon: meta.badgeIcon || 'fas fa-file-alt',
          author: meta.author || 'Anna (Softwear Lab)',
          avatar: meta.avatar || 'https://avatars.githubusercontent.com/u/5852683?v=4',
          tags: Array.isArray(meta.tags) ? meta.tags : [],
          excerpt: meta.excerpt || '',
          ctaTool: meta.ctaTool || 'punchcard',
          ctaText: meta.ctaText || 'Launch Tool',
          ...meta
        });
      } catch (err) {
        console.warn(`Could not load blog post from ${filePath}:`, err);
      }
    }));

    // Maintain consistent ordering defined in blogFiles
    posts.sort((a, b) => blogFiles.indexOf(a.file) - blogFiles.indexOf(b.file));
    blogCatalog = posts;

    if (!currentBlogSlug && blogCatalog.length > 0) {
      currentBlogSlug = blogCatalog[0].slug;
    }
    return blogCatalog;
  })();

  return blogCatalogPromise;
}

/**
 * Renders blog post pills in the blog navigation bar
 */
function renderBlogPills() {
  const container = document.getElementById('blog-posts-pills');
  if (!container) return;

  if (blogCatalog.length === 0) {
    container.innerHTML = '<span style="font-size:0.8rem;color:var(--text-muted);"><i class="fas fa-spinner fa-spin"></i> Loading posts...</span>';
    return;
  }

  container.innerHTML = blogCatalog.map(post => {
    const isActive = post.slug === currentBlogSlug;
    return `
      <button type="button" 
              class="blog-pill ${isActive ? 'active' : ''}" 
              data-slug="${post.slug}" 
              onclick="loadBlogEntry('${post.slug}', true)">
        <i class="${post.badgeIcon || 'fas fa-file-alt'}"></i>
        <span>${post.title}</span>
      </button>
    `;
  }).join('');
}

/**
 * Renders parsed blog post into DOM article viewport
 */
function renderBlogPost(post) {
  const viewport = document.getElementById('blog-article-viewport');
  if (!viewport || !post) return;

  const title = post.title || 'Untitled Article';
  const date = post.date || '';
  const readingTime = post.readingTime || '';
  const badge = post.badge || 'Article';
  const badgeIcon = post.badgeIcon || 'fas fa-file-alt';
  const author = post.author || 'Anna (Softwear Lab)';
  const avatar = post.avatar || 'https://avatars.githubusercontent.com/u/5852683?v=4';
  const tags = Array.isArray(post.tags) ? post.tags : [];
  const ctaTool = post.ctaTool || 'punchcard';
  const ctaText = post.ctaText || 'Launch Tool';

  const bodyHtml = parseMarkdown(post.content);
  const tagsHtml = tags.map(t => `<span class="tag-pill">#${t.replace(/^#/, '')}</span>`).join('');

  viewport.innerHTML = `
    <article class="blog-article">
      <!-- Article Header -->
      <header class="article-header">
        <div class="article-meta-tags">
          <span class="article-badge"><i class="${badgeIcon}"></i> ${badge}</span>
          <span class="article-reading-time"><i class="fas fa-clock"></i> ${readingTime}</span>
        </div>
        <h1 class="article-title">${title}</h1>
        <div class="article-author-row">
          <img src="${avatar}" alt="${author} avatar" class="author-avatar">
          <div class="author-info">
            <span class="author-name">${author}</span>
            <span class="author-date">${date} &bull; Loaded from <code>${post.file}</code></span>
          </div>
        </div>
      </header>

      <!-- Article Body -->
      <div class="article-content">
        ${bodyHtml}

        <!-- Interactive Callout / CTA -->
        <div class="article-cta-box">
          <div class="cta-content">
            <span class="cta-badge"><i class="fas fa-laptop-code"></i> Interactive Studio</span>
            <h3>Experience this tool live</h3>
            <p>Test the interactive version directly in the studio stage.</p>
          </div>
          <button type="button" class="btn btn-primary" onclick="switchMainView('studio'); switchToolTab('${ctaTool}', true);">
            <i class="${badgeIcon}"></i> ${ctaText}
          </button>
        </div>

        <div class="article-footer-tags">
          ${tagsHtml}
        </div>
      </div>
    </article>
  `;
}

/**
 * Fetch and display markdown entry from blog/*.md
 */
async function loadBlogEntry(slug, isUserAction = false) {
  const viewport = document.getElementById('blog-article-viewport');
  if (viewport && blogCatalog.length === 0) {
    viewport.innerHTML = `
      <div class="blog-loading">
        <i class="fas fa-spinner fa-spin"></i> Reading markdown entries from <code>blog/*.md</code>...
      </div>
    `;
  }

  const posts = await ensureBlogCatalog();

  if (!posts || posts.length === 0) {
    if (viewport) {
      viewport.innerHTML = `
        <div class="article-callout">
          <div class="callout-icon"><i class="fas fa-exclamation-triangle"></i></div>
          <div class="callout-body">
            <strong>Unable to load markdown files from <code>blog/*.md</code></strong><br>
            If you are opening this file locally via <code>file://</code>, modern browsers restrict local file fetch requests.
            Please run a local server (e.g. <code>python3 -m http.server</code>) or view on GitHub Pages.
          </div>
        </div>
      `;
    }
    return;
  }

  const targetSlug = slug || currentBlogSlug || posts[0].slug;
  const post = posts.find(p => p.slug === targetSlug) || posts[0];
  currentBlogSlug = post.slug;

  if (isUserAction) {
    trackEvent('read-blog-post', { slug: post.slug, title: post.title });
    try {
      history.replaceState(null, '', `#blog/${post.slug}`);
    } catch (e) {}
  }

  renderBlogPills();
  renderBlogPost(post);
}

/**
 * Extracts resource items either from parsed frontmatter items array
 * or falls back to parsing markdown link headings and tags
 */
function extractResourceItems(meta, content) {
  if (Array.isArray(meta.items) && meta.items.length > 0) {
    return meta.items;
  }
  const items = [];
  const regex = /###\s+\[([^\]]+)\]\(([^)]+)\)\s*\n([^\n`]+)(?:\n`([^`]+)`)?/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    items.push({
      name: match[1].trim(),
      url: match[2].trim(),
      desc: match[3].trim(),
      tag: match[4] ? match[4].trim() : 'Resource'
    });
  }
  return items;
}

/**
 * Asynchronously loads all markdown files in resourceFiles, extracting category
 * metadata and link items directly from resources/*.md files.
 */
async function ensureResourcesCatalog() {
  if (resourcesCatalog.length > 0) return resourcesCatalog;
  if (resourcesCatalogPromise) return resourcesCatalogPromise;

  resourcesCatalogPromise = (async () => {
    const categories = [];
    await Promise.all(resourceFiles.map(async (filePath) => {
      try {
        const mdText = await fetchMarkdownText(filePath);
        const { meta, content } = parseFrontmatter(mdText);
        const fileSlug = filePath.replace(/^.*[\\\/]/, '').replace(/\.md$/, '');
        const items = extractResourceItems(meta, content);

        categories.push({
          file: filePath,
          slug: fileSlug,
          title: meta.title || fileSlug,
          description: meta.description || '',
          icon: meta.icon || 'fas fa-bookmark',
          items: items,
          content: content
        });
      } catch (err) {
        console.warn(`Could not load resource section from ${filePath}:`, err);
      }
    }));

    // Maintain file array order
    categories.sort((a, b) => resourceFiles.indexOf(a.file) - resourceFiles.indexOf(b.file));
    resourcesCatalog = categories;
    return resourcesCatalog;
  })();

  return resourcesCatalogPromise;
}

/**
 * Renders all resource categories into #resources-grid
 */
function renderResources(categories) {
  const container = document.getElementById('resources-grid');
  if (!container) return;

  if (!categories || categories.length === 0) {
    container.innerHTML = `
      <div class="article-callout" style="grid-column: 1 / -1;">
        <div class="callout-icon"><i class="fas fa-exclamation-triangle"></i></div>
        <div class="callout-body">
          <strong>Unable to load resources from <code>resources/*.md</code></strong><br>
          If you are opening this file locally via <code>file://</code>, modern browsers restrict local file fetch requests.
          Please run a local server (e.g. <code>python3 -m http.server</code>) or view on GitHub Pages.
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = categories.map(cat => {
    const itemsHtml = cat.items.map(item => {
      const eventName = item.event || item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return `
        <li class="resource-item">
          <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="resource-link" data-umami-event="outbound-resource" data-umami-event-resource="${eventName}">
            <div class="resource-info">
              <span class="resource-name">${item.name} <i class="fas fa-external-link-alt"></i></span>
              <p class="resource-desc">${item.desc}</p>
              <span class="resource-tag">${item.tag}</span>
            </div>
          </a>
        </li>
      `;
    }).join('');

    return `
      <div class="resource-category-card">
        <div class="category-header">
          <span class="category-icon"><i class="${cat.icon}"></i></span>
          <div>
            <h2 class="category-title">${cat.title}</h2>
            <p class="category-desc">${cat.description}</p>
          </div>
        </div>
        <ul class="resource-list">
          ${itemsHtml}
        </ul>
      </div>
    `;
  }).join('');
}

/**
 * Loads and displays resource categories
 */
async function loadResources() {
  const container = document.getElementById('resources-grid');
  if (container && resourcesCatalog.length === 0) {
    container.innerHTML = `
      <div class="blog-loading" style="grid-column: 1 / -1;">
        <i class="fas fa-spinner fa-spin"></i> Reading resource entries from <code>resources/*.md</code>...
      </div>
    `;
  }
  const categories = await ensureResourcesCatalog();
  renderResources(categories);
}

/**
 * Handle browser back/forward or hash changes
 */
function handleHashChange() {
  const fullHash = window.location.hash.replace('#', '').toLowerCase();
  if (fullHash.startsWith('blog/')) {
    const slug = fullHash.replace('blog/', '');
    switchMainView('blog', false);
    loadBlogEntry(slug, false);
  } else if (fullHash === 'studio' || fullHash === 'blog' || fullHash === 'resources') {
    switchMainView(fullHash, false);
  }
}

/**
 * Switch workspace stage focus between tool tabs (with local CORS / path fallback)
 */
function switchToolTab(toolId, isUserAction = false) {
  const info = toolCatalog[toolId];
  if (!info) return;

  activeToolId = toolId;
  const targetUrl = resolveToolUrl(toolId);

  if (isUserAction) {
    trackEvent('switch-tool-tab', { tool: toolId, name: info.name });
  }

  // 1. Ensure iframe src is set for current environment
  const iframe = document.getElementById(`iframe-${toolId}`);
  if (iframe) {
    const currentSrc = iframe.getAttribute('src') || '';
    if (!currentSrc || currentSrc === 'about:blank') {
      iframe.src = targetUrl;
    }
  }

  // 2. Toggle active iframe
  const allIframes = document.querySelectorAll('.tool-iframe');
  allIframes.forEach(f => {
    if (f.id === `iframe-${toolId}`) {
      f.classList.add('active');
    } else {
      f.classList.remove('active');
    }
  });

  // 3. Toggle active tab highlight
  const allTabs = document.querySelectorAll('.tool-tab');
  allTabs.forEach(tab => {
    if (tab.id === `tab-${toolId}`) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });

  // 4. Update address bar text
  const urlDisplay = document.getElementById('workspace-url-text');
  if (urlDisplay) {
    urlDisplay.textContent = info.displayUrl;
  }

  // 5. Scroll helper for mobile viewports
  if (window.innerWidth < 768) {
    const stage = document.getElementById('workspace-stage');
    if (stage) {
      stage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
}

/**
 * Reloads current active iframe
 */
function refreshActiveIframe() {
  if (!activeToolId) return;

  trackEvent('reload-tool', { tool: activeToolId });

  const iframe = document.getElementById(`iframe-${activeToolId}`);
  if (iframe) {
    const targetUrl = resolveToolUrl(activeToolId);
    iframe.src = 'about:blank';
    setTimeout(() => {
      iframe.src = targetUrl;
    }, 150);
  }
}

/**
 * Opens active tool in a new browser tab
 */
function openActiveToolExternal() {
  const targetUrl = resolveToolUrl(activeToolId);
  if (targetUrl) {
    trackEvent('open-tool-external', { tool: activeToolId, url: targetUrl });
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  }
}

/**
 * Maximize workspace stage to fullscreen
 */
function toggleWorkspaceFullscreen() {
  const stage = document.getElementById('workspace-stage');
  const btnIcon = document.querySelector('#btn-fullscreen-iframe i');
  if (!stage) return;

  if (stage.classList.contains('fullscreen')) {
    stage.classList.remove('fullscreen');
    if (btnIcon) btnIcon.className = 'fas fa-expand';
    document.body.style.overflow = '';
    trackEvent('toggle-fullscreen', { fullscreen: false, tool: activeToolId });
  } else {
    stage.classList.add('fullscreen');
    if (btnIcon) btnIcon.className = 'fas fa-compress';
    document.body.style.overflow = 'hidden';
    trackEvent('toggle-fullscreen', { fullscreen: true, tool: activeToolId });
  }
}

// ==========================================================================
// 3. Modal Dialog Handlers
// ==========================================================================
function openAboutModal() {
  trackEvent('open-about-modal');
  const dialog = document.getElementById('about-dialog');
  if (dialog) {
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', 'true');
    }
  }
}

function closeAboutModal() {
  const dialog = document.getElementById('about-dialog');
  if (dialog) {
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  }
}

function openToolInfoModal() {
  const info = toolCatalog[activeToolId];
  if (!info) return;

  trackEvent('open-tool-info-modal', { tool: activeToolId, name: info.name });

  const dialog = document.getElementById('tool-info-dialog');
  const titleEl = document.getElementById('info-modal-title');
  const tagEl = document.getElementById('info-modal-tag');
  const descEl = document.getElementById('info-modal-desc');
  const iconEl = document.getElementById('info-modal-icon');
  const linkEl = document.getElementById('info-modal-link');

  if (titleEl) titleEl.textContent = info.name;
  if (tagEl) tagEl.textContent = info.tag;
  if (descEl) descEl.textContent = info.desc;
  if (iconEl) iconEl.innerHTML = `<i class="${info.iconClass}"></i>`;
  if (linkEl) linkEl.href = info.url;

  if (dialog) {
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', 'true');
    }
  }
}

function closeToolInfoModal() {
  const dialog = document.getElementById('tool-info-dialog');
  if (dialog) {
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  }
}

// State tracking variable for current active theme
let currentThemeState = 'dark';

/**
 * Toggle theme between dark and light modes
 */
function toggleTheme() {
  const targetTheme = currentThemeState === 'light' ? 'dark' : 'light';
  trackEvent('toggle-theme', { theme: targetTheme });
  applyTheme(targetTheme);
}

/**
 * Apply theme to html root, body, storage, and button icon
 */
function applyTheme(theme) {
  currentThemeState = theme;
  document.documentElement.setAttribute('data-theme', theme);
  if (document.body) {
    document.body.setAttribute('data-theme', theme);
  }

  try {
    localStorage.setItem('theme', theme);
  } catch (e) {
    try {
      sessionStorage.setItem('theme', theme);
    } catch (e2) {}
  }

  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (toggleBtn) {
    const icon = toggleBtn.querySelector('i');
    if (icon) {
      if (theme === 'light') {
        // Active theme is LIGHT -> Icon shows MOON (Click for Dark Theme)
        icon.className = 'fas fa-moon';
        toggleBtn.setAttribute('title', 'Switch to Dark Theme');
        toggleBtn.setAttribute('aria-label', 'Switch to Dark Theme');
      } else {
        // Active theme is DARK -> Icon shows SUN (Click for Light Theme)
        icon.className = 'fas fa-sun';
        toggleBtn.setAttribute('title', 'Switch to Light Theme');
        toggleBtn.setAttribute('aria-label', 'Switch to Light Theme');
      }
    }
  }
}

/**
 * Initialize saved or system preference theme
 */
function initTheme() {
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('theme') || sessionStorage.getItem('theme');
  } catch (e) {}

  if (savedTheme === 'light' || savedTheme === 'dark') {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    applyTheme('light');
  } else {
    applyTheme('dark');
  }
}

// Auto-initialize theme preference
initTheme();

// ==========================================================================
// 5. Global Window Exports (Immediately bound to window object)
// ==========================================================================
window.trackEvent = trackEvent;
window.toggleTheme = toggleTheme;
window.applyTheme = applyTheme;
window.switchMainView = switchMainView;
window.loadBlogEntry = loadBlogEntry;
window.switchToolTab = switchToolTab;
window.toggleSidebar = toggleSidebar;
window.openSidebar = openSidebar;
window.closeSidebar = closeSidebar;
window.refreshActiveIframe = refreshActiveIframe;
window.openActiveToolExternal = openActiveToolExternal;
window.toggleWorkspaceFullscreen = toggleWorkspaceFullscreen;
window.openAboutModal = openAboutModal;
window.closeAboutModal = closeAboutModal;
window.openToolInfoModal = openToolInfoModal;
window.closeToolInfoModal = closeToolInfoModal;
window.ensureBlogCatalog = ensureBlogCatalog;
window.loadResources = loadResources;
window.ensureResourcesCatalog = ensureResourcesCatalog;

// ==========================================================================
// 6. DOM Initialization & Event Listeners
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  // Sync current theme state with DOM elements
  applyTheme(currentThemeState);

  // Pre-load blog entries and resources from markdown frontmatter
  ensureBlogCatalog();
  ensureResourcesCatalog();

  // Bind theme toggle button
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  // Bind header about button
  const aboutBtn = document.getElementById('nav-about-btn');
  if (aboutBtn) aboutBtn.addEventListener('click', openAboutModal);

  // Bind mobile sidebar toggle & backdrop
  const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
  if (sidebarToggleBtn) sidebarToggleBtn.addEventListener('click', toggleSidebar);

  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  if (sidebarBackdrop) sidebarBackdrop.addEventListener('click', closeSidebar);

  // Bind sidebar navigation items
  const sidebarNavItems = document.querySelectorAll('.sidebar-nav-item');
  sidebarNavItems.forEach(item => {
    item.addEventListener('click', () => {
      const view = item.dataset.view;
      if (view) switchMainView(view, true);
    });
  });

  // Bind tool tabs inside Tool Studio
  const tabKnitting = document.getElementById('tab-knitting');
  if (tabKnitting) tabKnitting.addEventListener('click', () => switchToolTab('knitting', true));

  const tabPunchcard = document.getElementById('tab-punchcard');
  if (tabPunchcard) tabPunchcard.addEventListener('click', () => switchToolTab('punchcard', true));

  // Bind browser toolbar action buttons
  const infoBtn = document.getElementById('btn-info-iframe');
  if (infoBtn) infoBtn.addEventListener('click', openToolInfoModal);

  const refreshBtn = document.getElementById('btn-refresh-iframe');
  if (refreshBtn) refreshBtn.addEventListener('click', refreshActiveIframe);

  const externalBtn = document.getElementById('btn-external-iframe');
  if (externalBtn) externalBtn.addEventListener('click', openActiveToolExternal);

  const fullscreenBtn = document.getElementById('btn-fullscreen-iframe');
  if (fullscreenBtn) fullscreenBtn.addEventListener('click', toggleWorkspaceFullscreen);

  // Modal backdrop click listeners
  const aboutDialog = document.getElementById('about-dialog');
  if (aboutDialog) {
    aboutDialog.addEventListener('click', (event) => {
      const rect = aboutDialog.getBoundingClientRect();
      const isInDialog = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (!isInDialog) {
        closeAboutModal();
      }
    });
  }

  const infoDialog = document.getElementById('tool-info-dialog');
  if (infoDialog) {
    infoDialog.addEventListener('click', (event) => {
      const rect = infoDialog.getBoundingClientRect();
      const isInDialog = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (!isInDialog) {
        closeToolInfoModal();
      }
    });
  }

  // Bind browser back/forward or hash change listener
  window.addEventListener('hashchange', handleHashChange);

  // Initialize view from URL hash or default to 'studio'
  const initialHash = window.location.hash.replace('#', '').toLowerCase();
  if (initialHash.startsWith('blog/')) {
    const slug = initialHash.replace('blog/', '');
    switchMainView('blog', false);
    loadBlogEntry(slug, false);
  } else if (initialHash === 'blog' || initialHash === 'resources' || initialHash === 'studio') {
    switchMainView(initialHash, false);
  } else {
    switchMainView('studio', false);
  }

  // Pre-load active tool inside studio
  switchToolTab('knitting');
});

// Global key bindings (Escape key closes fullscreen, drawer, or modals)
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const stage = document.getElementById('workspace-stage');
    if (stage && stage.classList.contains('fullscreen')) {
      toggleWorkspaceFullscreen();
    } else {
      closeSidebar();
      closeAboutModal();
      closeToolInfoModal();
    }
  }
});



