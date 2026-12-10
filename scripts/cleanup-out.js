/**
 * scripts/cleanup-out.js
 *
 * Postbuild cleanup for static export builds.
 * Removes Next.js RSC payload .txt files from ./out/ SUBDIRECTORIES ONLY —
 * they are only needed for client-side navigation in ISR mode, which we don't use.
 *
 * IMPORTANT: We must NOT delete root-level .txt files such as:
 *   - robots.txt  (critical for Google indexing — 404 = total SEO failure)
 *   - *.txt       (IndexNow API key files)
 *
 * RSC payload .txt files live in subdirectories (e.g. out/routes/*.txt),
 * never at the root level, so skipping root-level .txt is safe.
 */

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'out');
let removedCount = 0;

// Root-level and .well-known .txt files that MUST be preserved (never delete these)
const PRESERVE_ROOT_TXT = new Set([
  'robots.txt',
  'llms.txt',
  'llms-full.txt',
  'b8e4c2a1f3d7e9b0.txt',
  'index.txt',
]);

// Primary navigation directory index.txt payloads preserved (~22 tiny files) so
// client-side Next.js router prefetches never log 404 console errors in Lighthouse/users.
const PRESERVE_NAV_INDEX_TXT = new Set([
  'about/index.txt',
  'blog/index.txt',
  'contact/index.txt',
  'faq/index.txt',
  'fare-chart/index.txt',
  'fleet/index.txt',
  'kolkata/index.txt',
  'routes/index.txt',
  'services/index.txt',
  'services/local-taxi/index.txt',
  'services/outstation/index.txt',
  'services/one-way/index.txt',
  'services/round-trip/index.txt',
  'services/airport-transfer/index.txt',
  'services/wedding-car-rental/index.txt',
  'services/corporate-car-rental/index.txt',
  'tours/index.txt',
  'west-bengal/index.txt',
  'jharkhand/index.txt',
  'odisha/index.txt',
  'bihar/index.txt',
  'uttar-pradesh/index.txt',
]);

function cleanDir(dir, isRoot = false) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const isWellKnown = path.basename(dir) === '.well-known';

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      cleanDir(fullPath, false); // Never root after first level
    } else if (entry.name.endsWith('.txt')) {
      const relUnix = path.relative(OUT_DIR, fullPath).replace(/\\/g, '/');
      // Preserve robots.txt, llms.txt, llms-full.txt, .well-known/llms.txt, top-level nav index.txt, and 32-hex verification files
      const keepRoot = isRoot && (PRESERVE_ROOT_TXT.has(entry.name) || /^[a-f0-9]{16,32}\.txt$/.test(entry.name));
      const keepNav = PRESERVE_NAV_INDEX_TXT.has(relUnix);
      const keepWellKnown = isWellKnown && entry.name === 'llms.txt';
      if (keepRoot || keepNav || keepWellKnown) {
        console.log(`  ✅ Preserved: ${relUnix}`);
        continue;
      }
      try {
        fs.unlinkSync(fullPath);
        removedCount++;
      } catch {
        // ignore — file may already be gone
      }
    }
  }
}

console.log('🧹 Cleaning ./out/ — removing RSC payload .txt files (preserving robots, llms & verification .txt)...');
cleanDir(OUT_DIR, true);

// Verify critical crawl & AI search discovery files survived
const requiredOutFiles = [
  'robots.txt',
  'llms.txt',
  'llms-full.txt',
  'facts.json',
  'sitemap.xml',
  'sitemap_index.xml',
  path.join('.well-known', 'llms.txt'),
  path.join('.well-known', 'facts.json'),
];
for (const rel of requiredOutFiles) {
  const full = path.join(OUT_DIR, rel);
  if (!fs.existsSync(full)) {
    console.error(`❌ CRITICAL: ${rel} missing from out/ — AI Search / search crawler discovery degraded!`);
    console.error('   Run: node scripts/generate-static-files.js  then  next build  again.');
    process.exit(1);
  }
}
console.log('✅ Verified robots.txt, llms.txt, llms-full.txt, facts.json, .well-known & sitemaps present in out/');

const remaining = countFiles(OUT_DIR);
console.log(`✅ Removed ${removedCount} RSC .txt files. Total files remaining: ${remaining}`);
console.log('✅ Build complete — Netlify has no file count limit.');

function countFiles(dir) {
  if (!fs.existsSync(dir)) return 0;
  let count = 0;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      count += countFiles(path.join(dir, entry.name));
    } else {
      count++;
    }
  }
  return count;
}
