import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base=process.env.E2E_BASE_URL || 'http://127.0.0.1:4173';
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const errors=[];
const track=(page)=>page.on('pageerror',(e)=>errors.push(e.message));
try {
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  track(page);
  await page.goto(base+'/umre-programlari',{waitUntil:'networkidle'});
  await page.getByRole('heading',{name:/Her yolculuk bir niyet/i}).waitFor();
  assert.ok((await page.locator('body').innerText()).includes('43 kayıt'),'All 43 source records must be represented');
  await page.getByRole('checkbox',{name:/Geçmiş dönem uçuşlarını/i}).check();
  assert.ok((await page.locator('body').innerText()).replace(/\s+/g,' ').includes('43 eşleşen plan'),'All 43 should appear when past is enabled');
  await page.getByRole('combobox',{name:/^Dönem/}).selectOption('2027-01');
  assert.ok((await page.locator('body').innerText()).replace(/\s+/g,' ').includes('15 eşleşen plan'),'January must contain 15 distinct source departures');
  await page.getByRole('combobox',{name:/^Kalkış/}).selectOption('ESB');
  assert.equal(await page.locator('article').count(),2,'January ESB filter should return two records');
  await page.getByRole('combobox',{name:/^Kalkış/}).selectOption('all');
  await page.getByRole('combobox',{name:/^Süre/}).selectOption('12');
  assert.equal(await page.locator('article').count(),1,'12-day source should be unique in January');
  await page.getByRole('link',{name:/uçuş planını incele/i}).first().click();
  await page.getByRole('heading',{name:/12 Günlük Umre/i,level:1}).waitFor();
  assert.ok((await page.locator('body').innerText()).includes('Saudi Hava Yolları hariç'),'Inclusion exception must be present');
  await page.getByText('Mekke-i Mükerreme',{exact:true}).click();
  await page.getByText('Medine-i Münevvere',{exact:true}).click();
  assert.ok((await page.locator('body').innerText()).includes('Cebel-i Ebu Kubeys'));
  assert.ok((await page.locator('body').innerText()).includes('Uhud Dağı'));
  assert.ok((await page.locator('body').innerText()).includes('Bu süre için kaynakta ayrı fiyat tarifesi bulunmuyor.'));
  await page.goto(base+'/ucus-programlari/LBK-2026-27-005',{waitUntil:'networkidle'});
  assert.ok((await page.locator('body').innerText()).includes('Kaynak kontrol notu'),'Source conflict should never be hidden');

  const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true});
  track(mobile);
  await mobile.goto(base+'/umre-programlari',{waitUntil:'networkidle'});
  const sizes=await mobile.evaluate(()=>({scroll:document.documentElement.scrollWidth,window:window.innerWidth}));
  assert.ok(sizes.scroll<=sizes.window+3,'Mobile atlas overflow '+JSON.stringify(sizes));
  await mobile.getByRole('combobox',{name:/^Dönem/}).selectOption('2027-01');
  assert.ok((await mobile.locator('body').innerText()).includes('eşleşen plan'));
  assert.deepEqual(errors,[],'No browser errors');
  console.log('TOUR ATLAS E2E: PASS');
} finally {
  await browser.close();
}
