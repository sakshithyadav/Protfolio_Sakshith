// Browser shim for dependencies that reference Node's `process` global.
if (typeof globalThis.process === 'undefined') {
  globalThis.process = { env: { NODE_ENV: 'production' } };
}
