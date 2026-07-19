/* ═══════════════════════════════════════════════════════════
   CloudSketch AI — Reactive State Store (Proxy-based)
   ═══════════════════════════════════════════════════════════ */

const STORAGE_KEY = 'cloudsketch-ai';

/**
 * Load persisted state from localStorage.
 */
function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Failed to load persisted state:', e);
  }
  return {};
}

/**
 * Persist selected state keys to localStorage.
 */
function persistState(state) {
  try {
    const toPersist = {
      apiKey: state.apiKey,
      provider: state.provider,
      history: state.history.slice(0, 20), // Keep last 20
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toPersist));
  } catch (e) {
    console.warn('Failed to persist state:', e);
  }
}

const persisted = loadPersistedState();

const initialState = {
  // API
  apiKey: persisted.apiKey || '',
  isApiKeyValid: false,
  showOnboarding: !persisted.apiKey,

  // UI
  showSettings: false,
  sidebarOpen: true,

  // Cloud Provider
  provider: persisted.provider || 'aws',

  // Diagram
  currentDiagram: null,
  isGenerating: false,
  generationError: null,

  // History
  history: persisted.history || [],

  // Toasts
  toasts: [],
};

const listeners = new Map();
let listenerIdCounter = 0;

/**
 * Create a reactive store using Proxy.
 */
function createStore(initial) {
  const state = { ...initial };

  const handler = {
    set(target, property, value) {
      const oldValue = target[property];
      target[property] = value;

      if (oldValue !== value) {
        // Notify listeners
        listeners.forEach((listener) => {
          if (!listener.keys || listener.keys.includes(property)) {
            try {
              listener.fn(property, value, oldValue);
            } catch (e) {
              console.error('Store listener error:', e);
            }
          }
        });

        // Auto-persist certain keys
        if (['apiKey', 'provider', 'history'].includes(property)) {
          persistState(target);
        }
      }

      return true;
    },
    get(target, property) {
      return target[property];
    },
  };

  return new Proxy(state, handler);
}

export const store = createStore(initialState);

/**
 * Subscribe to store changes.
 * @param {Function} fn - Callback (property, newValue, oldValue)
 * @param {string[]} keys - Optional array of keys to filter on
 * @returns {Function} Unsubscribe function
 */
export function subscribe(fn, keys = null) {
  const id = ++listenerIdCounter;
  listeners.set(id, { fn, keys });
  return () => listeners.delete(id);
}

/**
 * Show a toast notification.
 */
export function showToast(message, type = 'info', duration = 4000) {
  const id = Date.now();
  const toast = { id, message, type };
  store.toasts = [...store.toasts, toast];

  setTimeout(() => {
    store.toasts = store.toasts.filter((t) => t.id !== id);
  }, duration);
}

/**
 * Add a prompt to history.
 */
export function addToHistory(prompt, provider, diagram) {
  const entry = {
    id: Date.now(),
    prompt: prompt.substring(0, 200),
    provider,
    timestamp: new Date().toISOString(),
    diagram,
  };
  store.history = [entry, ...store.history].slice(0, 20);
}
