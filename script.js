// Softwear Lab portfolio & interactive workspace script

// Inline monochrome SVG icon helpers
const SVG_ICONS = {
  sun: '<svg class="sl-icon sl-icon-md" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
  moon: '<svg class="sl-icon sl-icon-md" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  grid: '<svg class="sl-icon sl-icon-md" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>',
  scan: '<svg class="sl-icon sl-icon-md" viewBox="0 0 24 24"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="9" cy="9" r="1.25"/><circle cx="15" cy="9" r="1.25"/><circle cx="9" cy="15" r="1.25"/><circle cx="15" cy="15" r="1.25"/></svg>',
  terminal: '<svg class="sl-icon sl-icon-sm" viewBox="0 0 24 24"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  file: '<svg class="sl-icon sl-icon-sm" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  clock: '<svg class="sl-icon sl-icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  external: '<svg class="sl-icon sl-icon-sm" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  expand: '<svg class="sl-icon sl-icon-sm" viewBox="0 0 24 24"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
  compress: '<svg class="sl-icon sl-icon-sm" viewBox="0 0 24 24"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
  chip: '<svg class="sl-icon sl-icon-md" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
  bezier: '<svg class="sl-icon sl-icon-md" viewBox="0 0 24 24"><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><circle cx="12" cy="6" r="2.5"/><path d="M5 15.5C5 10.5 8 7.5 10 6.5"/><path d="M19 15.5C19 10.5 16 7.5 14 6.5"/></svg>',
  palette: '<svg class="sl-icon sl-icon-md" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0 0 20 2.5 2.5 0 0 0 2.5-2.5c0-.6-.2-1.1-.6-1.5a2 2 0 0 1 1.5-3.3H17a5 5 0 0 0 5-5c0-4.4-4.5-7.7-10-7.7z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15.5" cy="8.5" r="1"/></svg>',
  book: '<svg class="sl-icon sl-icon-md" viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  bookmark: '<svg class="sl-icon sl-icon-md" viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  studio: '<svg class="sl-icon sl-icon-sm" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
  alert: '<svg class="sl-icon sl-icon-md" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  type: '<svg class="sl-icon sl-icon-md" viewBox="0 0 24 24"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
  ruler: '<svg class="sl-icon sl-icon-md" viewBox="0 0 24 24"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>',
  swatches: '<svg class="sl-icon sl-icon-md" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>'
};

function mapFrontmatterIcon(iconName) {
  if (!iconName) return SVG_ICONS.file;
  const s = String(iconName).toLowerCase();
  if (s.includes('qrcode') || s.includes('scan')) return SVG_ICONS.scan;
  if (s.includes('terminal') || s.includes('code')) return SVG_ICONS.terminal;
  if (s.includes('microchip') || s.includes('chip')) return SVG_ICONS.chip;
  if (s.includes('bezier')) return SVG_ICONS.bezier;
  if (s.includes('palette')) return SVG_ICONS.palette;
  if (s.includes('book')) return SVG_ICONS.book;
  if (s.includes('table') || s.includes('grid')) return SVG_ICONS.grid;
  if (s.includes('bookmark')) return SVG_ICONS.bookmark;
  return SVG_ICONS.file;
}

// 1. State tracking & tool metadata mapping
let activeToolId = 'shaping';
let activeViewId = 'blog';
let currentLangState = 'en';
let pendingChartHandoff = null;
const loadedToolIframes = new Set();

const HUB_I18N = {
  en: {
    nav_blog: 'Blog',
    nav_resources: 'Resources',
    nav_about: 'About',
    drawer_tools: 'Tools',
    drawer_reading: 'Reading',
    blog_articles: 'Articles',
    blog_loading: 'Loading articles...',
    blog_studio_badge: 'Interactive Studio',
    blog_cta_default_title: 'Try this tool in the studio',
    blog_cta_default_desc: 'Launch the interactive workspace directly without leaving this page.',
    resources_badge: 'Curated Directory',
    resources_title: 'Useful <span class="accent-text">Resources</span>',
    resources_subtitle: 'A hand-picked collection of tools, documentation, open hardware projects, and research papers at the crossroads of textile craft and computer science.',
    resources_loading: 'Loading curated resources...',
    about_title: 'Giving <span class="accent-text">vintage craft</span> a second life with <span class="accent-text">digital technology</span>',
    about_desc: "Hi, I'm Anna. I love 1980s knitting machines, worn-out punchcards, and vintage pattern books—so I build open-source web tools to restore and knit from them today, by hand or on a machine. Softwear Lab is where old craft meets modern technology.",
    about_github: 'Visit GitHub',
    about_close: 'Close',
    open_standalone: 'Open standalone',
    switch_to_dark: 'Switch to Dark Theme',
    switch_to_light: 'Switch to Light Theme'
  },
  pl: {
    nav_blog: 'Blog',
    nav_resources: 'Zasoby',
    nav_about: 'O mnie',
    drawer_tools: 'Narzędzia',
    drawer_reading: 'Czytelnia',
    blog_articles: 'Artykuły',
    blog_loading: 'Ładowanie artykułów...',
    blog_studio_badge: 'Interaktywne Studio',
    blog_cta_default_title: 'Wypróbuj to narzędzie w Studio',
    blog_cta_default_desc: 'Otwórz interaktywny obszar roboczy bezpośrednio na tej stronie.',
    resources_badge: 'Katalog źródeł',
    resources_title: 'Przydatne <span class="accent-text">Zasoby</span>',
    resources_subtitle: 'Wybrany zbiór narzędzi, dokumentacji, projektów open hardware i publikacji na styku rękodzieła tekstylnego i informatyki.',
    resources_loading: 'Ładowanie zasobów...',
    about_title: 'Drugie życie <span class="accent-text">starego rzemiosła</span> dzięki <span class="accent-text">cyfrowym technologiom</span>',
    about_desc: 'Cześć, jestem Anna. Uwielbiam maszyny dziewiarskie z lat 80., wysłużone karty perforowane i dawne książki ze wzorami — dlatego piszę otwarte narzędzia webowe, które pozwalają je dziś odnawiać i przerabiać na drutach lub maszynie. Softwear Lab to miejsce, gdzie dawne rzemiosło spotyka się z nowoczesnymi technologiami.',
    about_github: 'Zobacz GitHub',
    about_close: 'Zamknij',
    open_standalone: 'Otwórz osobno',
    switch_to_dark: 'Przełącz na ciemny motyw',
    switch_to_light: 'Przełącz na jasny motyw'
  }
};

