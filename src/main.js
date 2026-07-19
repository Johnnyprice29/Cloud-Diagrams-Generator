/* ═══════════════════════════════════════════════════════════
   CloudSketch AI — Main Application Entry Point
   ═══════════════════════════════════════════════════════════ */

import './styles/index.css';
import './styles/components.css';

import { store, subscribe, showToast, addToHistory } from './store.js';
import { initGemini, validateApiKey, generateDiagram } from './services/gemini.js';
import { renderDiagram } from './engine/renderer.js';
import { setupInteractions, zoomToFit } from './engine/interactions.js';
import { exportAsPng, exportAsSvg, exportAsJson, exportAsDrawio } from './services/export.js';

// ── View State (pan/zoom, not in store for performance) ──
const viewState = { panX: 40, panY: 40, zoom: 0.85 };

// ── SVG Icons (inline, used across the UI) ──
const ICONS = {
  sparkle: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1l1.5 4.5L14 7l-4.5 1.5L8 13l-1.5-4.5L2 7l4.5-1.5L8 1z" fill="currentColor"/></svg>',
  settings: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  image: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
  code: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  zoomIn: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
  zoomOut: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
  fit: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>',
  clock: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
};

// ── Example Prompts ──
const EXAMPLES = [
  { text: 'A 3-tier web application with load balancer, auto-scaling EC2 instances, and RDS PostgreSQL database', provider: 'aws' },
  { text: 'Serverless REST API with API Gateway, Lambda functions, DynamoDB, and Cognito authentication', provider: 'aws' },
  { text: 'High-availability Kubernetes cluster on EKS with ECR, ALB ingress, and Aurora database', provider: 'aws' },
  { text: 'Microservices architecture on Azure AKS with Cosmos DB, Service Bus, and API Management', provider: 'azure' },
  { text: 'Event-driven data pipeline with Cloud Functions, Pub/Sub, BigQuery, and Cloud Storage', provider: 'gcp' },
  { text: 'Static website with CloudFront CDN, S3 bucket, Route 53 DNS, and WAF protection', provider: 'aws' },
];

// ═════════════════════════════════════════════════════════════
// APP INITIALIZATION
// ═════════════════════════════════════════════════════════════

