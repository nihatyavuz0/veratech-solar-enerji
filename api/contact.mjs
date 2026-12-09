/* ==========================================================================
   VERATECH SOLAR ENERJİ — HARDENED SERVERLESS CONTACT / QUOTE API
   Node.js Vercel Function (Web Request/Response API) — Zero External Deps
   Controls: Strict Origin & CSRF, Content-Type 415, 4KB Body Limit 413,
   Sliding-Window IP Rate Limit 429, Honeypot, Allowlist & XSS Rejection 400,
   PII-Masked Structured JSON Logging, Safe Error Handling.
   ========================================================================== */

import { createHash, randomUUID } from 'node:crypto';

const PRODUCTION_ORIGIN = 'https://veratech-solar-enerji.vercel.app';
const MAX_BODY_BYTES = 4096;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_RATE_BUCKETS = 2000;

const ALLOWED_SERVICES = new Set([
  'villa-ges',
  'lityum-depolama',
  'bag-evi-offgrid',
  'karavan-marin',
  'tarimsal-sulama',
  'ticari-fabrika',
  'ruzgar-hibrit',
  'ev-sarj',
  'toptan-tedarik'
]);

const ALLOWED_KEYS = new Set([
  'fullName',
  'phone',
  'email',
  'city',
  'service',
  'message',
  'website'
]);

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const CONTROL_CHAR_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;
const NAME_RE = /^[\p{L}\s.'-]{2,80}$/u;
const CITY_RE = /^[\p{L}\s/.,-]{2,50}$/u;
const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const TR_PHONE_RE = /^(?:(?:\+?90)?0?)?(?:5\d{9}|[234]\d{9})$/;

/** @type {Map<string, number[]>} */
const rateLimitBuckets = new Map();

function buildAllowedOrigins(request) {
  const allowed = new Set([PRODUCTION_ORIGIN]);

  const envOrigins = process.env.ALLOWED_ORIGINS || '';
  for (const item of envOrigins.split(',')) {
    const trimmed = item.trim().replace(/\/$/, '');
    if (trimmed.startsWith('https://')) allowed.add(trimmed);
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    allowed.add(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }
  if (process.env.VERCEL_URL) {
    allowed.add(`https://${process.env.VERCEL_URL}`);
  }

  const isLocalDev = !process.env.VERCEL && process.env.NODE_ENV !== 'production';
  if (isLocalDev) {
    const host = (request.headers.get('host') || '').trim();
    if (/^(localhost|127\.0\.0\.1)(:\d{2,5})?$/.test(host)) {
      allowed.add(`http://${host}`);
    }
  }

  return allowed;
}

function getClientIp(request) {
  const vercelIp = request.headers.get('x-vercel-forwarded-for');
  if (vercelIp) return vercelIp.split(',')[0].trim();

  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();

  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp.trim();

  return '127.0.0.1';
}

function hashIp(ip) {
  return createHash('sha256').update(String(ip)).digest('hex').slice(0, 12);
}

function maskPhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length < 6) return '***';
  return `${digits.slice(0, 4)}***${digits.slice(-2)}`;
}

function maskEmail(raw) {
  const str = String(raw || '').trim();
  const atIndex = str.indexOf('@');
  if (atIndex <= 1) return '***';
  const local = str.slice(0, atIndex);
  const domain = str.slice(atIndex + 1);
  return `${local.slice(0, 2)}***@${domain}`;
}

function logEvent(level, event, details) {
  const entry = JSON.stringify({
    timestamp: new Date().toISOString(),
    service: 'veratech-contact-api',
    level,
    event,
    ...details
  });
  if (level === 'error') {
    console.error(entry);
  } else if (level === 'warn') {
    console.warn(entry);
  } else {
    console.info(entry);
  }
}

function pruneBuckets(now) {
  if (rateLimitBuckets.size <= MAX_RATE_BUCKETS) return;
  for (const [key, timestamps] of rateLimitBuckets.entries()) {
    const active = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
    if (active.length === 0) {
      rateLimitBuckets.delete(key);
    } else {
      rateLimitBuckets.set(key, active);
    }
  }
}

function checkRateLimit(ip) {
  const now = Date.now();
  pruneBuckets(now);

  const existing = rateLimitBuckets.get(ip) || [];
  const active = existing.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (active.length >= RATE_LIMIT_MAX) {
    const oldest = active[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    const resetEpoch = Math.ceil((oldest + RATE_LIMIT_WINDOW_MS) / 1000);
    rateLimitBuckets.set(ip, active);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSec,
      resetEpoch
    };
  }

  active.push(now);
  rateLimitBuckets.set(ip, active);
  const resetEpoch = Math.ceil((active[0] + RATE_LIMIT_WINDOW_MS) / 1000);
  return {
    allowed: true,
    remaining: Math.max(0, RATE_LIMIT_MAX - active.length),
    retryAfterSec: 0,
    resetEpoch
  };
}