const toolCatalog = {
  knitting: {
    id: 'knitting',
    name: 'Chart Generator',
    namePl: 'Generator schematów',
    shortDesc: 'Photos to stitch charts, yarn math & KH-930 exports',
    shortDescPl: 'Zdjęcia na schematy, zużycie włóczki i eksport KH-930',
    tag: 'Design Tool',
    iconKey: 'grid',
    desc: 'Create, customize, and download grid-based patterns for knitting. Design complex colorwork or stitch charts with visual grids, custom yarn palettes, and written instructions.',
    url: 'https://softwear-lab.github.io/knitting-chart-generator/',
    localPath: '../knitting-chart-generator/index.html',
    displayUrl: 'softwear-lab.github.io/knitting-chart-generator/'
  },
  punchcard: {
    id: 'punchcard',
    name: 'Punchcard Scanner',
    namePl: 'Skaner kart perforowanych',
    shortDesc: 'Digitize punchcards, cross-stitch & filet photos to 1-bit PNG',
    shortDescPl: 'Digitalizacja kart perforowanych, haftu i siatki szydełkowej',
    tag: 'Computer Vision',
    iconKey: 'scan',
    desc: 'Scan and digitize physical knitting machine punchcards, cross-stitch charts, and crochet filet grids directly in your browser with perspective correction and manual cell editing.',
    url: 'https://softwear-lab.github.io/punchcard-scanner/',
    localPath: '../punchcard-scanner/index.html',
    displayUrl: 'softwear-lab.github.io/punchcard-scanner/'
  },
  alphabet: {
    id: 'alphabet',
    name: 'Alphabet Typesetter',
    namePl: 'Składacz alfabetów',
    shortDesc: 'Bit-exact text-to-stitch charts with Polish diacritics & KH-930 mirror',
    shortDescPl: 'Tekst na schematy 1-bit z polskimi znakami i lustrem KH-930',
    tag: 'Typesetting',
    iconKey: 'type',
    desc: 'Typeset words and multi-line phrases into bit-exact 1-bit knitting charts using built-in pixel alphabets, with Brother grid numbering, float warnings, and KH-930 mirrored PNG export.',
    url: 'https://softwear-lab.github.io/bitmap-alphabet-chart/',
    localPath: '../bitmap-alphabet-chart/index.html',
    displayUrl: 'softwear-lab.github.io/bitmap-alphabet-chart/'
  },
  shaping: {
    id: 'shaping',
    name: 'Shaping Calculator',
    namePl: 'Kalkulator wykrojów',
    shortDesc: 'Swatch gauge, tapers, short-row shoulders, socks & Brother RC schedules',
    shortDescPl: 'Próbka ściegu, skosy, ramiona, skarpety i licznik rzędów RC',
    tag: 'Calculator',
    iconKey: 'ruler',
    desc: 'Convert swatch gauge and garment measurements into Brother KH-930 / KR-850 needle counts and checkable row-by-row shaping schedules for tapers, sloped shoulders, curved armholes, and simple flat socks.',
    url: 'https://softwear-lab.github.io/garment-shaping-calc/?mode=sock',
    localPath: '../garment-shaping-calc/index.html?mode=sock',
    displayUrl: 'softwear-lab.github.io/garment-shaping-calc/'
  },
  stitches: {
    id: 'stitches',
    name: 'Stitch Library',
    namePl: 'Biblioteka ściegów',
    shortDesc: '14 KH-930 + KR-850 stitch recipes, SVG swatches, diagrams & 1-bit charts',
    shortDescPl: '14 ściegów KH-930 + KR-850: próbki SVG, schematy płyt i pliki 1-bit PNG',
    tag: 'Reference',
    iconKey: 'swatches',
    desc: 'Interactive Brother KH-930 + KR-850 stitch-structure showcase with SVG example squares, technical needle-bed diagrams, carriage settings, and downloadable 1-bit KH-930 charts.',
    url: 'https://softwear-lab.github.io/stitch-library/',
    localPath: '../stitch-library/index.html',
    displayUrl: 'softwear-lab.github.io/stitch-library/'
  }
};

// 1b. Blog files directory (supports string path or { en, pl } localized pair)
const blogFiles = [
  {
    en: 'blog/welcome-to-softwear-lab-tools.md',
    pl: 'blog/welcome-to-softwear-lab-tools.pl.md'
  }
];

let blogCatalog = [];
let currentBlogSlug = '';
let blogCatalogPromise = null;

// 1c. Useful Resources directory
const resourceFiles = [
  'resources/machine-knitting-hardware.md',
  'resources/algorithmic-textiles.md',
  'resources/pixel-art-palettes.md',
  'resources/readings-theory.md'
];

let resourcesCatalog = [];
let resourcesCatalogPromise = null;