function init() {
  const app = document.getElementById('app');
  app.innerHTML = buildAppHTML();

  // Cache DOM references
  const els = {
    promptInput: document.getElementById('prompt-input'),
    generateBtn: document.getElementById('generate-btn'),
    providerBtns: document.querySelectorAll('.provider-selector__btn'),
    canvasContainer: document.getElementById('canvas-container'),
    svgCanvas: document.getElementById('svg-canvas'),
    emptyState: document.getElementById('empty-state'),
    settingsBtn: document.getElementById('settings-btn'),
    examplesContainer: document.getElementById('examples-container'),
    historyContainer: document.getElementById('history-container'),
    toastContainer: document.getElementById('toast-container'),
    zoomLevel: document.getElementById('zoom-level'),
    menuBtn: document.getElementById('menu-btn'),
    sidebar: document.getElementById('sidebar'),
  };

  // ── Set up interactions ──
  let cleanupInteractions = null;

  function setupCanvasInteractions() {
    if (cleanupInteractions) cleanupInteractions();
    cleanupInteractions = setupInteractions(
      els.canvasContainer,
      els.svgCanvas,
      viewState,
      (state) => {
        els.zoomLevel.textContent = `${Math.round(state.zoom * 100)}%`;
      }
    );
  }
  setupCanvasInteractions();

  // ── Initialize API key if stored ──
  if (store.apiKey) {
    initGemini(store.apiKey);
    store.isApiKeyValid = true;
  }

  // ── Provider selector ──
  els.providerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      store.provider = btn.dataset.provider;
      updateProviderUI(els.providerBtns, store.provider);
    });
  });
  updateProviderUI(els.providerBtns, store.provider);

  // ── Generate button ──
  els.generateBtn.addEventListener('click', () => handleGenerate(els));

  // ── Enter key in prompt ──
  els.promptInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleGenerate(els);
    }
  });

  // ── Settings ──
  els.settingsBtn.addEventListener('click', () => showSettingsModal());

  // ── Mobile menu toggle ──
  if (els.menuBtn) {
    els.menuBtn.addEventListener('click', () => {
      els.sidebar.classList.toggle('open');
    });
  }

  // ── Example prompts ──
  renderExamples(els);

  // ── History ──
  renderHistory(els);

  // ── Toolbar actions ──
  document.getElementById('export-png-btn')?.addEventListener('click', async () => {
    const title = store.currentDiagram?.title || 'cloudsketch-diagram';
    if (!store.currentDiagram) return showToast('No diagram to export', 'error');
    try {
      await exportAsPng(els.canvasContainer, title);
      showToast('Diagram exported as PNG ✓', 'success');
    } catch (e) {
      showToast(e.message, 'error');
    }
  });

  document.getElementById('export-svg-btn')?.addEventListener('click', async () => {
    const title = store.currentDiagram?.title || 'cloudsketch-diagram';
    if (!store.currentDiagram) return showToast('No diagram to export', 'error');
    try {
      await exportAsSvg(els.canvasContainer, title);
      showToast('Diagram exported as SVG ✓', 'success');
    } catch (e) {
      showToast(e.message, 'error');
    }
  });

  document.getElementById('export-json-btn')?.addEventListener('click', () => {
    if (!store.currentDiagram) return showToast('No diagram to export', 'error');
    exportAsJson(store.currentDiagram);
    showToast('Diagram exported as JSON ✓', 'success');
  });

  document.getElementById('export-drawio-btn')?.addEventListener('click', () => {
    if (!store.currentDiagram) return showToast('No diagram to export', 'error');
    exportAsDrawio(store.currentDiagram);
    showToast('Diagram exported to Draw.io ✓', 'success');
  });

  // ── Zoom controls ──
  document.getElementById('zoom-in-btn')?.addEventListener('click', () => {
    viewState.zoom = Math.min(3, viewState.zoom * 1.2);
    rerenderDiagram(els);
  });

  document.getElementById('zoom-out-btn')?.addEventListener('click', () => {
    viewState.zoom = Math.max(0.2, viewState.zoom / 1.2);
    rerenderDiagram(els);
  });

  document.getElementById('zoom-fit-btn')?.addEventListener('click', () => {
    zoomToFit(els.canvasContainer, els.svgCanvas, viewState, (state) => {
      els.zoomLevel.textContent = `${Math.round(state.zoom * 100)}%`;
    });
  });

  // ── Toast renderer ──
  subscribe((key, toasts) => {
    if (els.toastContainer) {
      els.toastContainer.innerHTML = toasts.map((t) => `
        <div class="toast toast--${t.type}">${t.message}</div>
      `).join('');
    }
  }, ['toasts']);

  // ── Show onboarding if no API key ──
  if (store.showOnboarding) {
    setTimeout(() => showOnboardingModal(), 500);
  }
}

// ═════════════════════════════════════════════════════════════
// GENERATE HANDLER
// ═════════════════════════════════════════════════════════════

