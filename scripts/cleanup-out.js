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
const crypto = require('crypto');

const OUT_DIR = path.join(__dirname, '..', 'out');
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const LASTMOD_MANIFEST_PATH = path.join(__dirname, 'sitemap-lastmod.json');
const DOMAIN = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.nkcabtaxi.com').replace(/\/+$/, '');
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

// Content-based sitemap <lastmod> synchronizer:
// Hashing built semantic HTML + image entries ensures <lastmod> ONLY updates when page content actually changes.
syncContentBasedSitemapLastmod();

const remaining = countFiles(OUT_DIR);
console.log(`✅ Removed ${removedCount} RSC .txt files. Total files remaining: ${remaining}`);
console.log('✅ Build complete — Netlify has no file count limit.');

function extractSemanticContentHash(html, xmlImagePart) {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
  const robotsMatch = html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)["']/i);
  const canonicalMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i);
  const ldJsonMatches = html.match(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi) || [];
  const mainMatch = html.match(/<main[\s\S]*?<\/main>/i) || html.match(/<body[\s\S]*?<\/body>/i);

  let mainNormalized = mainMatch ? mainMatch[0] : html;
  // Strip build-specific Next.js script chunk/build-id tokens so unrelated asset hashes don't bump lastmod.
  mainNormalized = mainNormalized
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/\/_next\/static\/[^\s"'<>]+/g, '/_next/static/ASSET')
    .replace(/\s+/g, ' ')
    .trim();

  const fingerprint = JSON.stringify({
    title: titleMatch ? titleMatch[1].trim() : '',
    desc: descMatch ? descMatch[1].trim() : '',
    robots: robotsMatch ? robotsMatch[1].trim() : '',
    canonical: canonicalMatch ? canonicalMatch[1].trim() : '',
    ldJson: ldJsonMatches.map(s => s.trim()),
    main: mainNormalized,
    images: (xmlImagePart || '').replace(/\s+/g, ' ').trim(),
  });

  return crypto.createHash('sha256').update(fingerprint).digest('hex');
}

function resolveOutHtmlPath(locUrl) {
  let pathname = locUrl.startsWith(DOMAIN) ? locUrl.slice(DOMAIN.length) : locUrl;
  pathname = pathname.replace(/^\/+|\/+$/g, '');
  if (!pathname) return path.join(OUT_DIR, 'index.html');
  const candidate = path.join(OUT_DIR, pathname, 'index.html');
  if (fs.existsSync(candidate)) return candidate;
  const htmlFile = path.join(OUT_DIR, `${pathname}.html`);
  return htmlFile;
}

function syncContentBasedSitemapLastmod() {
  const outSitemapDir = path.join(OUT_DIR, 'sitemap');
  const pubSitemapDir = path.join(PUBLIC_DIR, 'sitemap');
  if (!fs.existsSync(outSitemapDir)) return;

  let prevManifest = {};
  if (fs.existsSync(LASTMOD_MANIFEST_PATH)) {
    try {
      prevManifest = JSON.parse(fs.readFileSync(LASTMOD_MANIFEST_PATH, 'utf8'));
    } catch {
      prevManifest = {};
    }
  }

  const todayIso = new Date().toISOString().split('T')[0] + 'T00:00:00.000Z';
  const nextManifest = {};
  let unchangedCount = 0;
  let updatedCount = 0;
  const sitemapChunkMaxLastmod = {};

  const sitemapFiles = fs.readdirSync(outSitemapDir)
    .filter(f => f.endsWith('.xml'))
    .sort((a, b) => parseInt(a, 10) - parseInt(b, 10));

  for (const file of sitemapFiles) {
    const outXmlPath = path.join(outSitemapDir, file);
    const xml = fs.readFileSync(outXmlPath, 'utf8');
    let chunkMaxLastmod = '';

    const updatedXml = xml.replace(/<url>([\s\S]*?)<\/url>/g, (fullBlock, inner) => {
      const locMatch = inner.match(/<loc>(.*?)<\/loc>/);
      if (!locMatch) return fullBlock;
      const loc = locMatch[1].trim();
      const htmlPath = resolveOutHtmlPath(loc);
      if (!fs.existsSync(htmlPath)) {
        console.error(`❌ CRITICAL: Sitemap URL ${loc} has no built HTML at ${htmlPath}`);
        process.exit(1);
      }
      const html = fs.readFileSync(htmlPath, 'utf8');
      const robotsMeta = html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)["']/i);
      if (robotsMeta && /\bnoindex\b/i.test(robotsMeta[1])) {
        console.error(`❌ CRITICAL: Sitemap URL ${loc} is marked noindex in built HTML — aborting!`);
        process.exit(1);
      }

      const imagesOnly = (inner.match(/<image:image>[\s\S]*?<\/image:image>/g) || []).join('\n');
      const hash = extractSemanticContentHash(html, imagesOnly);
      const prevEntry = prevManifest[loc];
      let lastmod;
      if (prevEntry && prevEntry.hash === hash && prevEntry.lastmod) {
        lastmod = prevEntry.lastmod;
        unchangedCount++;
      } else {
        lastmod = todayIso;
        updatedCount++;
      }
      nextManifest[loc] = { hash, lastmod };
      if (!chunkMaxLastmod || lastmod > chunkMaxLastmod) chunkMaxLastmod = lastmod;

      return fullBlock.replace(/<lastmod>.*?<\/lastmod>/, `<lastmod>${lastmod}</lastmod>`);
    });

    sitemapChunkMaxLastmod[file] = chunkMaxLastmod || todayIso;
    fs.writeFileSync(outXmlPath, updatedXml);
    const pubXmlPath = path.join(pubSitemapDir, file);
    if (fs.existsSync(pubSitemapDir)) fs.writeFileSync(pubXmlPath, updatedXml);
  }

  // Update sitemap_index.xml and sitemap.xml so each chunk's <lastmod> reflects only its latest changed URL
  for (const indexName of ['sitemap_index.xml', 'sitemap.xml']) {
    const outIndexPath = path.join(OUT_DIR, indexName);
    if (!fs.existsSync(outIndexPath)) continue;
    const indexXml = fs.readFileSync(outIndexPath, 'utf8');
    const updatedIndexXml = indexXml.replace(/<sitemap>([\s\S]*?)<\/sitemap>/g, (block, inner) => {
      const locMatch = inner.match(/<loc>.*?\/sitemap\/([^<]+\.xml)<\/loc>/);
      if (!locMatch) return block;
      const chunkFile = locMatch[1].trim();
      const lm = sitemapChunkMaxLastmod[chunkFile] || todayIso;
      return block.replace(/<lastmod>.*?<\/lastmod>/, `<lastmod>${lm}</lastmod>`);
    });
    fs.writeFileSync(outIndexPath, updatedIndexXml);
    fs.writeFileSync(path.join(PUBLIC_DIR, indexName), updatedIndexXml);
  }

  const sortedManifest = {};
  Object.keys(nextManifest).sort().forEach(k => { sortedManifest[k] = nextManifest[k]; });
  fs.writeFileSync(LASTMOD_MANIFEST_PATH, JSON.stringify(sortedManifest, null, 2));
  console.log(`✅ Content-based sitemap lastmod synced: ${updatedCount} updated, ${unchangedCount} preserved unchanged.`);
}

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
