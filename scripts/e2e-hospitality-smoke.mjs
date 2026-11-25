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
  assert.equal(await page.locator('article').count(), 9, 'Six named hotels plus three accommodation standard records should appear');
  await page.getByRole('button', { name: 'Medine', exact: true }).click();
  assert.equal(await page.locator('article').count(), 5, 'Medine has four named hotels and one standard');
  await page.getByRole('button', { name: 'Mekke', exact: true }).click();
  assert.equal(await page.locator('article').count(), 4, 'Mekke has two named hotels and two standards');
  await page.getByRole('button', { name: 'İki Şehir', exact: true }).click();
  assert.equal(await page.locator('article').count(), 9, 'Reset city filter should restore all named hotels and standards');
  assert.ok((await page.locator('body').innerText()).includes('Orinsis Park Hotel'), 'Client-supplied hotel inventory should render');

  await page.goto(base + '/basinda-biz', { waitUntil: 'networkidle' });
  assert.match((await page.getByRole('heading', { level: 1 }).innerText()), /Basında/i);
  assert.ok((await page.locator('body').innerText()).includes('Türkiye Gazetesi'));
  assert.ok((await page.locator('body').innerText()).includes('Aydın Gazetesi'));

  await page.goto(base + '/odullerimiz', { waitUntil: 'networkidle' });
  assert.match((await page.getByRole('heading', { level: 1 }).innerText()), /Ödüllerimiz/i);
  assert.ok((await page.locator('body').innerText()).includes('Yılın Güvenilir Umre Turizm Hizmetleri Markası'));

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