// 1d. Embedded fallback content for offline resilience (file://) and GitHub Pages transitions
const fallbackMarkdownContent = {
  "blog/welcome-to-softwear-lab-tools.md": "---\ntitle: \"Welcome to Softwear Lab: A Quick Guide to All 5 Studio Tools\"\ndate: \"December 2026\"\nreadingTime: \"4 min read\"\nbadge: \"Studio Guide\"\nbadgeIcon: \"fas fa-table\"\nauthor: \"Anna (Softwear Lab)\"\navatar: \"https://avatars.githubusercontent.com/u/5852683?v=4\"\ntags: [\"SoftwearLab\", \"MachineKnitting\", \"BrotherKH930\", \"KnittingTools\", \"OpenSource\"]\nslug: \"welcome-to-softwear-lab-tools\"\nexcerpt: \"A brief tour of all five free, browser-based knitting tools in Softwear Lab — from garment shaping and punchcard scanning to pixel alphabets, chart generation, and KH-930 stitch recipes.\"\nctaTitle: \"Jump into the Interactive Studio\"\nctaDesc: \"Every tool runs directly in your browser with no installs, no accounts, and live EN/PL and theme sync.\"\nctaTool: \"shaping\"\nctaText: \"Open Tool Studio\"\n---\n\n> **Work in progress:** These tools are under active development and can still contain errors. If you spot a bug or see something you'd like changed, send me a DM on [Instagram (@softwear.lab)](https://instagram.com/softwear.lab) or [open an issue on GitHub](https://github.com/softwear-lab/machine-knitting-workspace/issues/new).\n\nWelcome to **Softwear Lab** — a growing suite of free, open-source browser tools built for hand knitters and vintage knitting machine makers. Everything runs locally in your browser with no installs and no accounts, shares a single **EN / PL** language and **Light / Dark** theme switch, and lets you pass patterns from one tool to the next.\n\nHere is a quick tour of all five tools available in the Studio switcher above, with a real use case for each.\n\n## 1. Garment Shaping Calculator\n\nTurn your swatch gauge and measurements into Brother needle positions (`L` / `R` of `0`) and checkable row-counter (`RC`) schedules without wrestling with spreadsheets. Includes dedicated modes for flat single-bed **Socks** (with short-row heel and toe), **Hoods / Balaclavas**, linear **Tapers** (sleeves, waist, raglan), **Short-Row Shoulders**, and **Curved Armholes & Necklines**.\n\n![Garment Shaping Calculator showing a flat single-bed EU 39–40 sock blueprint across needles L28–R28 with a checkable Brother row-counter schedule](./blog/images/shaping-calculator.png)\n*Use case: Planning a cuff-down flat single-bed sock (EU 39–40, 28×38 gauge) with needle-bed markings and a step-by-step Brother RC checklist.*\n\n[Open Garment Shaping Calculator in Studio ->](#shaping)\n\n## 2. Knitting Chart Generator\n\nConvert photos, pixel art, or scanned motifs into stitch-by-stitch knitting charts calibrated to real knit gauge proportions (since knit stitches are wider than they are tall). Supports K-Means palette reduction, dithering, Fair Isle & AYAB lace workflows, yarn usage estimates, and exports to PNG, 1-bit KH-930 bitmaps, SVG, Excel, and PDF.\n\n![Knitting Chart Generator converting a 4-color Nordic star motif into a 64×64 stitch chart with grid outlines and export options](./blog/images/chart-generator.png)\n*Use case: Turning a Nordic star motif into a 4-color, 64×64 stitch Fair Isle chart with grid outlines, yarn summary, and PNG / PDF / XLS exports.*\n\n[Open Knitting Chart Generator in Studio ->](#knitting)\n\n## 3. Punchcard Scanner\n\nRescue physical 24-stitch knitting punchcards, cross-stitch charts, and crochet filet grids directly from a photo or scan. The in-browser computer-vision pipeline automatically detects corners and grid dimensions, unwarps skewed or curved pages, lets you toggle individual cells by hand, and exports clean 1-to-1 pixel 1-bit PNGs.\n\n![Punchcard Scanner auto-detecting corners on a 24×40 vintage knitting punchcard and rendering a bit-exact 1-bit grid preview side by side](./blog/images/punchcard-scanner.png)\n*Use case: Auto-detecting a 24×40 punchcard contour from a photo, inspecting the rectified 1-bit grid side by side, and sending it straight to Chart Generator.*\n\n[Open Punchcard Scanner in Studio ->](#punchcard)\n\n## 4. Bitmap Alphabet Typesetter\n\nTypeset names, dates, labels, and multi-line phrases into bit-exact 1-bit knitting charts using **58 built-in pixel fonts** digitized from vintage needlework books (including Polish diacritics). Preview knitted gauge aspect ratios, spot long Fair Isle floats early, and export numbered Brother-style charts or horizontally mirrored KH-930 transfer bitmaps.\n\n![Bitmap Alphabet Typesetter rendering Softwear Lab in Small Script 7 on a numbered 58×25 Brother grid with Polish diacritics bar and KH-930 export](./blog/images/alphabet-typesetter.png)\n*Use case: Typesetting a two-line label (\"Softwear Lab\") in a vintage 7-row script font on a numbered 58×25 Brother grid ready for 1-bit KH-930 export.*\n\n[Open Bitmap Alphabet Typesetter in Studio ->](#alphabet)\n\n## 5. KH-930 Stitch Library\n\nA curated reference gallery of **14 stitch structures** for the **Brother KH-930** main bed and **KR-850** ribber, written with original electronics in mind. Each entry pairs a visual SVG swatch with carriage settings, needle-bed diagrams, step-by-step knitting notes, and downloadable 1-bit KH-930 pattern files.\n\n![Brother KH-930 and KR-850 Stitch Library showing SVG texture swatches for Waffle Stitch, Fisherman's Rib, English Rib, Milano, and Ottoman rib](./blog/images/stitch-library.png)\n*Use case: Browsing double-bed and single-bed stitch textures by technique, ROM pattern number, or downloadable 1-bit chart availability.*\n\n[Open KH-930 Stitch Library in Studio ->](#stitches)\n\n## How the Tools Work Together\n\nYou can use each tool standalone or chain them inside the hub:\n\n> **Example workflow:**\n> 1. Digitize a vintage card in **Punchcard Scanner** or typeset lettering in **Alphabet Typesetter**.\n> 2. Click **Open in Chart Generator** to send the 1-bit pattern straight into the chart editor for gauge previews, tiling, or multi-format export.\n> 3. Pair the motif with **Garment Shaping Calculator** to map your stitch and row counts onto a sweater, hood, or pair of socks — and browse **Stitch Library** whenever you want a new fabric texture.\n",
  "blog/welcome-to-softwear-lab-tools.pl.md": "---\ntitle: \"Witaj w Softwear Lab: krótki przewodnik po wszystkich 5 narzędziach\"\ndate: \"Grudzień 2026\"\nreadingTime: \"4 min czytania\"\nbadge: \"Przewodnik po Studio\"\nbadgeIcon: \"fas fa-table\"\nauthor: \"Anna (Softwear Lab)\"\navatar: \"https://avatars.githubusercontent.com/u/5852683?v=4\"\ntags: [\"SoftwearLab\", \"DziewiarstwoMaszynowe\", \"BrotherKH930\", \"NarzedziaDziewiarskie\", \"OpenSource\"]\nslug: \"welcome-to-softwear-lab-tools\"\nexcerpt: \"Krótki przegląd pięciu darmowych narzędzi dziewiarskich w przeglądarce — od kalkulatora wykrojów i skanera kart perforowanych po pikselowe alfabety, generator schematów i bibliotekę ściegów KH-930.\"\nctaTitle: \"Przejdź do Interaktywnego Studio\"\nctaDesc: \"Każde narzędzie działa bezpośrednio w przeglądarce — bez instalacji, bez konta, z synchronizacją języka EN/PL i motywu.\"\nctaTool: \"shaping\"\nctaText: \"Otwórz Studio narzędzi\"\n---\n\n> **Wersja rozwojowa:** Wszystkie narzędzia są w trakcie aktywnego rozwoju i mogą jeszcze zawierać błędy. Jeśli zauważysz usterkę albo masz pomysł na zmianę, napisz do mnie wiadomość na [Instagramie (@softwear.lab)](https://instagram.com/softwear.lab) lub [zgłoś issue na GitHubie](https://github.com/softwear-lab/machine-knitting-workspace/issues/new).\n\nWitaj w **Softwear Lab** — rosnącym zestawie darmowych, otwartych narzędzi w przeglądarce dla osób dziergających ręcznie oraz na starych maszynach dziewiarskich. Wszystko działa lokalnie w przeglądarce, bez instalacji i zakładania konta, korzysta ze wspólnego przełącznika języka **EN / PL** oraz motywu **jasny / ciemny**, a gotowe wzory można jednym kliknięciem przekazywać między aplikacjami.\n\nPoniżej znajdziesz krótki przegląd wszystkich pięciu narzędzi dostępnych w menu Studio u góry strony, wraz z przykładowym zastosowaniem każdego z nich.\n\n## 1. Kalkulator wykrojów\n\nPrzelicz swoją próbkę ściegu i wymiary na pozycje igieł w maszynie Brother (`L` / `R` od `0`) oraz interaktywną rozpiskę rzędów z licznikiem (`RC`) — bez walki z arkuszami kalkulacyjnymi. Zawiera dedykowane tryby dla płaskich **skarpet** na jednej płycie (z piętą i noskiem rzędami skróconymi), **kapturów / kominiarek**, prostych **skosów** (rękawy, talia, raglan), **ramion rzędami skróconymi** oraz **łuków pach i dekoltów**.\n\n![Kalkulator wykrojów pokazujący rozrysowanie płaskiej skarpety w rozmiarze EU 39–40 na igłach L28–R28 wraz z listą kroków licznika rzędów Brother RC](./blog/images/shaping-calculator.png)\n*Przykład użycia: Rozplanowanie płaskiej skarpety od ściągacza (EU 39–40, próbka 28×38) z oznaczeniem igieł i checklistą kroków dla licznika rzędów RC.*\n\n[Otwórz Kalkulator wykrojów w Studio ->](#shaping)\n\n## 2. Generator schematów\n\nZamień zdjęcia, pixel art lub zeskanowane motywy w schematy dziewiarskie dopasowane do rzeczywistych proporcji oczek (ponieważ oczka dzianiny są szersze niż wyższe). Obsługuje redukcję kolorów (K-Means i dithering), pracę z żakardem (Fair Isle) oraz koronką AYAB, szacowanie zużycia włóczki i eksport do PNG, 1-bitowych bitmap dla KH-930, SVG, Excela oraz PDF.\n\n![Generator schematów zamieniający czterokolorowy motyw gwiazdy nordyckiej w schemat 64×64 oczka z widoczną siatką i opcjami eksportu](./blog/images/chart-generator.png)\n*Przykład użycia: Zamiana motywu gwiazdy nordyckiej w czterokolorowy schemat 64×64 oczka z siatką, podsumowaniem kolorów i eksportem do PNG / PDF / XLS.*\n\n[Otwórz Generator schematów w Studio ->](#knitting)\n\n## 3. Skaner kart perforowanych\n\nOdnawiaj fizyczne 24-oczkowe karty perforowane, schematy haftu krzyżykowego i wzory siatki szydełkowej prosto ze zdjęcia lub skanu. Wbudowany algorytm wizji komputerowej automatycznie wykrywa narożniki i rozmiar siatki, prostuje przekrzywione lub wygięte strony, pozwala ręcznie poprawić pojedyncze kratki i eksportuje czyste, 1-bitowe pliki PNG (1 piksel = 1 oczko).\n\n![Skaner kart perforowanych automatycznie wykrywający narożniki starej karty 24×40 i wyświetlający obok gotową 1-bitową siatkę wzoru](./blog/images/punchcard-scanner.png)\n*Przykład użycia: Automatyczne wykrycie konturu karty 24×40 ze zdjęcia, podgląd wyprostowanej siatki 1-bit obok oryginału i wysłanie wzoru prosto do Generatora schematów.*\n\n[Otwórz Skaner kart perforowanych w Studio ->](#punchcard)\n\n## 4. Składacz alfabetów\n\nSkładaj imiona, daty, metki i wieloliniowe napisy w precyzyjne 1-bitowe schematy dziewiarskie z użyciem **58 wbudowanych czcionek pikselowych** zdigitalizowanych z dawnych książek z wzorami (w tym z polskimi znakami diakrytycznymi). Podglądaj rzeczywiste proporcje dzianiny, wcześnie wyłapuj zbyt długie przeciągnięcia nitek (floaty) i eksportuj numerowane siatki w stylu Brothera lub odbite lustrzanie bitmapy do transferu na KH-930.\n\n![Składacz alfabetów generujący napis Softwear Lab czcionką Small Script 7 na numerowanej siatce Brothera 58×25 z paskiem polskich znaków i eksportem KH-930](./blog/images/alphabet-typesetter.png)\n*Przykład użycia: Złożenie dwuliniowego napisu („Softwear Lab”) w 7-rzędowej czcionce pisanej na numerowanej siatce 58×25 gotowej do eksportu 1-bit na KH-930.*\n\n[Otwórz Składacz alfabetów w Studio ->](#alphabet)\n\n## 5. Biblioteka ściegów KH-930\n\nZbiór **14 struktur ściegów** dla maszyny **Brother KH-930** oraz dolnej płyty **KR-850**, przygotowany z myślą o oryginalnej elektronice. Każdy wpis łączy podgląd próbki w SVG z ustawieniami sanek, schematami układu igieł na płytach, instrukcją krok po kroku oraz gotowymi 1-bitowymi plikami wzorów do pobrania na KH-930.\n\n![Biblioteka ściegów Brother KH-930 i KR-850 z próbkami SVG dla ściegu waflowego, patentowego, półpatentowego, Milano oraz Ottoman](./blog/images/stitch-library.png)\n*Przykład użycia: Przeglądanie struktur jedno- i dwupłytowych według techniki, numeru wzoru z pamięci ROM lub dostępności gotowego pliku 1-bit PNG.*\n\n[Otwórz Bibliotekę ściegów w Studio ->](#stitches)\n\n## Jak narzędzia współpracują ze sobą\n\nKażdego narzędzia możesz używać osobno albo łączyć je w jeden przepływ pracy w ramach Studio:\n\n> **Przykładowy obieg pracy:**\n> 1. Zeskanuj starą kartę w **Skanerze kart perforowanych** albo złóż napis w **Składaczu alfabetów**.\n> 2. Kliknij **Otwórz w Generatorze schematów**, aby przenieść 1-bitowy wzór prosto do edytora — tam sprawdzisz proporcje próbki, powielisz raport lub wyeksportujesz plik.\n> 3. Połącz wzór z **Kalkulatorem wykrojów**, by przełożyć liczbę oczek i rzędów na sweter, kaptur lub parę skarpet — a gdy szukasz nowej faktury dzianiny, zajrzyj do **Biblioteki ściegów**.\n",
  "resources/machine-knitting-hardware.md": "---\ntitle: \"Machine Knitting & Hardware\"\ndescription: \"Open-source controllers, punchcard standards, and machine hacks.\"\nicon: \"fas fa-microchip\"\nitems:\n  - name: \"AYAB Project (All Yarns Are Beautiful)\"\n    url: \"https://ayab-knitting.com/\"\n    desc: \"Open hardware and GUI replacing vintage Brother knitting machine computers with modern microcontrollers.\"\n    tag: \"Open Hardware / Python\"\n    event: \"ayab\"\n  - name: \"Machine Knitting Etc.\"\n    url: \"http://machineknittingetc.com/\"\n    desc: \"Free service and user manual repository for vintage Brother, Silver Reed, and Studio knitting machines.\"\n    tag: \"Archive / Manuals\"\n    event: \"machine-knitting-etc\"\n  - name: \"Needles of Steel\"\n    url: \"https://www.needlesofsteel.org.uk/\"\n    desc: \"Comprehensive database of patterns, punchcard stitch grids, and mechanical maintenance techniques.\"\n    tag: \"Patterns / Reference\"\n    event: \"needles-of-steel\"\n---\n",
  "resources/algorithmic-textiles.md": "---\ntitle: \"Algorithmic Textiles & Generative Craft\"\ndescription: \"Translating programmatic geometry into stitches and fabric topologies.\"\nicon: \"fas fa-bezier-curve\"\nitems:\n  - name: \"Stitch-Maps by JC Briar\"\n    url: \"https://stitch-maps.com/\"\n    desc: \"Graphic visualizer showing how stitches distort, bend, and align in real-world knitted textiles.\"\n    tag: \"Visualization / Tool\"\n    event: \"stitch-maps\"\n  - name: \"Carnegie Mellon Textiles Lab\"\n    url: \"https://textiles-lab.github.io/\"\n    desc: \"Pioneering academic research on automated 3D knitting compilers, Knit-Script, and computational stitch simulation.\"\n    tag: \"Academic Research\"\n    event: \"cmu-textiles\"\n  - name: \"OpenKnit / Kniterate\"\n    url: \"https://www.kniterate.com/\"\n    desc: \"Open-source digital fabrication initiative bringing 3D printing workflows to industrial knitwear.\"\n    tag: \"Digital Fabrication\"\n    event: \"kniterate\"\n---\n",
  "resources/pixel-art-palettes.md": "---\ntitle: \"Pixel Art & Palette Utilities\"\ndescription: \"Color reduction, dithering, and grid editors tailored for fiber design.\"\nicon: \"fas fa-palette\"\nitems:\n  - name: \"Lospec Palette Database\"\n    url: \"https://lospec.com/palette-list\"\n    desc: \"Curated indexed color palettes, ideal for 2-color to 4-color jacquard yarn color selection.\"\n    tag: \"Color Palettes\"\n    event: \"lospec\"\n  - name: \"Dither it!\"\n    url: \"https://ditherit.com/\"\n    desc: \"Browser-based image dithering and color reduction engine applying Floyd-Steinberg and Bayer matrices.\"\n    tag: \"Image Processing\"\n    event: \"ditherit\"\n  - name: \"Piskel Sprite Editor\"\n    url: \"https://www.piskelapp.com/\"\n    desc: \"Free online pixel art and sprite animation tool useful for prototyping repeat motifs.\"\n    tag: \"Pixel Editor\"\n    event: \"piskel\"\n---\n",
  "resources/readings-theory.md": "---\ntitle: \"Readings & Textile Computing Theory\"\ndescription: \"Foundational texts connecting Jacquard weaving, Ada Lovelace, and modern computing.\"\nicon: \"fas fa-book-open\"\nitems:\n  - name: \"Zeroes + Ones: Digital Women + the New Technoculture\"\n    url: \"https://www.are.na/block/7635218\"\n    desc: \"Sadie Plant's landmark book connecting the Jacquard loom, punchcards, and computing history.\"\n    tag: \"Theory / Essay\"\n    event: \"zeroes-and-ones\"\n  - name: \"A Stitch Meshing Approach to Knitted Cloth\"\n    url: \"https://kuiwuchn.github.io/stitchmeshing/StitchMeshing.pdf\"\n    desc: \"Computer graphics paper by Yuksel, Crane, et al. modeling 3D yarn loops through splines and topology.\"\n    tag: \"ACM SIGGRAPH Paper\"\n    event: \"stitch-meshing-paper\"\n---\n"
};

