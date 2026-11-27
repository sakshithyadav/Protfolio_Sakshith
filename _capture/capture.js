const fs = require('fs');
const path = require('path');

const OUT = process.argv[2];
const PORT = process.argv[3] || '9337';
const START = process.argv[4] || 'https://www.konnuruyashwanth.dev/';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const version = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json();
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

  let id = 0;
  const pending = new Map();
  const events = [];
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const { res, rej } = pending.get(m.id);
      pending.delete(m.id);
      m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
    } else if (m.method) {
      events.push(m);
    }
  };
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
    const i = ++id;
    pending.set(i, { res, rej });
    ws.send(JSON.stringify({ id: i, method, params, ...(sessionId ? { sessionId } : {}) }));
  });

  const target = await send('Target.createTarget', { url: 'about:blank' });
  const attached = await send('Target.attachToTarget', { targetId: target.targetId, flatten: true });
  const s = attached.sessionId;

  await send('Network.enable', { maxTotalBufferSize: 300000000, maxResourceBufferSize: 80000000 }, s);
  await send('Page.enable', {}, s);
  await send('Runtime.enable', {}, s);
  await send('Log.enable', {}, s);
  await send('Emulation.setUserAgentOverride', {
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36',
    acceptLanguage: 'en-US,en;q=0.9',
    platform: 'Win32',
  }, s);
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }, s);

  await send('Page.navigate', { url: START }, s);

  const deadline = Date.now() + 45000;
  while (Date.now() < deadline) {
    if (events.some((e) => e.method === 'Page.loadEventFired')) break;
    await sleep(250);
  }
  await sleep(7000);

  // Scroll through the page to trigger lazy assets and scroll-linked animation.
  try {
    await send('Runtime.evaluate', {
      expression: `(async () => {
        const h = () => Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0);
        const step = Math.max(300, Math.floor(innerHeight * 0.8));
        for (let y = 0; y < h(); y += step) { scrollTo(0, y); await new Promise(r => setTimeout(r, 400)); }
        scrollTo(0, h()); await new Promise(r => setTimeout(r, 1500));
        scrollTo(0, 0); await new Promise(r => setTimeout(r, 1000));
        return h();
      })()`,
      awaitPromise: true,
      returnByValue: true,
    }, s);
  } catch (e) { /* ignore */ }
  await sleep(5000);

  const evalValue = async (expression, awaitPromise = false) => {
    try {
      const r = await send('Runtime.evaluate', { expression, awaitPromise, returnByValue: true }, s);
      return r.result ? r.result.value : null;
    } catch (e) { return { error: String(e) }; }
  };

  const meta = await evalValue(`({
    title: document.title,
    url: location.href,
    origin: location.origin,
    htmlLength: document.documentElement.outerHTML.length,
    text: (document.body ? document.body.innerText : '').slice(0, 4000),
    canvases: Array.from(document.querySelectorAll('canvas')).map(c => {
      let gl = null; try { gl = c.getContext('webgl2') || c.getContext('webgl'); } catch (e) {}
      return { width: c.width, height: c.height, id: c.id, cls: c.className,
        vendor: gl ? gl.getParameter(gl.VENDOR) : null,
        renderer: gl ? gl.getParameter(gl.RENDERER) : null };
    }),
    scripts: Array.from(document.scripts).map(x => ({ src: x.src || null, type: x.type || null, inlineLength: x.src ? 0 : x.textContent.length })),
    styles: Array.from(document.querySelectorAll('link[rel="stylesheet"]')).map(x => x.href),
    meta: Array.from(document.querySelectorAll('meta')).map(m => ({ name: m.getAttribute('name') || m.getAttribute('property') || m.getAttribute('http-equiv'), content: m.getAttribute('content') })).filter(m => m.content),
    links: Array.from(document.querySelectorAll('a[href]')).map(a => a.href).slice(0, 200)
  })`, true);
  const html = await evalValue('document.documentElement.outerHTML');
  const resources = await evalValue(`performance.getEntriesByType('resource').map(e => ({ name: e.name, type: e.initiatorType, transferSize: e.transferSize, encodedBodySize: e.encodedBodySize, decodedBodySize: e.decodedBodySize, duration: Math.round(e.duration) }))`, true);

  let shot = null;
  try {
    const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }, s);
    shot = r.data;
  } catch (e) { /* ignore */ }

  const req = new Map();
  for (const e of events) {
    if (e.method === 'Network.requestWillBeSent') {
      const p = e.params;
      const key = p.requestId;
      if (p.redirectResponse) {
        const prev = req.get(key);
        if (prev) { prev.redirectTo = p.request.url; prev.status = prev.status || p.redirectResponse.status; }
      }
      req.set(key, {
        requestId: key,
        url: p.request.url,
        method: p.request.method,
        type: p.type,
        status: null,
        mimeType: null,
        contentType: null,
        contentLength: null,
        encodedDataLength: null,
        fromCache: false,
        fromServiceWorker: false,
        failed: null,
        redirectTo: null,
      });
    } else if (e.method === 'Network.responseReceived') {
      const r = req.get(e.params.requestId);
      if (r) {
        const h = e.params.response.headers || {};
        r.status = e.params.response.status;
        r.mimeType = e.params.response.mimeType;
        r.contentType = h['content-type'] || h['Content-Type'] || null;
        r.contentLength = h['content-length'] || h['Content-Length'] || null;
        r.fromCache = !!e.params.response.fromDiskCache;
        r.fromServiceWorker = !!e.params.response.fromServiceWorker;
        r.protocol = e.params.response.protocol;
      }
    } else if (e.method === 'Network.loadingFinished') {
      const r = req.get(e.params.requestId);
      if (r) r.encodedDataLength = e.params.encodedDataLength;
    } else if (e.method === 'Network.loadingFailed') {
      const r = req.get(e.params.requestId);
      if (r) r.failed = e.params.errorText;
    }
  }

  const consoleEvents = events
    .filter((e) => e.method === 'Runtime.consoleAPICalled')
    .map((e) => ({ type: e.params.type, text: (e.params.args || []).map((a) => a.value !== undefined ? a.value : (a.description || a.type)).join(' ') }))
    .slice(0, 200);
  const exceptions = events
    .filter((e) => e.method === 'Runtime.exceptionThrown')
    .map((e) => e.params.exceptionDetails.text + ': ' + (e.params.exceptionDetails.exception && e.params.exceptionDetails.exception.description || ''))
    .slice(0, 50);
  const logEntries = events
    .filter((e) => e.method === 'Log.entryAdded')
    .map((e) => ({ level: e.params.entry.level, text: e.params.entry.text, url: e.params.entry.url }))
    .slice(0, 100);

  const output = {
    startUrl: START,
    finalUrl: meta && meta.url,
    title: meta && meta.title,
    capturedAt: new Date().toISOString(),
    browser: version.Browser,
    targetId: target.targetId,
    requests: Array.from(req.values()),
    resources: resources || [],
    console: consoleEvents,
    exceptions,
    logEntries,
    meta,
  };

  fs.writeFileSync(path.join(OUT, 'network.json'), JSON.stringify(output, null, 2));
  if (typeof html === 'string') fs.writeFileSync(path.join(OUT, 'page.html'), html);
  if (shot) fs.writeFileSync(path.join(OUT, 'screenshot.png'), Buffer.from(shot, 'base64'));

  ws.close();
  console.log(JSON.stringify({ title: output.title, finalUrl: output.finalUrl, requests: output.requests.length, resources: (resources || []).length, targetId: target.targetId, htmlLength: typeof html === 'string' ? html.length : 0, screenshot: !!shot }, null, 2));
}

main().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