async function handleGenerate(els) {
  const prompt = els.promptInput.value.trim();
  if (!prompt) {
    showToast('Please describe your cloud architecture', 'error');
    els.promptInput.focus();
    return;
  }

  if (!store.apiKey) {
    showOnboardingModal();
    return;
  }

  // Update UI to loading state
  store.isGenerating = true;
  els.generateBtn.disabled = true;
  els.generateBtn.innerHTML = `<div class="loading-dots"><span></span><span></span><span></span></div> Generating...`;
  els.emptyState.style.display = 'none';

  try {
    const diagram = await generateDiagram(prompt, store.provider, null);
    store.currentDiagram = diagram;

    // Render
    renderDiagram(els.svgCanvas, diagram, viewState);
    addToHistory(prompt, store.provider, diagram);
    renderHistory(els);

    showToast(`${diagram.title || 'Diagram'} generated ✨`, 'success');

    // Auto zoom-to-fit after a tick
    setTimeout(() => {
      zoomToFit(els.canvasContainer, els.svgCanvas, viewState, (state) => {
        els.zoomLevel.textContent = `${Math.round(state.zoom * 100)}%`;
      });
    }, 100);

  } catch (error) {
    console.error('Generation failed:', error);
    showToast(error.message || 'Failed to generate diagram', 'error');
    if (!store.currentDiagram) {
      els.emptyState.style.display = '';
    }
  } finally {
    store.isGenerating = false;
    els.generateBtn.disabled = false;
    els.generateBtn.innerHTML = `${ICONS.sparkle} Generate Diagram`;
  }
}

function rerenderDiagram(els) {
  if (store.currentDiagram) {
    renderDiagram(els.svgCanvas, store.currentDiagram, viewState);
    els.zoomLevel.textContent = `${Math.round(viewState.zoom * 100)}%`;
  }
}

// ═════════════════════════════════════════════════════════════
// UI BUILDERS
// ═════════════════════════════════════════════════════════════