function baseSecurityHeaders(allowedOrigin, rateInfo) {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer'
  });

  if (allowedOrigin) {
    headers.set('Access-Control-Allow-Origin', allowedOrigin);
    headers.set('Vary', 'Origin');
  }

  if (rateInfo) {
    headers.set('X-RateLimit-Limit', String(RATE_LIMIT_MAX));
    headers.set('X-RateLimit-Remaining', String(rateInfo.remaining));
    headers.set('X-RateLimit-Reset', String(rateInfo.resetEpoch));
    if (!rateInfo.allowed && rateInfo.retryAfterSec > 0) {
      headers.set('Retry-After', String(rateInfo.retryAfterSec));
    }
  }

  return headers;
}

function jsonResponse(status, body, allowedOrigin = null, rateInfo = null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: baseSecurityHeaders(allowedOrigin, rateInfo)
  });
}

function verifyOriginAndCsrf(request, requestId, ipHash) {
  const secFetchSite = (request.headers.get('sec-fetch-site') || '').trim().toLowerCase();
  if (secFetchSite === 'cross-site') {
    logEvent('warn', 'csrf_cross_site_blocked', { requestId, ipHash, secFetchSite });
    return { ok: false, origin: null };
  }

  const origin = (request.headers.get('origin') || '').trim().replace(/\/$/, '');
  const allowedOrigins = buildAllowedOrigins(request);
  if (!origin || !allowedOrigins.has(origin)) {
    logEvent('warn', 'origin_blocked', { requestId, ipHash, origin: origin || 'missing' });
    return { ok: false, origin: null };
  }

  return { ok: true, origin };
}

async function readBoundedText(request) {
  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const declared = Number.parseInt(contentLengthHeader, 10);
    if (!Number.isNaN(declared) && declared > MAX_BODY_BYTES) {
      return { tooLarge: true, text: '' };
    }
  }

  if (!request.body) {
    return { tooLarge: false, text: '' };
  }

  const reader = request.body.getReader();
  const chunks = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > MAX_BODY_BYTES) {
      await reader.cancel();
      return { tooLarge: true, text: '' };
    }
    chunks.push(value);
  }

  const merged = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  const decoder = new TextDecoder('utf-8', { fatal: false });
  return { tooLarge: false, text: decoder.decode(merged) };
}

function hasForbiddenCharacters(value) {
  return value.includes('<') || value.includes('>') || CONTROL_CHAR_RE.test(value);
}

function validatePayload(rawData, requestId, ipHash) {
  if (!rawData || typeof rawData !== 'object' || Array.isArray(rawData)) {
    return { ok: false, error: 'Geçersiz istek gövdesi.' };
  }

  const keys = Object.keys(rawData);
  for (const key of keys) {
    if (FORBIDDEN_KEYS.has(key) || !ALLOWED_KEYS.has(key)) {
      logEvent('warn', 'unexpected_field_blocked', { requestId, ipHash, key });
      return { ok: false, error: 'İstek desteklenmeyen alan içeriyor.' };
    }
  }

  const website = rawData.website === undefined ? '' : rawData.website;
  if (typeof website !== 'string' || website.trim().length > 0) {
    logEvent('warn', 'honeypot_triggered', { requestId, ipHash });
    return { ok: false, error: 'Talep doğrulaması başarısız oldu.' };
  }

  const fields = {
    fullName: rawData.fullName,
    phone: rawData.phone,
    email: rawData.email,
    city: rawData.city,
    service: rawData.service,
    message: rawData.message
  };

  for (const [key, val] of Object.entries(fields)) {
    if (typeof val !== 'string') {
      return { ok: false, error: `Geçersiz alan türü: ${key}.` };
    }
    if (hasForbiddenCharacters(val)) {
      logEvent('warn', 'suspicious_characters_blocked', { requestId, ipHash, field: key });
      return { ok: false, error: 'Güvenlik politikası gereği <, > veya kontrol karakterleri kullanılamaz.' };
    }
  }

  const fullName = fields.fullName.trim();
  const phone = fields.phone.trim();
  const email = fields.email.trim().toLowerCase();
  const city = fields.city.trim();
  const service = fields.service.trim();
  const message = fields.message.trim();

  if (!NAME_RE.test(fullName)) {
    return { ok: false, error: 'Lütfen 2–80 karakter arasında geçerli bir ad ve soyad giriniz.' };
  }

  const compactPhone = phone.replace(/[\s()-]/g, '');
  if (phone.length < 10 || phone.length > 20 || !TR_PHONE_RE.test(compactPhone)) {
    return { ok: false, error: 'Lütfen geçerli bir Türkiye telefon numarası giriniz.' };
  }

  if (email.length < 5 || email.length > 120 || !EMAIL_RE.test(email)) {
    return { ok: false, error: 'Lütfen geçerli bir e-posta adresi giriniz.' };
  }

  if (!CITY_RE.test(city)) {
    return { ok: false, error: 'Lütfen 2–50 karakter arasında geçerli bir il / ilçe bilgisi giriniz.' };
  }

  if (!ALLOWED_SERVICES.has(service)) {
    return { ok: false, error: 'Lütfen listeden geçerli bir hizmet türü seçiniz.' };
  }

  if (message.length < 10 || message.length > 1000) {
    return { ok: false, error: 'Proje detay mesajınız 10 ile 1000 karakter arasında olmalıdır.' };
  }

  return {
    ok: true,
    data: { fullName, phone, email, city, service, message }
  };
}

