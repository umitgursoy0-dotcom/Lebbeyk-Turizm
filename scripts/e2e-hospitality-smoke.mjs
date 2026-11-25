import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.E2E_BASE_URL ?? 'http://127.0.0.1:4173';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const errors = [];
const logPageErrors = (page) => page.on('pageerror', (error) => errors.push(error.message));

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  logPageErrors(page);

  await page.goto(base + '/otellerimiz', { waitUntil: 'networkidle' });
  await page.getByRole('heading', { name: /Otellerimiz/i, level: 1 }).waitFor();
  assert.equal(await page.locator('article').count(), 3, 'Three existing accommodation standard records should appear');
  await page.getByRole('button', { name: 'Medine', exact: true }).click();
  assert.equal(await page.locator('article').count(), 1, 'Medine city filter should narrow accommodation standards');
  await page.getByRole('button', { name: 'Mekke', exact: true }).click();
  assert.equal(await page.locator('article').count(), 2, 'Mekke city filter should show two standards');
  await page.getByRole('button', { name: 'İki Şehir', exact: true }).click();
  assert.equal(await page.locator('article').count(), 3, 'Reset city filter should restore standards');
  assert.ok((await page.locator('body').innerText()).includes('Otel kayıtları doğrulanıyor.'), 'No fictitious verified hotel inventory');

  await page.goto(base + '/basinda-biz', { waitUntil: 'networkidle' });
  assert.match((await page.getByRole('heading', { level: 1 }).innerText()), /Basında/i);
  assert.ok((await page.locator('body').innerText()).includes('Yayınlar doğrulandıkça burada yer alacak.'));

  await page.goto(base + '/odullerimiz', { waitUntil: 'networkidle' });
  assert.match((await page.getByRole('heading', { level: 1 }).innerText()), /Ödüllerimiz/i);
  assert.ok((await page.locator('body').innerText()).includes('Teyit edilen ödüller burada yayımlanacak.'));

  await page.goto(base + '/otellerimiz/ornek-dogrulanmamis', { waitUntil: 'networkidle' });
  assert.ok((await page.locator('body').innerText()).includes('Doğrulanmış otel kaydı bulunamadı.'));

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
  logPageErrors(mobile);
  await mobile.goto(base + '/otellerimiz', { waitUntil: 'networkidle' });
  const sizes = await mobile.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  assert.ok(
    sizes.scrollWidth <= sizes.innerWidth + 3,
    'Hotel page should not overflow mobile viewport: ' + JSON.stringify(sizes),
  );

  assert.deepEqual(errors, [], 'No uncaught page errors expected');
  console.log('E2E HOSPITALITY + TRUST ARCHIVE: PASS');
} finally {
  await browser.close();
}