function buildAppHTML() {
  return `
    <!-- Navbar -->
    <nav class="navbar" id="navbar">
      <div class="navbar__brand">
        <button class="btn btn--ghost btn--icon" id="menu-btn" style="display:none;">
          ${ICONS.menu}
        </button>
        <img src="/favicon.svg" alt="" class="navbar__logo" />
        <span class="navbar__title">CloudSketch AI</span>
        <span class="navbar__subtitle">Text to Diagram</span>
      </div>
      <div class="navbar__actions">
        <button class="btn btn--ghost" id="settings-btn">
          ${ICONS.settings}
          <span>Settings</span>
        </button>
      </div>
    </nav>

    <!-- Main Content -->
    <div class="app-main">
      <!-- Sidebar -->
      <aside class="sidebar" id="sidebar">
        <!-- Provider Selector -->
        <div class="sidebar__section">
          <div class="sidebar__label">Cloud Provider</div>
          <div class="provider-selector">
            <button class="provider-selector__btn" data-provider="aws">
              <span style="font-size:12px;">☁️</span> AWS
            </button>
            <button class="provider-selector__btn" data-provider="azure">
              <span style="font-size:12px;">🔷</span> Azure
            </button>
            <button class="provider-selector__btn" data-provider="gcp">
              <span style="font-size:12px;">🌐</span> GCP
            </button>
          </div>
        </div>

        <!-- Prompt Area -->
        <div class="prompt-area">
          <div class="sidebar__label">Describe your architecture</div>
          <textarea
            id="prompt-input"
            class="prompt-input"
            placeholder="Example: A 3-tier web application on AWS with an Application Load Balancer, EC2 instances in private subnets across two AZs, and a Multi-AZ RDS PostgreSQL database..."
            rows="6"
          ></textarea>
          <button class="generate-btn" id="generate-btn">
            ${ICONS.sparkle} Generate Diagram
          </button>
          <div style="margin-top:6px; font-size:0.72rem; color:var(--text-muted); text-align:center;">
            Ctrl+Enter to generate
          </div>
        </div>

        <!-- Example Prompts -->
        <div class="examples-section" id="examples-container">
          <div class="sidebar__label">Example Prompts</div>
        </div>

        <!-- History -->
        <div class="history-section" id="history-container">
          <div class="sidebar__label">${ICONS.clock} Recent</div>
        </div>
      </aside>

      <!-- Canvas -->
      <div class="canvas-container" id="canvas-container">
        <div class="canvas-grid"></div>
        <svg class="canvas-svg" id="svg-canvas" xmlns="http://www.w3.org/2000/svg"></svg>

        <!-- Empty State -->
        <div class="empty-state" id="empty-state">
          <svg class="empty-state__icon" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="30" width="40" height="30" rx="6" fill="#1e254d" stroke="#3b82f6" stroke-width="1.5"/>
            <rect x="70" y="30" width="40" height="30" rx="6" fill="#1e254d" stroke="#8b5cf6" stroke-width="1.5"/>
            <rect x="40" y="75" width="40" height="30" rx="6" fill="#1e254d" stroke="#10b981" stroke-width="1.5"/>
            <line x1="50" y1="45" x2="70" y2="45" stroke="#5c6bc0" stroke-width="1.5" stroke-dasharray="3 2"/>
            <line x1="30" y1="60" x2="55" y2="75" stroke="#5c6bc0" stroke-width="1.5" stroke-dasharray="3 2"/>
            <line x1="90" y1="60" x2="65" y2="75" stroke="#5c6bc0" stroke-width="1.5" stroke-dasharray="3 2"/>
            <circle cx="30" cy="45" r="8" fill="#3b82f6" opacity="0.1"/>
            <circle cx="90" cy="45" r="8" fill="#8b5cf6" opacity="0.1"/>
            <circle cx="60" cy="90" r="8" fill="#10b981" opacity="0.1"/>
          </svg>
          <h2 class="empty-state__title">Describe your architecture</h2>
          <p class="empty-state__subtitle">
            Type a description of your cloud infrastructure in the prompt panel and click
            <strong>Generate Diagram</strong> to create a visual architecture diagram.
          </p>
        </div>

        <!-- Zoom Controls -->
        <div class="zoom-controls">
          <button class="btn btn--icon" id="zoom-in-btn" title="Zoom In">${ICONS.zoomIn}</button>
          <div class="zoom-level" id="zoom-level">${Math.round(viewState.zoom * 100)}%</div>
          <button class="btn btn--icon" id="zoom-out-btn" title="Zoom Out">${ICONS.zoomOut}</button>
          <button class="btn btn--icon" id="zoom-fit-btn" title="Fit to Screen">${ICONS.fit}</button>
        </div>
      </div>
    </div>

    <!-- Toolbar -->
    <div class="toolbar" id="toolbar">
      <div class="toolbar__group">
        <button class="btn" id="export-png-btn">${ICONS.image} PNG</button>
        <button class="btn" id="export-svg-btn">${ICONS.download} SVG</button>
        <button class="btn" id="export-drawio-btn">${ICONS.code} Draw.io</button>
        <button class="btn" id="export-json-btn">${ICONS.code} JSON</button>
      </div>
      <div class="toolbar__group">
        <span style="font-size:0.72rem; color:var(--text-muted);">
          Powered by Google Gemini AI • Free & Open
        </span>
      </div>
    </div>

    <!-- Toast Container -->
    <div class="toast-container" id="toast-container"></div>
  `;
}

// ═════════════════════════════════════════════════════════════
// UI HELPERS
// ═════════════════════════════════════════════════════════════

// Simple HTML escaper
function escapeHtml(unsafe) {
  return (unsafe || '').toString()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function updateProviderUI(buttons, provider) {
  buttons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.provider === provider);
  });
}

function renderExamples(els) {
  const container = els.examplesContainer;
  const examplesHtml = EXAMPLES.map((ex) => `
    <div class="example-prompt" data-provider="${escapeHtml(ex.provider)}">${escapeHtml(ex.text)}</div>
  `).join('');
  container.innerHTML = `<div class="sidebar__label">Example Prompts</div>${examplesHtml}`;

  container.querySelectorAll('.example-prompt').forEach((el, i) => {
    el.addEventListener('click', () => {
      els.promptInput.value = EXAMPLES[i].text;
      store.provider = EXAMPLES[i].provider;
      updateProviderUI(els.providerBtns, store.provider);
      els.promptInput.focus();
    });
  });
}

