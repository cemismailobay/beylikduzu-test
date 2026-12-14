// Oyunu bir kez yükler, sonra :9123 üzerinden komut alır.
// POST /ev  gövde = JS (g = window.__game, async), sonuç JSON
// POST /shot?f=C:/yol.png  ekran görüntüsü;  POST /key?k=KeyW&ms=500 tuş basılı tut
const { chromium } = require('playwright'); const http = require('http');
const BASE = process.env.BASE || 'http://localhost:8080/';
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, headless: true, args: ['--ignore-gpu-blocklist', '--use-angle=d3d11', '--enable-gpu', '--enable-precise-memory-info'] });
  const p = await (await b.newContext({ viewport: { width: +(process.env.W || 1100), height: +(process.env.H || 650) }, hasTouch: !!process.env.T, isMobile: !!process.env.T, deviceScaleFactor: +(process.env.DPR || 1) })).newPage();
  const log = []; p.on('pageerror', e => log.push('ERR ' + (e.stack || e.message).slice(0, 400)));
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') log.push('C ' + m.text().slice(0, 300)); });
  await p.addInitScript((QL) => { localStorage.setItem('bdz_q', QL); window.__todH = 13; }, process.env.QL || 'yuksek');
  await p.goto(BASE + '?peerhost=1'); await p.fill('#name', 'clauded'); await p.fill('#pass', '1234'); await p.click('#bSolo');
  await p.waitForSelector('#hud:not(.hidden)', { timeout: 300000 }); await p.waitForTimeout(1500);
  for (let i = 0; i < 5; i++) { const d = await p.evaluate(() => window.__game.dbgP()); if (d.ST) { await p.keyboard.press('Escape'); await p.waitForTimeout(800); } else if (d.paused) { await p.click('#pResume').catch(() => {}); await p.waitForTimeout(600); } else break; }
  http.createServer(async (q, r) => { let body = ''; q.on('data', d => body += d); q.on('end', async () => { const u = new URL(q.url, 'http://x');
    try { let out;
      if (u.pathname === '/ev') out = await p.evaluate('(async()=>{const g=window.__game;' + body + '})()');
      else if (u.pathname === '/shot') { await p.screenshot({ path: u.searchParams.get('f') }); out = 'ok'; }
      else if (u.pathname === '/key') { const k = u.searchParams.get('k').split(','); for (const x of k) await p.keyboard.down(x); await p.waitForTimeout(+(u.searchParams.get('ms') || 300)); for (const x of k) await p.keyboard.up(x); out = 'ok'; }
      else if (u.pathname === '/log') { out = log.splice(0); }
      else if (u.pathname === '/reload') { await p.reload(); await p.fill('#name', 'clauded'); await p.fill('#pass', '1234'); await p.click('#bSolo'); await p.waitForSelector('#hud:not(.hidden)', { timeout: 300000 }); await p.waitForTimeout(1500);
        for (let i = 0; i < 5; i++) { const d = await p.evaluate(() => window.__game.dbgP()); if (d.ST) { await p.keyboard.press('Escape'); await p.waitForTimeout(800); } else if (d.paused) { await p.click('#pResume').catch(() => {}); await p.waitForTimeout(600); } else break; } out = 'ok'; }
      r.end(JSON.stringify(out));
    } catch (e) { r.end(JSON.stringify('HATA ' + e.message)); } }); }).listen(9123, () => console.log('hazır'));
})();
