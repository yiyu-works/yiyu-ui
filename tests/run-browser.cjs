const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const vm = require('node:vm');
(async () => {
  const server = spawn('python3', ['scripts/serve.py', '--port', '8788'], {stdio: 'pipe'});
  let browser;
  let error = '';
  server.stderr.on('data', chunk => {error += chunk.toString()});
  try {
    let ready = false;
    for (let attempt = 0; attempt < 50; attempt++) {
      if (server.exitCode !== null) throw Error('Server exited: ' + error);
      try { ready = (await fetch('http://127.0.0.1:8788/')).ok; } catch {}
      if (ready) break;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    if (!ready) throw Error('Server did not start: ' + error);
    browser = await chromium.launch();
    const page = await browser.newPage();
    const source = fs.readFileSync('tests/browser-check.js', 'utf8').replace('http://127.0.0.1:8787', 'http://127.0.0.1:8788');
    const check = vm.runInNewContext('(' + source + ')');
    const results = await check(page);
    console.log(results.join('\n'));
    console.log(`${results.length} browser checks passed.`);
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
})().catch(error => {console.error(error); process.exitCode = 1});