function resolveAssetUrl(filePath) {
  try {
    const base = document.baseURI || window.location.href;
    return new URL(filePath, base).href;
  } catch (e) {
    return filePath;
  }
}

async function fetchMarkdownText(filePath) {
  try {
    const targetUrl = resolveAssetUrl(filePath);
    const response = await fetch(targetUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.text();
  } catch (err) {
    if (fallbackMarkdownContent && fallbackMarkdownContent[filePath]) {
      return fallbackMarkdownContent[filePath];
    }
    throw err;
  }
}

/**
 * Resolves tool URL for either embedded iframe (?embed=1) or standalone launch
 */
function resolveToolUrl(toolId, embedded = true) {
  const info = toolCatalog[toolId];
  if (!info) return '';

  const isLocal = window.location.protocol === 'file:' ||
                  window.location.hostname === 'localhost' ||
                  window.location.hostname === '127.0.0.1';

  const base = isLocal ? (info.localPath || info.url) : info.url;
  if (!embedded) return base;
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}embed=1`;
}

function trackEvent(eventName, eventData = {}) {
  if (window.umami && typeof window.umami.track === 'function') {
    try {
      window.umami.track(eventName, eventData);
    } catch (err) {}
  }
}

// ==========================================================================
// 2. View Switching & Mobile Drawer
// ==========================================================================
function getToolDisplayName(info) {
  if (!info) return '';
  return currentLangState === 'pl' ? (info.namePl || info.name) : info.name;
}

function getToolShortDesc(info) {
  if (!info) return '';
  return currentLangState === 'pl' ? (info.shortDescPl || info.shortDesc || '') : (info.shortDesc || '');
}

function syncNavActiveState() {
  const isStudio = activeViewId === 'studio';
  const activeInfo = toolCatalog[activeToolId] || toolCatalog.shaping;

  const switcher = document.getElementById('nav-tool-switcher');
  const switcherBtn = document.getElementById('tool-switcher-btn');
  const activeIconEl = document.getElementById('active-tool-icon');
  const activeNameEl = document.getElementById('active-tool-name');
  const standaloneLink = document.getElementById('active-tool-standalone');

  if (switcher) switcher.classList.toggle('active', isStudio);
  if (switcherBtn) switcherBtn.classList.toggle('active', isStudio);
  if (activeInfo) {
    if (activeIconEl) activeIconEl.innerHTML = SVG_ICONS[activeInfo.iconKey] || SVG_ICONS.grid;
    if (activeNameEl) activeNameEl.textContent = getToolDisplayName(activeInfo);
    if (standaloneLink) {
      standaloneLink.href = resolveToolUrl(activeInfo.id, false);
      const t = HUB_I18N[currentLangState] || HUB_I18N.en;
      standaloneLink.title = `${t.open_standalone}: ${getToolDisplayName(activeInfo)}`;
      standaloneLink.setAttribute('aria-label', `${t.open_standalone}: ${getToolDisplayName(activeInfo)}`);
    }
  }

  document.querySelectorAll('.nav-tab[data-view], .drawer-nav-item').forEach(item => {
    const view = item.dataset.view;
    const tool = item.dataset.tool;
    const isActive = tool
      ? (isStudio && activeToolId === tool)
      : (activeViewId === view);
    item.classList.toggle('active', isActive);
  });

  document.querySelectorAll('.tool-menu-row').forEach(row => {
    row.classList.toggle('active', isStudio && row.dataset.tool === activeToolId);
  });
}

function updateUrlHash(targetHash) {
  if (!targetHash) return;
  const full = targetHash.startsWith('#') ? targetHash : `#${targetHash}`;
  if (window.location.hash !== full) {
    try {
      history.replaceState(null, '', full);
    } catch (e) {
      window.location.hash = full;
    }
  }
}

