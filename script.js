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
    displayUrl: 'softwear-lab.github.io/knitting-chart-generator/'
  },
  punchcard: {
    id: 'punchcard',
    name: 'Punchcard Scanner',
    tag: 'Computer Vision',
    iconClass: 'fas fa-qrcode',
    desc: 'Scan and digitize physical knitting machine punchcards using your camera or image file. Automatically detects grid patterns and exports digital formats.',
    url: 'https://softwear-lab.github.io/punchcard-scanner/',
    displayUrl: 'softwear-lab.github.io/punchcard-scanner/'
  }
};

// ==========================================================================
// 2. Core Interactive Functions (Defined BEFORE usage)
// ==========================================================================

/**
 * Switch workspace stage focus between tool tabs
 */
function switchToolTab(toolId) {
  const info = toolCatalog[toolId];
  if (!info) return;

  activeToolId = toolId;

  // 1. Ensure hardcoded iframe src is set
  const iframe = document.getElementById(`iframe-${toolId}`);
  if (iframe && (!iframe.src || iframe.src === 'about:blank' || iframe.getAttribute('src') === 'about:blank')) {
    iframe.src = info.url;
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

  const iframe = document.getElementById(`iframe-${activeToolId}`);
  const info = toolCatalog[activeToolId];
  if (iframe && info) {
    const originalSrc = info.url;
    iframe.src = 'about:blank';
    setTimeout(() => {
      iframe.src = originalSrc;
    }, 150);
  }
}

/**
 * Opens active tool in a new browser tab
 */
function openActiveToolExternal() {
  const info = toolCatalog[activeToolId];
  if (info) {
    window.open(info.url, '_blank', 'noopener,noreferrer');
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
  } else {
    stage.classList.add('fullscreen');
    if (btnIcon) btnIcon.className = 'fas fa-compress';
    document.body.style.overflow = 'hidden';
  }
}

// ==========================================================================
// 3. Modal Dialog Handlers
// ==========================================================================
function openAboutModal() {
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

// ==========================================================================
// 4. Global Window Exports (Immediately bound to window object)
// ==========================================================================
window.switchToolTab = switchToolTab;
window.refreshActiveIframe = refreshActiveIframe;
window.openActiveToolExternal = openActiveToolExternal;
window.toggleWorkspaceFullscreen = toggleWorkspaceFullscreen;
window.openAboutModal = openAboutModal;
window.closeAboutModal = closeAboutModal;
window.openToolInfoModal = openToolInfoModal;
window.closeToolInfoModal = closeToolInfoModal;

// ==========================================================================
// 5. DOM Initialization & Event Listeners
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  // Bind header about button
  const aboutBtn = document.getElementById('nav-about-btn');
  if (aboutBtn) aboutBtn.addEventListener('click', openAboutModal);

  // Bind tool tabs
  const tabKnitting = document.getElementById('tab-knitting');
  if (tabKnitting) tabKnitting.addEventListener('click', () => switchToolTab('knitting'));

  const tabPunchcard = document.getElementById('tab-punchcard');
  if (tabPunchcard) tabPunchcard.addEventListener('click', () => switchToolTab('punchcard'));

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



