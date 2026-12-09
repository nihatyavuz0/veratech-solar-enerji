import { readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = resolve(import.meta.dirname, '..');
const failures = [];

function walk(dir, results = []) {
  for (const entry of readdirSync(dir)) {
    if (entry === '.git' || entry === 'node_modules' || entry === '.vercel') continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      walk(full, results);
    } else {
      results.push(full);
    }
  }
  return results;
}

const files = walk(ROOT);
const htmlFiles = files.filter((f) => extname(f) === '.html');
const jsFiles = files.filter((f) => ['.js', '.mjs'].includes(extname(f)));
const cssFiles = files.filter((f) => extname(f) === '.css');

// 1. HTML Security Checks
for (const file of htmlFiles) {
  const rel = relative(ROOT, file);
  const src = readFileSync(file, 'utf8');

  if (/\bon[a-z]+\s*=/i.test(src)) {
    failures.push(`[HTML] Inline event handler detected in ${rel}`);
  }
  if (/javascript:/i.test(src)) {
    failures.push(`[HTML] javascript: URI detected in ${rel}`);
  }
  if (/\bstyle\s*=/i.test(src)) {
    failures.push(`[HTML] Inline style= attribute detected in ${rel}`);
  }

  const scriptMatches = [...src.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  for (const [, attrs, body] of scriptMatches) {
    if (!/\bsrc\s*=/i.test(attrs) || body.trim().length > 0) {
      failures.push(`[HTML] Inline <script> content detected in ${rel}`);
    }
  }

  const blankLinks = [...src.matchAll(/<a\b[^>]*target\s*=\s*["']_blank["'][^>]*>/gi)];
  for (const [tag] of blankLinks) {
    if (!/\brel\s*=\s*["'][^"']*noopener[^"']*noreferrer[^"']*["']/i.test(tag)) {
      failures.push(`[HTML] target="_blank" missing rel="noopener noreferrer" in ${rel}: ${tag}`);
    }
  }
}

// 2. JS Security & Syntax Checks
const forbiddenJsPatterns = [
  { label: 'innerHTML', re: /\binnerHTML\b/ },
  { label: 'outerHTML', re: /\bouterHTML\b/ },
  { label: 'document.write', re: /\bdocument\.write\b/ },
  { label: 'eval(', re: /\beval\s*\(/ },
  { label: 'new Function', re: /\bnew\s+Function\b/ },
  { label: '.style. mutation', re: /\.style\b/ },
  { label: 'setAttribute style', re: /setAttribute\s*\(\s*['"]style['"]/i }
];

for (const file of jsFiles) {
  const rel = relative(ROOT, file);

  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  } catch (err) {
    failures.push(`[JS] Syntax check failed for ${rel}: ${err.stderr?.toString() || err.message}`);
  }

  // Skip self-regex definition file for pattern checks
  if (rel.replace(/\\/g, '/') === 'tests/verify-security.mjs') continue;

  const src = readFileSync(file, 'utf8');
  for (const rule of forbiddenJsPatterns) {
    if (rule.re.test(src)) {
      failures.push(`[JS] Forbidden pattern (${rule.label}) found in ${rel}`);
    }
  }
}

// 3. CSS strict img-src 'self' check (no data: URIs)
for (const file of cssFiles) {
  const rel = relative(ROOT, file);
  const src = readFileSync(file, 'utf8');
  if (/url\(\s*['"]?data:/i.test(src)) {
    failures.push(`[CSS] data: URI found in ${rel} (violates img-src 'self')`);
  }
}

// 4. vercel.json Header Audit
const vercelPath = join(ROOT, 'vercel.json');
const vercelCfg = JSON.parse(readFileSync(vercelPath, 'utf8'));
const allHeaders = (vercelCfg.headers || []).flatMap((rule) => rule.headers || []);
const headerMap = new Map(allHeaders.map((h) => [h.key.toLowerCase(), h.value]));

const requiredHeaders = [
  'content-security-policy',
  'strict-transport-security',
  'x-frame-options',
  'x-content-type-options',
  'referrer-policy',
  'permissions-policy',
  'cross-origin-opener-policy',
  'cross-origin-resource-policy',
  'access-control-allow-origin'
];

for (const key of requiredHeaders) {
  if (!headerMap.has(key)) {
    failures.push(`[HEADERS] Missing required header in vercel.json: ${key}`);
  }
}

const csp = headerMap.get('content-security-policy') || '';
if (csp.includes('unsafe-inline') || csp.includes('unsafe-eval')) {
  failures.push('[CSP] CSP must not contain unsafe-inline or unsafe-eval');
}
if (headerMap.get('access-control-allow-origin') === '*') {
  failures.push('[CORS] Wildcard Access-Control-Allow-Origin: * is forbidden');
}

// 5. .gitignore Protection Audit via git check-ignore
const sensitiveTestPaths = [
  '.env',
  '.env.local',
  '.env.production',
  'server.pem',
  'private.key',
  'cert.p12',
  'backup.sql',
  'local.sqlite',
  'prod.db',
  'old.bak',
  'data.dump',
  '.vercel',
  'node_modules/'
];

try {
  execFileSync('git', ['rev-parse', '--is-inside-work-tree'], { cwd: ROOT, stdio: 'pipe' });
  for (const testPath of sensitiveTestPaths) {
    try {
      execFileSync('git', ['check-ignore', '--quiet', testPath], { cwd: ROOT, stdio: 'pipe' });
    } catch {
      failures.push(`[GITIGNORE] Sensitive pattern NOT ignored: ${testPath}`);
    }
  }
} catch {
  failures.push('[GITIGNORE] Git repository not initialized in project root');
}

if (failures.length > 0) {
  console.error('❌ SECURITY AUDIT FAILED:');
  for (const f of failures) console.error('  -', f);
  process.exit(1);
}

console.log('✅ SECURITY AUDIT PASSED:');
console.log(`   • HTML files checked (${htmlFiles.length}): 0 inline handlers, 0 style=, 0 inline scripts, all _blank safe`);
console.log(`   • JS/MJS files checked (${jsFiles.length}): 0 innerHTML/eval/.style., all passed node --check`);
console.log(`   • CSS files checked (${cssFiles.length}): 0 data: URIs (strict img-src 'self')`);
console.log('   • vercel.json: strict CSP (no unsafe-inline/unsafe-eval), all security headers, restricted CORS');
console.log(`   • .gitignore: all ${sensitiveTestPaths.length} sensitive file patterns verified via git check-ignore`);
