// Live sign-up page check: loads the page and lists the form, without submitting (no account is created).
import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await b.newPage();
p.on('pageerror', (e) => console.log('PAGEERROR', String(e).slice(0, 300)));
for (const path of ['/signup', '/login']) {
  const t0 = Date.now(); const r = await p.goto('https://magicaltouchdesign.com' + path, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForTimeout(2500);
  const inputs = await p.locator('input').evaluateAll((els) => els.map((e) => `${e.type}:${e.name || e.id || e.placeholder}`));
  console.log(path, r?.status(), Date.now() - t0, 'ms', '| inputs', inputs.join(', '), '| buttons', JSON.stringify((await p.locator('button').allInnerTexts()).slice(0, 8)));
}
await b.close();
