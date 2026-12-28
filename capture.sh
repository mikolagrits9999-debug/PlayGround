#!/usr/bin/env bash
set -euo pipefail
PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"
: "${CAPTURE_URL:?Set CAPTURE_URL to the exact preview URL.}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR to the evidence output directory.}"
/usr/bin/time -p mkdir -p "$CAPTURE_DIR"
/usr/bin/time -p node --input-type=commonjs <<'NODE'
const fs = require('fs');
const path = require('path');
const { createRequire } = require('module');
(async () => {
  const runtime = path.join(process.env.HOME, '.local/share/omgithub-playwright');
  const require = createRequire(path.join(runtime, 'package.json'));
  const { chromium } = require('playwright');
  const config = JSON.parse(fs.readFileSync(path.join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json'), 'utf8'));
  if (process.platform === 'linux' && !process.env.DISPLAY) {
    const displayFile = path.join(runtime, 'display');
    if (fs.existsSync(displayFile)) process.env.DISPLAY = ':' + fs.readFileSync(displayFile, 'utf8').trim();
  }
  const url = process.env.CAPTURE_URL;
  const output = process.env.CAPTURE_DIR;
  let browser;
  let exitCode = 1;
  const fail = (message, code = 1) => { const error = new Error(message); error.exitCode = code; throw error; };
  try {
    try { browser = await chromium.launch({ ...config.browser.launchOptions, timeout: 30000 }); }
    catch (error) { fail(`Browser infrastructure failure: ${error.message}`, 75); }
    for (const [name, width, height] of [['desktop', 1280, 800], ['mobile', 390, 844]]) {
      let page;
      try { page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 }); }
      catch (error) { fail(`Could not create ${name} browser page: ${error.message}`, 75); }
      const pageErrors = [];
      page.on('pageerror', error => pageErrors.push(error.message));
      let response;
      try { response = await page.goto(url, { waitUntil: 'load', timeout: 45000 }); }
      catch (error) { fail(`Temporary navigation failure for ${name}: ${error.message}`, 75); }
      if (!response || !response.ok()) {
        const status = response?.status();
        fail(`Preview returned HTTP ${status || 'no response'} for ${name}.`, !status || [408, 429, 500, 502, 503, 504].includes(status) ? 75 : 1);
      }
      try {
        await page.locator('#ui').waitFor({ state: 'visible', timeout: 15000 });
        await page.waitForFunction(() => {
          const canvas = document.querySelector('canvas');
          return document.title === 'TEARDOWN' && canvas && canvas.width > 0 && canvas.height > 0 && getComputedStyle(canvas).display !== 'none';
        }, { timeout: 15000 });
        await page.waitForTimeout(1200);
      } catch (error) { fail(`Rendered game check failed for ${name}: ${error.message}`, 1); }
      if (pageErrors.length) fail(`JavaScript error in ${name}: ${pageErrors.join('; ')}`, 1);
      try { await page.screenshot({ path: path.join(output, `final-${name}.png`), fullPage: false, timeout: 30000 }); }
      catch (error) { fail(`Screenshot capture failed for ${name}: ${error.message}`, browser.isConnected() ? 1 : 75); }
      await page.close().catch(() => {});
      console.log(`Captured ${name} ${width}x${height}: ${path.join(output, `final-${name}.png`)}`);
    }
    exitCode = 0;
  } catch (error) {
    console.error(error.message || error);
    exitCode = error.exitCode || 1;
  } finally {
    if (browser) {
      try { await browser.close(); }
      catch (error) { console.error(`Browser cleanup failed: ${error.message}`); if (!exitCode) exitCode = 75; }
    }
  }
  process.exitCode = exitCode;
})().catch(error => { console.error(error); process.exitCode = error.exitCode || 1; });
NODE