function renderHistory(els) {
  const container = els.historyContainer;
  if (store.history.length === 0) {
    container.innerHTML = `<div class="sidebar__label">${ICONS.clock} Recent</div>
      <div style="padding:8px 0; font-size:0.78rem; color:var(--text-muted);">No diagrams yet</div>`;
    return;
  }

  const historyHtml = store.history.map((entry) => `
    <button class="history-item" data-id="${entry.id}">
      <span class="history-item__dot history-item__dot--${escapeHtml(entry.provider)}"></span>
      ${escapeHtml(entry.prompt)}
    </button>
  `).join('');

  container.innerHTML = `<div class="sidebar__label">${ICONS.clock} Recent</div>${historyHtml}`;

  container.querySelectorAll('.history-item').forEach((el) => {
    el.addEventListener('click', () => {
      const entry = store.history.find((h) => h.id === parseInt(el.dataset.id));
      if (entry && entry.diagram) {
        store.currentDiagram = entry.diagram;
        store.provider = entry.provider;
        els.promptInput.value = entry.prompt;
        updateProviderUI(els.providerBtns, store.provider);

        const svgEl = document.getElementById('svg-canvas');
        const canvasEl = document.getElementById('canvas-container');
        const emptyEl = document.getElementById('empty-state');

        if (emptyEl) emptyEl.style.display = 'none';
        renderDiagram(svgEl, entry.diagram, viewState);

        setTimeout(() => {
          zoomToFit(canvasEl, svgEl, viewState, (state) => {
            const zoomEl = document.getElementById('zoom-level');
            if (zoomEl) zoomEl.textContent = `${Math.round(state.zoom * 100)}%`;
          });
        }, 100);
      }
    });
  });
}

// ═════════════════════════════════════════════════════════════
// MODALS
// ═════════════════════════════════════════════════════════════

