import assert from 'node:assert/strict';
import { createServer } from './local-dev-server.mjs';

const server = createServer();

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const ORIGIN = `http://127.0.0.1:${port}`;
const API_URL = `${ORIGIN}/api/contact`;

const VALID_PAYLOAD = {
  fullName: 'Ahmet Yılmaz',
  phone: '0542 611 47 25',
  email: 'ahmet.yilmaz@example.com',
  city: 'Bursa / Nilüfer',
  service: 'villa-ges',
  message: '16 kW hibrit villa GES ve 15 kWh LiFePO4 akü kurulumu için keşif istiyorum.',
  website: ''
};

// Capture console logs to verify PII masking
const capturedLogs = [];
const origInfo = console.info;
const origWarn = console.warn;
console.info = (...args) => { capturedLogs.push(args.join(' ')); };
console.warn = (...args) => { capturedLogs.push(args.join(' ')); };

const results = [];

async function runTest(name, fn) {
  try {
    await fn();
    results.push({ name, pass: true });
  } catch (err) {
    results.push({ name, pass: false, error: err.message });
  }
}

try {
  // 1. Valid request -> 200 + allowed CORS + RateLimit headers
  await runTest('Valid POST request returns 200 & requestId', async () => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        Origin: ORIGIN,
        'Content-Type': 'application/json',
        'X-Forwarded-For': '198.51.100.10'
      },
      body: JSON.stringify(VALID_PAYLOAD)
    });
    const body = await res.json();
    assert.equal(res.status, 200);
    assert.equal(body.ok, true);
    assert.match(body.requestId, /^VT-[A-F0-9]{8}$/);
    assert.equal(res.headers.get('access-control-allow-origin'), ORIGIN);
    assert.equal(res.headers.get('x-ratelimit-limit'), '5');
  });

  // 2. Forbidden Origin -> 403 & NO CORS header
  await runTest('Forbidden Origin returns 403 without CORS header', async () => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        Origin: 'https://evil-attacker.example',
        'Content-Type': 'application/json',
        'X-Forwarded-For': '198.51.100.11'
      },
      body: JSON.stringify(VALID_PAYLOAD)
    });
    assert.equal(res.status, 403);
    assert.equal(res.headers.get('access-control-allow-origin'), null);
  });

  // 3. Cross-Site CSRF header -> 403 & NO CORS header
  await runTest('Sec-Fetch-Site: cross-site returns 403 without CORS header', async () => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        Origin: ORIGIN,
        'Sec-Fetch-Site': 'cross-site',
        'Content-Type': 'application/json',
        'X-Forwarded-For': '198.51.100.12'
      },
      body: JSON.stringify(VALID_PAYLOAD)
    });
    assert.equal(res.status, 403);
    assert.equal(res.headers.get('access-control-allow-origin'), null);
  });

  // 4. Wrong Content-Type -> 415
  await runTest('Wrong Content-Type returns 415', async () => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        Origin: ORIGIN,
        'Content-Type': 'text/plain',
        'X-Forwarded-For': '198.51.100.13'
      },
      body: JSON.stringify(VALID_PAYLOAD)
    });
    assert.equal(res.status, 415);
  });

  // 5. Payload > 4 KB -> 413
  await runTest('Oversized body (> 4 KB) returns 413', async () => {
    const huge = JSON.stringify({ ...VALID_PAYLOAD, message: 'A'.repeat(5000) });
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        Origin: ORIGIN,
        'Content-Type': 'application/json',
        'X-Forwarded-For': '198.51.100.14'
      },
      body: huge
    });
    assert.equal(res.status, 413);
  });

  // 6. Malformed JSON -> 400
  await runTest('Malformed JSON returns 400', async () => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        Origin: ORIGIN,
        'Content-Type': 'application/json',
        'X-Forwarded-For': '198.51.100.15'
      },
      body: '{"fullName": "Broken JSON'
    });
    assert.equal(res.status, 400);
  });

  // 7. XSS / angle brackets -> 400
  await runTest('XSS payload (<script>) returns 400', async () => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        Origin: ORIGIN,
        'Content-Type': 'application/json',
        'X-Forwarded-For': '198.51.100.16'
      },
      body: JSON.stringify({ ...VALID_PAYLOAD, message: '<script>alert(1)</script> teklif istiyorum' })
    });
    assert.equal(res.status, 400);
  });

  // 8. Invalid service allowlist -> 400
  await runTest('Disallowed service value returns 400', async () => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        Origin: ORIGIN,
        'Content-Type': 'application/json',
        'X-Forwarded-For': '198.51.100.17'
      },
      body: JSON.stringify({ ...VALID_PAYLOAD, service: 'unknown-service' })
    });
    assert.equal(res.status, 400);
  });

  // 9. Honeypot filled -> 400
  await runTest('Non-empty honeypot field returns 400', async () => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        Origin: ORIGIN,
        'Content-Type': 'application/json',
        'X-Forwarded-For': '198.51.100.18'
      },
      body: JSON.stringify({ ...VALID_PAYLOAD, website: 'https://bot-spam.example' })
    });
    assert.equal(res.status, 400);
  });

  // 10. Rate limit exceeded (6th request in 15 min) -> 429 + Retry-After
  await runTest('Rate limit enforces 5 req / 15 min -> 6th returns 429 + Retry-After', async () => {
    const burstIp = '198.51.100.99';
    for (let i = 1; i <= 5; i++) {
      const okRes = await fetch(API_URL, {
        method: 'POST',
        headers: {
          Origin: ORIGIN,
          'Content-Type': 'application/json',
          'X-Forwarded-For': burstIp
        },
        body: JSON.stringify(VALID_PAYLOAD)
      });
      assert.equal(okRes.status, 200, `Request ${i} should succeed`);
    }

    const blockedRes = await fetch(API_URL, {
      method: 'POST',
      headers: {
        Origin: ORIGIN,
        'Content-Type': 'application/json',
        'X-Forwarded-For': burstIp
      },
      body: JSON.stringify(VALID_PAYLOAD)
    });
    assert.equal(blockedRes.status, 429);
    const retryAfter = Number.parseInt(blockedRes.headers.get('retry-after') || '0', 10);
    assert.ok(retryAfter > 0, 'Retry-After header must be positive');
    assert.equal(blockedRes.headers.get('x-ratelimit-remaining'), '0');
  });

  // 11. Method Not Allowed -> 405
  await runTest('GET /api/contact returns 405 + Allow header', async () => {
    const res = await fetch(API_URL, { method: 'GET' });
    assert.equal(res.status, 405);
    assert.equal(res.headers.get('allow'), 'POST, OPTIONS');
  });

  // 12. Static security headers & 404.html check
  await runTest('Static route serves strict headers & custom 404.html on unknown/.env paths', async () => {
    const homeRes = await fetch(`${ORIGIN}/`);
    assert.equal(homeRes.status, 200);
    assert.ok(homeRes.headers.get('content-security-policy')?.includes("script-src 'self'"));
    assert.notEqual(homeRes.headers.get('access-control-allow-origin'), '*');

    const envRes = await fetch(`${ORIGIN}/.env`);
    assert.equal(envRes.status, 404);
    const envHtml = await envRes.text();
    assert.ok(envHtml.toLocaleLowerCase('tr-TR').includes('sayfa bulunamadı'));
  });

  // 13. PII Masking verification in structured logs
  await runTest('Structured JSON logs mask raw phone and email PII', async () => {
    const combined = capturedLogs.join('\n');
    assert.ok(combined.includes('quote_request_accepted'));
    assert.ok(combined.includes('0542***25'));
    assert.ok(combined.includes('ah***@example.com'));
    assert.ok(!combined.includes('0542 611 47 25'), 'Raw phone must never appear in logs');
    assert.ok(!combined.includes('ahmet.yilmaz@example.com'), 'Raw email must never appear in logs');
  });
} finally {
  console.info = origInfo;
  console.warn = origWarn;
  server.close();
}

const failed = results.filter((r) => !r.pass);
for (const r of results) {
  console.log(`${r.pass ? '✅' : '❌'} ${r.name}${r.error ? ` — ${r.error}` : ''}`);
}

if (failed.length > 0) {
  process.exit(1);
}
console.log(`\n✅ ALL ${results.length}/${results.length} API & SERVER SECURITY TESTS PASSED`);
