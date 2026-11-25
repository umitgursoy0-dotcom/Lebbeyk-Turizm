import test from 'node:test';
import assert from 'node:assert/strict';
import { LEBBEYK_SOCIAL_LINKS } from './socialLinks';

test('Only the three social services linked by the existing Lebbeyk website are public', () => {
  assert.deepEqual(LEBBEYK_SOCIAL_LINKS.map(x=>x.id),['instagram','youtube','facebook']);
  assert.equal(new Set(LEBBEYK_SOCIAL_LINKS.map(x=>x.href)).size,3);
});
test('Lebbeyk social links are valid external HTTPS addresses', () => {
  const expectedHosts = {
    instagram: 'www.instagram.com',
    youtube: 'www.youtube.com',
    facebook: 'www.facebook.com',
  };
  for (const item of LEBBEYK_SOCIAL_LINKS) {
    const u = new URL(item.href);
    assert.equal(u.protocol, 'https:');
    assert.equal(u.hostname, expectedHosts[item.id]);
    assert.ok(item.label);
    assert.ok(item.handle);
    assert.equal(u.search, '', 'Do not forward marketing/tracking URL parameters');
  }
});
