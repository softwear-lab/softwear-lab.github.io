// Softwear Lab portfolio & interactive workspace script

// 1. State tracking & tool metadata mapping
let activeToolId = 'knitting';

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
window.switchToolTab = switchToolTab;
window.refreshActiveIframe = refreshActiveIframe;
window.openActiveToolExternal = openActiveToolExternal;
window.toggleWorkspaceFullscreen = toggleWorkspaceFullscreen;
window.openAboutModal = openAboutModal;
window.closeAboutModal = closeAboutModal;
window.openToolInfoModal = openToolInfoModal;
window.closeToolInfoModal = closeToolInfoModal;

// ==========================================================================
// 6. DOM Initialization & Event Listeners
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  // Sync current theme state with DOM elements
  applyTheme(currentThemeState);

  // Bind theme toggle button
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  // Bind header about button
  const aboutBtn = document.getElementById('nav-about-btn');
  if (aboutBtn) aboutBtn.addEventListener('click', openAboutModal);

  // Bind tool tabs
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

  // Pre-load active tool
  switchToolTab('knitting');
});

// Global key bindings (Escape key closes fullscreen or modal)
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const stage = document.getElementById('workspace-stage');
    if (stage && stage.classList.contains('fullscreen')) {
      toggleWorkspaceFullscreen();
    } else {
      closeAboutModal();
      closeToolInfoModal();
    }
  }
});



