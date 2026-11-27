// Browser shim for dependencies that reference Node's `process` global.
// Must be the first import so it runs before any dependency's top-level code.
if (typeof globalThis.process === 'undefined') {
  globalThis.process = { env: { NODE_ENV: 'production' } };
}
