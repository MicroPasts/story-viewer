import { iiifAdapter } from './iiifAdapter';
import { glbAdapter } from './glbAdapter';
import { linkedArtAdapter } from './linkedArtAdapter';
import { provenanceAdapter } from './provenanceAdapter';
import { chronoAdapter } from './chronoAdapter';
import { dicomAdapter } from './dicomAdapter';
import { rtiAdapter } from './rtiAdapter';
import { narrativeAdapter } from './narrativeAdapter';
import { compareAdapter } from './compareAdapter';
import { imageAdapter } from './imageAdapter';
import { splatAdapter } from './splatAdapter';

const registry = new Map();
const packageLoaders = new Map();

export function registerPackageLoader(packageName, loaderFn) {
  if (packageName && typeof loaderFn === 'function') {
    packageLoaders.set(packageName, loaderFn);
  }
}

/**
 * Register a viewer adapter by type key (e.g. 'iiif', 'glb', 'custom-map').
 */
export function registerAdapter(type, adapter) {
  if (!type || typeof type !== 'string') {
    throw new Error('registerAdapter: type must be a non-empty string.');
  }
  if (!adapter || typeof adapter.render !== 'function') {
    throw new Error(`registerAdapter("${type}"): adapter must define a render() function.`);
  }
  registry.set(type.toLowerCase(), {
    type: type.toLowerCase(),
    label: adapter.label || type.toUpperCase(),
    packageName: adapter.packageName || '',
    optional: Boolean(adapter.optional),
    ...adapter,
  });
}

export function getAdapter(type) {
  if (!type) return null;
  return registry.get(String(type).toLowerCase()) || null;
}

export function hasAdapter(type) {
  if (!type) return false;
  return registry.has(String(type).toLowerCase());
}

export function listAdapters() {
  return Array.from(registry.values());
}

/**
 * Helper to dynamically probe an optional @micropasts/* peer package or custom element.
 */
export async function tryLoadPackage(packageName, customElementTag) {
  if (typeof customElements !== 'undefined' && customElementTag && customElements.get(customElementTag)) {
    return { available: true, via: 'custom-element', tag: customElementTag, mod: null };
  }
  const registeredLoader = packageLoaders.get(packageName);
  if (registeredLoader) {
    try {
      const mod = await registeredLoader();
      return { available: true, via: 'loader', tag: customElementTag || null, mod };
    } catch {
      // fall through
    }
  }
  try {
    const mod = await import(/* @vite-ignore */ packageName);
    return { available: true, via: 'esm', tag: customElementTag || null, mod };
  } catch {
    return { available: false, via: null, tag: customElementTag || null, mod: null };
  }
}

// Register built-in @micropasts/* adapters
registerAdapter('iiif', iiifAdapter);
registerAdapter('glb', glbAdapter);
registerAdapter('linked-art', linkedArtAdapter);
registerAdapter('provenance', provenanceAdapter);
registerAdapter('chrono', chronoAdapter);
registerAdapter('dicom', dicomAdapter);
registerAdapter('rti', rtiAdapter);
registerAdapter('narrative', narrativeAdapter);
registerAdapter('compare', compareAdapter);
registerAdapter('image', imageAdapter);
registerAdapter('splat', splatAdapter);
