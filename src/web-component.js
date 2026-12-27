import React from 'react';
import { createRoot } from 'react-dom/client';
import { StoryViewer } from './components/StoryViewer';
import tailwindStyles from './styles/tailwind.css?inline';

let sharedStyleSheet = null;

function injectStylesIntoShadowRoot(shadowRoot) {
  if (
    typeof CSSStyleSheet !== 'undefined' &&
    'adoptedStyleSheets' in shadowRoot &&
    typeof shadowRoot.adoptedStyleSheets !== 'undefined'
  ) {
    if (!sharedStyleSheet) {
      sharedStyleSheet = new CSSStyleSheet();
      sharedStyleSheet.replaceSync(tailwindStyles);
    }
    shadowRoot.adoptedStyleSheets = [sharedStyleSheet];
  } else {
    const style = document.createElement('style');
    style.textContent = tailwindStyles;
    shadowRoot.appendChild(style);
  }
}

export class MicroPastsStoryViewerElement extends HTMLElement {
  static get observedAttributes() {
    return ['src', 'theme', 'layout', 'mode', 'initial-beat', 'enable-authoring'];
  }

  constructor() {
    super();
    this._shadow = this.attachShadow({ mode: 'open' });
    this._mountPoint = null;
    this._root = null;
    this._props = {
      src: '',
      storyData: null,
      theme: 'auto',
      themeVars: null,
      layout: 'split-left',
      mode: 'guided',
      initialBeat: '',
      enableAuthoring: false,
    };
  }

  connectedCallback() {
    if (!this._mountPoint) {
      injectStylesIntoShadowRoot(this._shadow);
      this._mountPoint = document.createElement('div');
      this._mountPoint.style.width = '100%';
      this._mountPoint.style.height = '100%';
      this._mountPoint.style.display = 'block';
      this._shadow.appendChild(this._mountPoint);
    }

    this._syncFromAttributes();

    if (!this._root) {
      this._root = createRoot(this._mountPoint);
    }
    this._render();
  }

  disconnectedCallback() {
    queueMicrotask(() => {
      if (!this.isConnected && this._root) {
        this._root.unmount();
        this._root = null;
      }
    });
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;
    this._syncAttrToProp(name, newValue);
    this._render();
  }

  _syncFromAttributes() {
    for (const attr of MicroPastsStoryViewerElement.observedAttributes) {
      if (this.hasAttribute(attr)) {
        this._syncAttrToProp(attr, this.getAttribute(attr));
      }
    }
  }

  _syncAttrToProp(name, value) {
    switch (name) {
      case 'src':
        this._props.src = value || '';
        break;
      case 'theme':
        this._props.theme = value || 'auto';
        break;
      case 'layout':
        this._props.layout = value || 'split-left';
        break;
      case 'mode':
        this._props.mode = value || 'guided';
        break;
      case 'initial-beat':
        this._props.initialBeat = value || '';
        break;
      case 'enable-authoring':
        this._props.enableAuthoring = value === 'true' || value === '';
        break;
      default:
        break;
    }
  }

  get src() {
    return this._props.src;
  }
  set src(val) {
    this._props.src = val || '';
    if (val) this.setAttribute('src', val);
    else this.removeAttribute('src');
    this._render();
  }

  get storyData() {
    return this._props.storyData;
  }
  set storyData(val) {
    this._props.storyData = val || null;
    this._render();
  }

  get theme() {
    return this._props.theme;
  }
  set theme(val) {
    this._props.theme = val || 'auto';
    this.setAttribute('theme', this._props.theme);
    this._render();
  }

  get themeVars() {
    return this._props.themeVars;
  }
  set themeVars(val) {
    this._props.themeVars = val && typeof val === 'object' ? { ...val } : null;
    this._render();
  }

  /**
   * Apply or update --sv-* design tokens programmatically on this viewer instance.
   */
  setThemeVars(vars) {
    if (vars === null) {
      this._props.themeVars = null;
      this._render();
      return;
    }
    if (!vars || typeof vars !== 'object' || Array.isArray(vars)) {
      throw new TypeError('setThemeVars expects an object of --sv-* CSS custom properties or null.');
    }
    const next = { ...(this._props.themeVars || {}) };
    for (const [k, v] of Object.entries(vars)) {
      if (v === null || v === undefined || v === '') {
        delete next[k];
      } else {
        next[k] = String(v);
      }
    }
    this._props.themeVars = Object.keys(next).length > 0 ? next : null;
    this._render();
  }

  get layout() {
    return this._props.layout;
  }
  set layout(val) {
    this._props.layout = val || 'split-left';
    this.setAttribute('layout', this._props.layout);
    this._render();
  }

  get mode() {
    return this._props.mode;
  }
  set mode(val) {
    this._props.mode = val || 'guided';
    this.setAttribute('mode', this._props.mode);
    this._render();
  }

  get initialBeat() {
    return this._props.initialBeat;
  }
  set initialBeat(val) {
    this._props.initialBeat = val || '';
    if (val) this.setAttribute('initial-beat', val);
    else this.removeAttribute('initial-beat');
    this._render();
  }

  _emit(eventName, detail) {
    this.dispatchEvent(
      new CustomEvent(eventName, {
        detail,
        bubbles: true,
        composed: true,
      })
    );
  }

  _render() {
    if (!this._root) return;
    this._root.render(
      React.createElement(StoryViewer, {
        src: this._props.src,
        storyData: this._props.storyData,
        theme: this._props.theme,
        themeVars: this._props.themeVars,
        layout: this._props.layout,
        mode: this._props.mode,
        initialBeat: this._props.initialBeat,
        enableAuthoring: this._props.enableAuthoring,
        onStoryLoaded: (detail) => this._emit('story-loaded', detail),
        onBeatChange: (detail) => this._emit('beat-change', detail),
        onModeChange: (detail) => this._emit('mode-change', detail),
        onViewStateCaptured: (detail) => this._emit('viewstate-captured', detail),
        onStoryError: (detail) => this._emit('story-error', detail),
      })
    );
  }
}

export function registerStoryViewer(tagName = 'micropasts-story-viewer') {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MicroPastsStoryViewerElement);
  }
}

registerStoryViewer();