function showOnboardingModal() {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'onboarding-overlay';

  overlay.innerHTML = `
    <div class="modal">
      <div class="modal__header">
        <h3 class="modal__title">🔑 Set Up Your API Key</h3>
        <button class="modal__close" id="onboarding-close">&times;</button>
      </div>
      <div class="modal__body">
        <div class="onboarding">
          <div class="onboarding__icon">🚀</div>
          <p class="onboarding__description">
            CloudSketch AI uses <strong>your own Google Gemini API key</strong> (free tier).
            This means <strong>zero cost</strong> — your key stays in your browser and is never sent to any server.
          </p>

          <div class="onboarding__steps">
            <div class="onboarding__step">
              <span class="onboarding__step-number">1</span>
              <span class="onboarding__step-text">
                Go to <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a> and sign in with your Google account
              </span>
            </div>
            <div class="onboarding__step">
              <span class="onboarding__step-number">2</span>
              <span class="onboarding__step-text">
                Click <strong>"Create API Key"</strong> and copy the generated key
              </span>
            </div>
            <div class="onboarding__step">
              <span class="onboarding__step-number">3</span>
              <span class="onboarding__step-text">
                Paste the key below and you're all set!
              </span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="api-key-input">API Key</label>
            <input
              type="password"
              id="api-key-input"
              class="form-input"
              placeholder="AIza..."
              value="${store.apiKey || ''}"
            />
            <p class="form-hint">
              Your key is stored locally in your browser only.
              <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Get a free key →</a>
            </p>
          </div>

          <div id="api-key-status"></div>
        </div>
      </div>
      <div class="modal__footer">
        <button class="btn" id="onboarding-skip">Skip</button>
        <button class="btn btn--primary" id="onboarding-save">Validate & Save</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  // Event listeners
  const closeModal = () => overlay.remove();

  document.getElementById('onboarding-close').addEventListener('click', closeModal);
  document.getElementById('onboarding-skip').addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.getElementById('onboarding-save').addEventListener('click', async () => {
    const keyInput = document.getElementById('api-key-input');
    const statusEl = document.getElementById('api-key-status');
    const key = keyInput.value.trim();

    if (!key) {
      statusEl.innerHTML = '<div class="onboarding__status onboarding__status--error">⚠️ Please enter an API key</div>';
      return;
    }

    statusEl.innerHTML = '<div class="onboarding__status onboarding__status--loading">⏳ Validating API key...</div>';

    const valid = await validateApiKey(key);

    if (valid) {
      store.apiKey = key;
      store.isApiKeyValid = true;
      store.showOnboarding = false;
      initGemini(key);

      statusEl.innerHTML = '<div class="onboarding__status onboarding__status--success">✅ API key is valid! You\'re all set.</div>';
      showToast('API key saved successfully ✓', 'success');

      setTimeout(closeModal, 1000);
    } else {
      statusEl.innerHTML = '<div class="onboarding__status onboarding__status--error">❌ Invalid API key. Please check and try again.</div>';
    }
  });

  // Focus the input
  setTimeout(() => document.getElementById('api-key-input')?.focus(), 300);
}

function showSettingsModal() {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';

  overlay.innerHTML = `
    <div class="modal">
      <div class="modal__header">
        <h3 class="modal__title">⚙️ Settings</h3>
        <button class="modal__close" id="settings-close">&times;</button>
      </div>
      <div class="modal__body">
        <div class="form-group">
          <label class="form-label" for="settings-api-key">Gemini API Key</label>
          <input
            type="password"
            id="settings-api-key"
            class="form-input"
            placeholder="AIza..."
            value="${store.apiKey || ''}"
          />
          <p class="form-hint">
            <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Get a free key from Google AI Studio →</a>
          </p>
        </div>

        <div class="form-group">
          <label class="form-label">Default Provider</label>
          <div class="provider-selector">
            <button class="provider-selector__btn ${store.provider === 'aws' ? 'active' : ''}" data-provider="aws">AWS</button>
            <button class="provider-selector__btn ${store.provider === 'azure' ? 'active' : ''}" data-provider="azure">Azure</button>
            <button class="provider-selector__btn ${store.provider === 'gcp' ? 'active' : ''}" data-provider="gcp">GCP</button>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">History</label>
          <button class="btn" id="clear-history-btn" style="width:100%;">🗑️ Clear All History</button>
        </div>
      </div>
      <div class="modal__footer">
        <button class="btn btn--primary" id="settings-save">Save</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const closeModal = () => overlay.remove();

  document.getElementById('settings-close').addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  // Provider selector in settings
  overlay.querySelectorAll('.provider-selector__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      overlay.querySelectorAll('.provider-selector__btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  document.getElementById('clear-history-btn').addEventListener('click', () => {
    store.history = [];
    const historyContainer = document.getElementById('history-container');
    if (historyContainer) {
      renderHistory({ historyContainer, promptInput: document.getElementById('prompt-input'), providerBtns: document.querySelectorAll('.provider-selector__btn') });
    }
    showToast('History cleared', 'info');
  });

  document.getElementById('settings-save').addEventListener('click', async () => {
    const newKey = document.getElementById('settings-api-key').value.trim();
    const activeProvider = overlay.querySelector('.provider-selector__btn.active');

    if (newKey && newKey !== store.apiKey) {
      const valid = await validateApiKey(newKey);
      if (valid) {
        store.apiKey = newKey;
        store.isApiKeyValid = true;
        initGemini(newKey);
        showToast('API key updated ✓', 'success');
      } else {
        showToast('Invalid API key', 'error');
        return;
      }
    }

    if (activeProvider) {
      store.provider = activeProvider.dataset.provider;
      document.querySelectorAll('#sidebar .provider-selector__btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.provider === store.provider);
      });
    }

    closeModal();
  });
}

// ── Launch the app ──
document.addEventListener('DOMContentLoaded', init);