function switchMainView(viewId, isUserAction = false) {
  const validViews = ['studio', 'blog', 'resources'];
  if (!validViews.includes(viewId)) return;

  activeViewId = viewId;

  if (isUserAction) {
    trackEvent('switch-view', { view: viewId });
  }

  document.querySelectorAll('.content-view').forEach(view => {
    view.classList.toggle('active', view.id === `view-${viewId}`);
  });

  syncNavActiveState();

  if (viewId === 'studio') {
    switchToolTab(activeToolId || 'shaping', false);
  } else {
    if ((isUserAction || window.location.hash) &&
        !(viewId === 'blog' && window.location.hash.startsWith('#blog/'))) {
      updateUrlHash(viewId);
    }
    if (viewId === 'blog') {
      loadBlogEntry(currentBlogSlug, false);
    } else if (viewId === 'resources') {
      loadResources();
    }
  }

  closeSidebar();
}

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
  const btn = document.getElementById('mobile-menu-btn');
  if (sidebar) sidebar.classList.add('open');
  if (backdrop) backdrop.classList.add('active');
  if (btn) btn.setAttribute('aria-expanded', 'true');
  trackEvent('open-sidebar');
}

function closeSidebar() {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const btn = document.getElementById('mobile-menu-btn');
  if (sidebar) sidebar.classList.remove('open');
  if (backdrop) backdrop.classList.remove('active');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

// ==========================================================================
// 3. Markdown & Frontmatter Parsing (with Math rendering)
// ==========================================================================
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

  if (window.jsyaml && typeof window.jsyaml.load === 'function') {
    try {
      const meta = window.jsyaml.load(yamlBlock) || {};
      return { meta, content };
    } catch (e) {
      console.warn('jsyaml parsing failed, falling back to manual parser:', e);
    }
  }

  const meta = {};
  const lines = yamlBlock.split('\n');
  let currentKey = null;
  let currentObj = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    if (trimmed.startsWith('- ') && currentKey) {
      if (!Array.isArray(meta[currentKey])) meta[currentKey] = [];
      const itemContent = trimmed.substring(2).trim();
      const colonIdx = itemContent.indexOf(':');
      if (colonIdx !== -1) {
        currentObj = {};
        currentObj[itemContent.substring(0, colonIdx).trim()] = itemContent.substring(colonIdx + 1).trim().replace(/^['"]|['"]$/g, '');
        meta[currentKey].push(currentObj);
      } else {
        currentObj = null;
        meta[currentKey].push(itemContent.replace(/^['"]|['"]$/g, ''));
      }
      continue;
    }

    if ((line.startsWith(' ') || line.startsWith('\t')) && currentObj && trimmed.includes(':')) {
      const colonIdx = trimmed.indexOf(':');
      currentObj[trimmed.substring(0, colonIdx).trim()] = trimmed.substring(colonIdx + 1).trim().replace(/^['"]|['"]$/g, '');
      continue;
    }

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

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeUrl(url, fallback = '#') {
  try {
    const parsed = new URL(String(url ?? ''), window.location.href);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
  } catch (e) {}
  return fallback;
}

function sanitizeRenderedHtml(html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  tpl.content.querySelectorAll('script, iframe, object, embed, style, svg, math, form, base, meta, link').forEach(el => el.remove());
  tpl.content.querySelectorAll('*').forEach(el => {
    Array.from(el.attributes).forEach(attr => {
      const name = attr.name.toLowerCase();
      const val = attr.value.replace(/[\u0000-\u0020]+/g, '').toLowerCase();
      if (name.startsWith('on') || name === 'srcdoc') {
        el.removeAttribute(attr.name);
        return;
      }
      if (name === 'href' || name === 'src' || name === 'xlink:href' || name === 'action' || name === 'formaction') {
        if (val && !val.startsWith('#') && !val.startsWith('/') && !val.startsWith('./') && !val.startsWith('../') &&
            !val.startsWith('https://') && !val.startsWith('http://') && !val.startsWith('mailto:')) {
          el.removeAttribute(attr.name);
        }
      }
    });
  });
  return tpl.innerHTML;
}

function parseMarkdown(content) {
  if (window.marked && typeof window.marked.parse === 'function') {
    return sanitizeRenderedHtml(window.marked.parse(content));
  }
  const html = escapeHtml(content)
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/gim, '<em>$1</em>')
    .replace(/```[\w]*([\s\S]*?)```/gim, '<pre><code>$1</code></pre>')
    .replace(/`([^`]+)`/gim, '<code>$1</code>')
    .replace(/\n\n+/g, '</p><p>');
  return sanitizeRenderedHtml(`<p>${html}</p>`);
}

function renderMathInContainer(el) {
  if (!el) return;
  if (typeof window.renderMathInElement === 'function') {
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    } catch (e) {}
  }
}

// ==========================================================================
// 4. Blog Catalog & Rendering
// ==========================================================================
async function loadBlogVariant(filePath) {
  const mdText = await fetchMarkdownText(filePath);
  const { meta, content } = parseFrontmatter(mdText);
  const fileSlug = filePath.replace(/^.*[\\\/]/, '').replace(/(?:\.pl)?\.md$/, '');
  const slug = meta.slug || fileSlug;

  return {
    file: filePath,
    rawMd: mdText,
    content,
    slug,
    id: slug,
    title: meta.title || fileSlug,
    date: meta.date || '',
    readingTime: meta.readingTime || '',
    badge: meta.badge || 'Article',
    badgeIcon: meta.badgeIcon || '',
    author: meta.author || 'Anna (Softwear Lab)',
    avatar: meta.avatar || 'https://avatars.githubusercontent.com/u/5852683?v=4',
    tags: Array.isArray(meta.tags) ? meta.tags : [],
    excerpt: meta.excerpt || '',
    ctaTool: meta.ctaTool || 'shaping',
    ctaText: meta.ctaText || 'Launch Tool',
    ...meta
  };
}

function getLocalizedBlogPost(entry, lang = currentLangState) {
  if (!entry) return null;
  if (entry.variants) {
    return entry.variants[lang] || entry.variants.en || Object.values(entry.variants)[0] || null;
  }
  return entry;
}

async function ensureBlogCatalog() {
  if (blogCatalog.length > 0) return blogCatalog;
  if (blogCatalogPromise) return blogCatalogPromise;

  blogCatalogPromise = (async () => {
    const posts = [];
    await Promise.all(blogFiles.map(async (entryDef, orderIndex) => {
      const filesByLang = typeof entryDef === 'string' ? { en: entryDef } : entryDef;
      const variants = {};

      await Promise.all(Object.entries(filesByLang).map(async ([lang, filePath]) => {
        if (!filePath) return;
        try {
          variants[lang] = await loadBlogVariant(filePath);
        } catch (err) {
          console.warn(`Could not load blog post (${lang}) from ${filePath}:`, err);
        }
      }));

      const primary = variants.en || Object.values(variants)[0];
      if (!primary) return;

      posts.push({
        orderIndex,
        slug: primary.slug,
        id: primary.slug,
        variants
      });
    }));

    posts.sort((a, b) => a.orderIndex - b.orderIndex);
    blogCatalog = posts;
    if (!currentBlogSlug && blogCatalog.length > 0) {
      currentBlogSlug = blogCatalog[0].slug;
    }
    return blogCatalog;
  })();

  return blogCatalogPromise;
}

function renderBlogPills() {
  const container = document.getElementById('blog-posts-pills');
  if (!container) return;
  const t = HUB_I18N[currentLangState] || HUB_I18N.en;

  if (blogCatalog.length === 0) {
    container.innerHTML = `<span style="font-size:0.78rem;color:var(--sl-text-muted);">${escapeHtml(t.blog_loading)}</span>`;
    return;
  }

  container.innerHTML = blogCatalog.map(entry => {
    const post = getLocalizedBlogPost(entry);
    if (!post) return '';
    const isActive = entry.slug === currentBlogSlug;
    return `
      <button type="button"
              class="blog-pill ${isActive ? 'active' : ''}"
              data-slug="${escapeHtml(entry.slug)}">
        ${mapFrontmatterIcon(post.badgeIcon)}
        <span>${escapeHtml(post.title)}</span>
      </button>
    `;
  }).join('');

  container.querySelectorAll('.blog-pill').forEach(btn => {
    btn.addEventListener('click', () => loadBlogEntry(btn.dataset.slug, true));
  });
}

function renderBlogPost(entry) {
  const viewport = document.getElementById('blog-article-viewport');
  const post = getLocalizedBlogPost(entry);
  if (!viewport || !post) return;

  const t = HUB_I18N[currentLangState] || HUB_I18N.en;
  const bodyHtml = parseMarkdown(post.content);
  const tagsHtml = (Array.isArray(post.tags) ? post.tags : [])
    .map(tag => `<span class="tag-pill">#${escapeHtml(String(tag).replace(/^#/, ''))}</span>`).join('');
  const badgeIconSvg = mapFrontmatterIcon(post.badgeIcon);
  const safeAvatar = escapeHtml(sanitizeUrl(post.avatar, 'https://avatars.githubusercontent.com/u/5852683?v=4'));

  viewport.innerHTML = `
    <article class="blog-article">
      <header class="article-header">
        <div class="article-meta-tags">
          <span class="article-badge">${badgeIconSvg} ${escapeHtml(post.badge || 'Article')}</span>
          ${post.readingTime ? `<span class="article-reading-time">${SVG_ICONS.clock} ${escapeHtml(post.readingTime)}</span>` : ''}
        </div>
        <h1 class="article-title">${escapeHtml(post.title || 'Untitled Article')}</h1>
        <div class="article-author-row">
          <img src="${safeAvatar}" alt="${escapeHtml(post.author)} avatar" class="author-avatar" width="40" height="40" loading="lazy" decoding="async">
          <div class="author-info">
            <span class="author-name">${escapeHtml(post.author)}</span>
            <span class="author-date">${escapeHtml(post.date)}</span>
          </div>
        </div>
      </header>

      <div class="article-content">
        ${bodyHtml}

        <div class="article-cta-box">
          <div class="cta-content">
            <span class="cta-badge">${SVG_ICONS.studio} ${escapeHtml(t.blog_studio_badge)}</span>
            <h3>${escapeHtml(post.ctaTitle || t.blog_cta_default_title)}</h3>
            <p>${escapeHtml(post.ctaDesc || t.blog_cta_default_desc)}</p>
          </div>
          <button type="button" class="btn btn-primary blog-cta-btn" data-cta-tool="${escapeHtml(post.ctaTool)}">
            ${badgeIconSvg} ${escapeHtml(post.ctaText)}
          </button>
        </div>

        <div class="article-footer-tags">
          ${tagsHtml}
        </div>
      </div>
    </article>
  `;

  const ctaBtn = viewport.querySelector('.blog-cta-btn');
  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => { switchMainView('studio'); switchToolTab(ctaBtn.dataset.ctaTool, true); });
  }

  renderMathInContainer(viewport);
}

async function loadBlogEntry(slug, isUserAction = false) {
  const viewport = document.getElementById('blog-article-viewport');
  const t = HUB_I18N[currentLangState] || HUB_I18N.en;
  if (viewport && blogCatalog.length === 0) {
    viewport.innerHTML = `<div class="view-loading"><span class="spinner-inline"></span> ${escapeHtml(t.blog_loading)}</div>`;
  }

  const posts = await ensureBlogCatalog();
  if (!posts || posts.length === 0) {
    if (viewport) {
      viewport.innerHTML = `
        <div class="article-callout">
          <div class="callout-icon">${SVG_ICONS.alert}</div>
          <div class="callout-body">
            <strong>Unable to load articles right now.</strong><br>
            If viewing locally via <code>file://</code>, start a local HTTP server (e.g. <code>python3 -m http.server</code>).
          </div>
        </div>
      `;
    }
    return;
  }

  const targetSlug = slug || currentBlogSlug || posts[0].slug;
  const entry = posts.find(p => p.slug === targetSlug) || posts[0];
  const localized = getLocalizedBlogPost(entry);
  currentBlogSlug = entry.slug;

  if (isUserAction) {
    trackEvent('read-blog-post', { slug: entry.slug, title: localized ? localized.title : entry.slug, lang: currentLangState });
    try {
      history.replaceState(null, '', `#blog/${entry.slug}`);
    } catch (e) {}
  }

  renderBlogPills();
  renderBlogPost(entry);
}

// ==========================================================================
// 5. Resources Catalog & Rendering
// ==========================================================================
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
        categories.push({
          file: filePath,
          slug: fileSlug,
          title: meta.title || fileSlug,
          description: meta.description || '',
          icon: meta.icon || '',
          items: extractResourceItems(meta, content)
        });
      } catch (err) {
        console.warn(`Could not load resource section from ${filePath}:`, err);
      }
    }));

    categories.sort((a, b) => resourceFiles.indexOf(a.file) - resourceFiles.indexOf(b.file));
    resourcesCatalog = categories;
    return resourcesCatalog;
  })();

  return resourcesCatalogPromise;
}

