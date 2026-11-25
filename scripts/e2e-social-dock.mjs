import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base=process.env.E2E_BASE_URL ?? 'http://127.0.0.1:4173';
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const fails=[];
const expected=[
  'https://www.instagram.com/lebbeykturizm/',
  'https://www.youtube.com/@lebbeykturizm',
  'https://www.facebook.com/share/1CYGbHNxhX/',
];

try {
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  page.on('pageerror',e=>fails.push(e.message));
  await page.goto(base+'/umre-programlari',{waitUntil:'networkidle'});

  const dock=page.getByRole('complementary',{name:'Lebbeyk sosyal medya hesapları'});
  await dock.waitFor({state:'visible'});
  const desktopUrls=await dock.locator('a').evaluateAll(nodes=>nodes.map(x=>x.getAttribute('href')));
  assert.deepEqual(desktopUrls,expected,'Desktop persistent dock must use the real social links');
  assert.equal(await dock.locator('a[target="_blank"][rel="noopener noreferrer"]').count(),3);
  const heroH1 = page.getByRole('heading', { level: 1 });
  const [dockBox, titleBox] = await Promise.all([dock.boundingBox(), heroH1.boundingBox()]);
  assert.ok(dockBox && titleBox && dockBox.x + dockBox.width + 5 < titleBox.x,
    'Fixed social rail must not overlap the cinematic hero title');

  const footer=page.getByRole('navigation',{name:'Lebbeyk sosyal medya bağlantıları'});
  assert.equal(await footer.locator('a').count(),3,'Footer must always expose social links');

  await page.goto(base+'/basinda-biz',{waitUntil:'networkidle'});
  await page.getByRole('complementary',{name:'Lebbeyk sosyal medya hesapları'}).waitFor({state:'visible'});

  const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  mobile.on('pageerror',e=>fails.push(e.message));
  await mobile.goto(base+'/otellerimiz',{waitUntil:'networkidle'});
  const button=mobile.getByRole('button',{name:'Lebbeyk sosyal medya bağlantılarını aç'});
  await button.waitFor({state:'visible'});
  await button.click();
  assert.equal(await mobile.locator('#lebbeyk-mobile-socials a').count(),3,'Only the three mobile panel links should be counted, not the footer links');
  assert.equal(await mobile.getByRole('button',{name:'Sosyal medya bağlantılarını kapat'}).getAttribute('aria-expanded'),'true');
  const horizontal=await mobile.evaluate(()=>({
    viewport:window.innerWidth,
    scrollWidth:document.documentElement.scrollWidth,
  }));
  assert.ok(horizontal.scrollWidth <= horizontal.viewport+3,'No horizontal mobile overflow: '+JSON.stringify(horizontal));
  await mobile.screenshot({path:'/tmp/lebbeyk-atelier/social-mobile-open.png'});
  await mobile.keyboard.press('Escape');
  assert.equal(await mobile.getByRole('button',{name:'Lebbeyk sosyal medya bağlantılarını aç'}).getAttribute('aria-expanded'),'false');
  assert.deepEqual(fails,[],'No uncaught browser errors');
  console.log('PERSISTENT SOCIAL DOCK E2E: PASS');
} finally {
  await browser.close();
}