async function forwardWebhookIfConfigured(payload, requestId) {
  const webhookUrl = (process.env.QUOTE_WEBHOOK_URL || '').trim();
  if (!webhookUrl || !webhookUrl.startsWith('https://')) return;

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'veratech-solar-web',
        requestId,
        receivedAt: new Date().toISOString(),
        ...payload
      }),
      signal: AbortSignal.timeout(4000)
    });
    if (!res.ok) {
      logEvent('warn', 'webhook_non_2xx', { requestId, status: res.status });
    }
  } catch {
    logEvent('error', 'webhook_delivery_failed', { requestId });
  }
}

export async function POST(request) {
  const requestId = `VT-${randomUUID().slice(0, 8).toUpperCase()}`;
  const clientIp = getClientIp(request);
  const ipHash = hashIp(clientIp);

  try {
    const csrfCheck = verifyOriginAndCsrf(request, requestId, ipHash);
    if (!csrfCheck.ok) {
      return jsonResponse(403, { ok: false, error: 'Yetkisiz kaynak (Origin/CSRF doğrulaması reddedildi).' });
    }
    const allowedOrigin = csrfCheck.origin;

    const contentType = (request.headers.get('content-type') || '').trim().toLowerCase();
    if (!contentType.startsWith('application/json')) {
      return jsonResponse(
        415,
        { ok: false, error: 'Desteklenmeyen içerik türü. application/json gereklidir.' },
        allowedOrigin
      );
    }

    const bodyRead = await readBoundedText(request);
    if (bodyRead.tooLarge) {
      logEvent('warn', 'payload_too_large', { requestId, ipHash });
      return jsonResponse(
        413,
        { ok: false, error: 'İstek boyutu izin verilen 4 KB sınırını aşıyor.' },
        allowedOrigin
      );
    }

    const rateInfo = checkRateLimit(clientIp);
    if (!rateInfo.allowed) {
      logEvent('warn', 'rate_limit_exceeded', {
        requestId,
        ipHash,
        retryAfterSec: rateInfo.retryAfterSec
      });
      return jsonResponse(
        429,
        { ok: false, error: 'Çok fazla istek gönderildi. Lütfen kısa süre sonra tekrar deneyin.' },
        allowedOrigin,
        rateInfo
      );
    }

    let parsed;
    try {
      parsed = JSON.parse(bodyRead.text);
    } catch {
      return jsonResponse(
        400,
        { ok: false, error: 'Bozuk JSON gövdesi. Lütfen geçerli bir talep gönderin.' },
        allowedOrigin,
        rateInfo
      );
    }

    const validation = validatePayload(parsed, requestId, ipHash);
    if (!validation.ok) {
      return jsonResponse(
        400,
        { ok: false, error: validation.error },
        allowedOrigin,
        rateInfo
      );
    }

    const clean = validation.data;
    logEvent('info', 'quote_request_accepted', {
      requestId,
      ipHash,
      phone: maskPhone(clean.phone),
      email: maskEmail(clean.email),
      city: clean.city,
      service: clean.service,
      messageLength: clean.message.length
    });

    await forwardWebhookIfConfigured(clean, requestId);

    return jsonResponse(
      200,
      {
        ok: true,
        requestId,
        message: 'Talebiniz başarıyla alındı. VeraTech Solar Enerji ekibi en kısa sürede sizinle iletişime geçecektir.'
      },
      allowedOrigin,
      rateInfo
    );
  } catch {
    logEvent('error', 'internal_handler_error', { requestId, ipHash });
    return jsonResponse(500, {
      ok: false,
      error: 'Talebiniz işlenirken beklenmeyen bir sunucu hatası oluştu.'
    });
  }
}

export async function OPTIONS(request) {
  const requestId = `VT-${randomUUID().slice(0, 8).toUpperCase()}`;
  const ipHash = hashIp(getClientIp(request));
  const csrfCheck = verifyOriginAndCsrf(request, requestId, ipHash);

  if (!csrfCheck.ok) {
    return jsonResponse(403, { ok: false, error: 'Yetkisiz ön kontrol (CORS preflight reddedildi).' });
  }

  const headers = baseSecurityHeaders(csrfCheck.origin);
  headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  headers.set('Access-Control-Allow-Headers', 'Content-Type');
  headers.set('Access-Control-Max-Age', '600');

  return new Response(null, { status: 204, headers });
}

function methodNotAllowed() {
  const headers = baseSecurityHeaders();
  headers.set('Allow', 'POST, OPTIONS');
  return new Response(JSON.stringify({ ok: false, error: 'Bu uç nokta yalnızca POST isteklerini kabul eder.' }), {
    status: 405,
    headers
  });
}

export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;
export const HEAD = methodNotAllowed;