function renderResources(categories) {
  const container = document.getElementById('resources-grid');
  if (!container) return;

  if (!categories || categories.length === 0) {
    container.innerHTML = `
      <div class="article-callout" style="grid-column: 1 / -1;">
        <div class="callout-icon">${SVG_ICONS.alert}</div>
        <div class="callout-body">
          <strong>Unable to load resources right now.</strong>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = categories.map(cat => {
    const itemsHtml = cat.items.map(item => {
      const eventName = item.event || item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const safeUrl = escapeHtml(sanitizeUrl(item.url));
      return `
        <li class="resource-item">
          <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="resource-link" data-umami-event="outbound-resource" data-umami-event-resource="${escapeHtml(eventName)}">
            <div class="resource-info">
              <span class="resource-name">${escapeHtml(item.name)} ${SVG_ICONS.external}</span>
              <p class="resource-desc">${escapeHtml(item.desc)}</p>
              <span class="resource-tag">${escapeHtml(item.tag)}</span>
            </div>
          </a>
        </li>
      `;
    }).join('');

    return `
      <div class="resource-category-card">
        <div class="category-header">
          <span class="category-icon">${mapFrontmatterIcon(cat.icon)}</span>
          <div>
            <h2 class="category-title">${escapeHtml(cat.title)}</h2>
            <p class="category-desc">${escapeHtml(cat.description)}</p>
          </div>
        </div>
        <ul class="resource-list">
          ${itemsHtml}
        </ul>
      </div>
    `;
  }).join('');
}

async function loadResources() {
  const container = document.getElementById('resources-grid');
  if (container && resourcesCatalog.length === 0) {
    container.innerHTML = '<div class="view-loading"><span class="spinner-inline"></span> Loading curated resources...</div>';
  }
  const categories = await ensureResourcesCatalog();
  renderResources(categories);
}

// ==========================================================================
// 6. Tool Studio Controls, Tool Switcher Dropdown & Cross-Tool Handoff
// ==========================================================================
function closeToolSwitcherMenu() {
  const switcher = document.getElementById('nav-tool-switcher');
  const btn = document.getElementById('tool-switcher-btn');
  const menu = document.getElementById('tool-switcher-menu');
  if (switcher) switcher.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
  if (menu) menu.classList.add('hidden');
}

function openToolSwitcherMenu() {
  const switcher = document.getElementById('nav-tool-switcher');
  const btn = document.getElementById('tool-switcher-btn');
  const menu = document.getElementById('tool-switcher-menu');
  if (switcher) switcher.classList.add('open');
  if (btn) btn.setAttribute('aria-expanded', 'true');
  if (menu) menu.classList.remove('hidden');
}

function toggleToolSwitcherMenu() {
  const menu = document.getElementById('tool-switcher-menu');
  if (!menu) return;
  if (menu.classList.contains('hidden')) openToolSwitcherMenu();
  else closeToolSwitcherMenu();
}

function renderToolNavigation() {
  const menu = document.getElementById('tool-switcher-menu');
  const drawerNav = document.getElementById('drawer-tools-nav');
  const t = HUB_I18N[currentLangState] || HUB_I18N.en;
  const tools = Object.values(toolCatalog);

  if (menu) {
    menu.innerHTML = tools.map(info => {
      const isMatch = activeViewId === 'studio' && activeToolId === info.id;
      const label = getToolDisplayName(info);
      const desc = getToolShortDesc(info);
      const extUrl = resolveToolUrl(info.id, false);
      const iconSvg = SVG_ICONS[info.iconKey] || SVG_ICONS.grid;
      return `
        <div class="tool-menu-row ${isMatch ? 'active' : ''}" data-tool="${info.id}">
          <button type="button" class="tool-menu-item" role="menuitem" id="menu-tool-${info.id}" data-tool="${info.id}">
            <span class="tool-menu-icon">${iconSvg}</span>
            <span class="tool-menu-copy">
              <span class="tool-menu-title">${label}</span>
              <span class="tool-menu-desc">${desc}</span>
            </span>
          </button>
          <a href="${extUrl}" target="_blank" rel="noopener noreferrer" class="tool-menu-ext" title="${t.open_standalone}" aria-label="${t.open_standalone}: ${label}" data-tool="${info.id}">
            ${SVG_ICONS.external}
          </a>
        </div>`;
    }).join('');

    menu.querySelectorAll('.tool-menu-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const toolId = btn.dataset.tool;
        closeToolSwitcherMenu();
        if (toolId) switchToolTab(toolId, true);
      });
    });
  }

  if (drawerNav) {
    drawerNav.innerHTML = tools.map(info => {
      const isMatch = activeViewId === 'studio' && activeToolId === info.id;
      const label = getToolDisplayName(info);
      const extUrl = resolveToolUrl(info.id, false);
      const iconSvg = SVG_ICONS[info.iconKey] || SVG_ICONS.grid;
      return `
        <div class="drawer-tool-row">
          <button type="button" class="drawer-nav-item ${isMatch ? 'active' : ''}" data-view="studio" data-tool="${info.id}">
            ${iconSvg}
            <span>${label}</span>
          </button>
          <a href="${extUrl}" target="_blank" rel="noopener noreferrer" class="drawer-standalone-btn" data-tool="${info.id}" title="${t.open_standalone}" aria-label="${t.open_standalone}: ${label}">
            ${SVG_ICONS.external}
          </a>
        </div>`;
    }).join('');

    drawerNav.querySelectorAll('.drawer-nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const toolId = btn.dataset.tool;
        if (toolId) switchToolTab(toolId, true);
      });
    });
  }
}

function flushPendingChartHandoff() {
  if (!pendingChartHandoff) return;
  const iframe = document.getElementById('iframe-knitting');
  if (!iframe || !iframe.contentWindow || !loadedToolIframes.has('knitting')) return;
  const payload = pendingChartHandoff;
  pendingChartHandoff = null;
  try {
    iframe.contentWindow.postMessage({
      type: 'load-external-image',
      dataUrl: payload.dataUrl,
      filename: payload.filename || 'scanned-pattern.png',
      cols: payload.cols || null,
      rows: payload.rows || null,
      preferOriginal: Boolean(payload.preferOriginal)
    }, getIframeTargetOrigin(iframe));
  } catch (e) {}
}

function getIframeTargetOrigin(iframe) {
  try {
    const src = iframe && iframe.getAttribute('src');
    if (!src || src === 'about:blank') return window.location.origin;
    const origin = new URL(src, window.location.href).origin;
    return origin === 'null' ? '*' : origin;
  } catch (e) {
    return window.location.origin;
  }
}

function isTrustedMessageOrigin(origin) {
  if (origin === 'https://softwear-lab.github.io') return true;
  if (window.location.origin && window.location.origin !== 'null' && origin === window.location.origin) return true;
  if (window.location.protocol === 'file:' && origin === 'null') return true;
  const isLocal = window.location.protocol === 'file:' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';
  return isLocal && /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin);
}

function handleOpenInChartGenerator(payload) {
  if (!payload || !payload.dataUrl) return;
  pendingChartHandoff = payload;
  switchToolTab('knitting', true);
  if (loadedToolIframes.has('knitting')) {
    flushPendingChartHandoff();
  }
}

function switchToolTab(toolId, isUserAction = false) {
  const info = toolCatalog[toolId];
  if (!info) return;

  activeToolId = toolId;
  activeViewId = 'studio';

  document.querySelectorAll('.content-view').forEach(view => {
    view.classList.toggle('active', view.id === 'view-studio');
  });

  const targetUrl = resolveToolUrl(toolId, true);

  if (isUserAction) {
    trackEvent('switch-tool-tab', { tool: toolId, name: info.name });
  }

  const iframe = document.getElementById(`iframe-${toolId}`);
  if (iframe) {
    const currentSrc = iframe.getAttribute('src') || '';
    if (!currentSrc || currentSrc === 'about:blank') {
      iframe.src = targetUrl;
    }
  }

  document.querySelectorAll('.tool-iframe').forEach(f => {
    f.classList.toggle('active', f.id === `iframe-${toolId}`);
  });

  syncNavActiveState();
  updateUrlHash(toolId);
  closeToolSwitcherMenu();
  closeSidebar();
}

function openActiveToolExternal() {
  const targetUrl = resolveToolUrl(activeToolId, false);
  if (targetUrl) {
    trackEvent('open-tool-external', { tool: activeToolId, url: targetUrl });
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  }
}

// ==========================================================================
// 7. Modals
// ==========================================================================
function openAboutModal() {
  trackEvent('open-about-modal');
  const dialog = document.getElementById('about-dialog');
  if (dialog) {
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', 'true');
  }
}

function closeAboutModal() {
  const dialog = document.getElementById('about-dialog');
  if (dialog) {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }
}

// ==========================================================================
// 8. Theme & Language Management (Bidirectional Iframe Sync)
// ==========================================================================
let currentThemeState = 'dark';

function broadcastToIframes(message) {
  document.querySelectorAll('.tool-iframe').forEach(iframe => {
    try {
      if (iframe.contentWindow) {
        iframe.contentWindow.postMessage(message, getIframeTargetOrigin(iframe));
      }
    } catch (e) {}
  });
}

function broadcastThemeToIframes(theme) {
  broadcastToIframes({ type: 'theme-change', theme });
}

function broadcastLanguageToIframes(lang) {
  broadcastToIframes({ type: 'lang-change', lang });
}

function toggleTheme() {
  const targetTheme = currentThemeState === 'light' ? 'dark' : 'light';
  trackEvent('toggle-theme', { theme: targetTheme });
  applyTheme(targetTheme, true);
}

function applyTheme(theme, broadcast = true) {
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
  const t = HUB_I18N[currentLangState] || HUB_I18N.en;
  if (toggleBtn) {
    if (theme === 'light') {
      toggleBtn.innerHTML = SVG_ICONS.moon;
      toggleBtn.setAttribute('title', t.switch_to_dark);
      toggleBtn.setAttribute('aria-label', t.switch_to_dark);
    } else {
      toggleBtn.innerHTML = SVG_ICONS.sun;
      toggleBtn.setAttribute('title', t.switch_to_light);
      toggleBtn.setAttribute('aria-label', t.switch_to_light);
    }
  }

  if (broadcast) {
    broadcastThemeToIframes(theme);
  }
}

function initTheme() {
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('theme') || sessionStorage.getItem('theme');
  } catch (e) {}

  if (savedTheme === 'light' || savedTheme === 'dark') {
    applyTheme(savedTheme, false);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    applyTheme('light', false);
  } else {
    applyTheme('dark', false);
  }
}

function applyLanguage(lang, broadcast = true) {
  const normalized = lang === 'pl' ? 'pl' : 'en';
  currentLangState = normalized;
  document.documentElement.setAttribute('lang', normalized);

  try {
    localStorage.setItem('softwear-lang', normalized);
    localStorage.setItem('knitting-chart-lang', normalized);
  } catch (e) {}

  const dict = HUB_I18N[normalized] || HUB_I18N.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (key && dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  const langLabel = document.getElementById('lang-toggle-label');
  if (langLabel) langLabel.textContent = normalized.toUpperCase();

  renderToolNavigation();
  syncNavActiveState();
  applyTheme(currentThemeState, false);

  if (blogCatalog.length > 0) {
    renderBlogPills();
    const activeEntry = blogCatalog.find(p => p.slug === currentBlogSlug) || blogCatalog[0];
    if (activeEntry) renderBlogPost(activeEntry);
  }

  if (broadcast) {
    broadcastLanguageToIframes(normalized);
  }
}

function toggleLanguage() {
  const next = currentLangState === 'en' ? 'pl' : 'en';
  trackEvent('toggle-language', { lang: next });
  applyLanguage(next, true);
}

function initLanguage() {
  let savedLang = null;
  try {
    savedLang = localStorage.getItem('softwear-lang') || localStorage.getItem('knitting-chart-lang');
  } catch (e) {}
  currentLangState = savedLang === 'pl' ? 'pl' : 'en';
}

initTheme();
initLanguage();

// Receive theme sync, language sync, and cross-tool handoff messages from embedded tools
window.addEventListener('message', (event) => {
  if (!isTrustedMessageOrigin(event.origin)) return;
  if (!event.data || typeof event.data !== 'object') return;
  if (event.data.type === 'theme-change' &&
      (event.data.theme === 'light' || event.data.theme === 'dark')) {
    if (event.data.theme !== currentThemeState) {
      applyTheme(event.data.theme, true);
    }
  } else if (event.data.type === 'lang-change' &&
             (event.data.lang === 'en' || event.data.lang === 'pl')) {
    if (event.data.lang !== currentLangState) {
      applyLanguage(event.data.lang, true);
    }
  } else if (event.data.type === 'open-in-chart-generator') {
    handleOpenInChartGenerator(event.data);
  }
});

// ==========================================================================
// 9. Hash Routing & Global Exports
// ==========================================================================
function applyRouteFromHash(hashStr) {
  const fullHash = (hashStr || '').replace('#', '').toLowerCase();
  if (fullHash.startsWith('blog/')) {
    const slug = fullHash.replace('blog/', '');
    switchMainView('blog', false);
    loadBlogEntry(slug, false);
  } else if (toolCatalog[fullHash]) {
    switchToolTab(fullHash, false);
  } else if (fullHash === 'blog' || fullHash === 'resources' || fullHash === 'studio') {
    switchMainView(fullHash, false);
  } else {
    switchMainView('blog', false);
  }
}

function handleHashChange() {
  applyRouteFromHash(window.location.hash);
}

window.trackEvent = trackEvent;
window.toggleTheme = toggleTheme;
window.applyTheme = applyTheme;
window.toggleLanguage = toggleLanguage;
window.applyLanguage = applyLanguage;
window.switchMainView = switchMainView;
window.loadBlogEntry = loadBlogEntry;
window.switchToolTab = switchToolTab;
window.toggleSidebar = toggleSidebar;
window.openSidebar = openSidebar;
window.closeSidebar = closeSidebar;
window.openActiveToolExternal = openActiveToolExternal;
window.openAboutModal = openAboutModal;
window.closeAboutModal = closeAboutModal;

// ==========================================================================
// 10. DOM Initialization
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLangState, false);
  applyTheme(currentThemeState, false);

  ensureBlogCatalog();
  ensureResourcesCatalog();

  const toolSwitcherBtn = document.getElementById('tool-switcher-btn');
  if (toolSwitcherBtn) {
    toolSwitcherBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleToolSwitcherMenu();
    });
  }

  document.addEventListener('click', (e) => {
    const switcher = document.getElementById('nav-tool-switcher');
    if (switcher && !switcher.contains(e.target)) {
      closeToolSwitcherMenu();
    }
  });

  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  const langBtn = document.getElementById('lang-toggle-btn');
  if (langBtn) langBtn.addEventListener('click', toggleLanguage);

  const aboutBtn = document.getElementById('nav-about-btn');
  if (aboutBtn) aboutBtn.addEventListener('click', openAboutModal);

  const aboutCloseIconBtn = document.getElementById('about-close-icon-btn');
  if (aboutCloseIconBtn) aboutCloseIconBtn.addEventListener('click', closeAboutModal);

  const aboutCloseBtn = document.getElementById('about-close-btn');
  if (aboutCloseBtn) aboutCloseBtn.addEventListener('click', closeAboutModal);

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleSidebar);

  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  if (sidebarBackdrop) sidebarBackdrop.addEventListener('click', closeSidebar);

  document.querySelectorAll('.nav-tab[data-view], .drawer-nav-item[data-view]').forEach(item => {
    item.addEventListener('click', () => {
      closeToolSwitcherMenu();
      const view = item.dataset.view;
      if (view) switchMainView(view, true);
    });
  });

  // Sync theme, language, and queued handoffs to iframes as soon as they finish loading
  document.querySelectorAll('.tool-iframe').forEach(iframe => {
    iframe.addEventListener('load', () => {
      const toolId = iframe.id.replace('iframe-', '');
      const src = iframe.getAttribute('src') || '';
      if (src && src !== 'about:blank') {
        loadedToolIframes.add(toolId);
      }
      try {
        if (iframe.contentWindow) {
          const targetOrigin = getIframeTargetOrigin(iframe);
          iframe.contentWindow.postMessage({ type: 'theme-change', theme: currentThemeState }, targetOrigin);
          iframe.contentWindow.postMessage({ type: 'lang-change', lang: currentLangState }, targetOrigin);
        }
      } catch (e) {}
      if (toolId === 'knitting') {
        setTimeout(flushPendingChartHandoff, 120);
      }
    });
  });

  // Backdrop click dismissal for About dialog
  const aboutDialog = document.getElementById('about-dialog');
  if (aboutDialog) {
    aboutDialog.addEventListener('click', (event) => {
      const rect = aboutDialog.getBoundingClientRect();
      const inside = rect.top <= event.clientY && event.clientY <= rect.top + rect.height &&
                     rect.left <= event.clientX && event.clientX <= rect.left + rect.width;
      if (!inside) {
        closeAboutModal();
      }
    });
  }

  window.addEventListener('hashchange', handleHashChange);
  applyRouteFromHash(window.location.hash);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeToolSwitcherMenu();
    closeSidebar();
    closeAboutModal();
  }
});
