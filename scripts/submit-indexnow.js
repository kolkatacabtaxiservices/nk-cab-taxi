/**
 * IndexNow Batch Submission Script
 * Dynamically collects canonical indexable URLs from public/sitemap/*.xml
 * and submits them in batches to IndexNow (Bing, Yandex, Seznam, Naver).
 *
 * Usage: node scripts/submit-indexnow.js
 */
const fs = require('fs');
const path = require('path');

const DOMAIN = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.nkcabtaxi.com';
const INDEXNOW_KEY = 'f63a562479e04845a7090b84784a9e52';
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/IndexNow';
const SITEMAP_DIR = path.join(__dirname, '../public/sitemap');

function collectIndexableUrls() {
  if (!fs.existsSync(SITEMAP_DIR)) return [`${DOMAIN}/`];
  const xmlFiles = fs.readdirSync(SITEMAP_DIR).filter(f => f.endsWith('.xml')).sort();
  const urlSet = new Set();

  for (const file of xmlFiles) {
    const content = fs.readFileSync(path.join(SITEMAP_DIR, file), 'utf8');
    const matches = content.match(/<loc>([^<]+)<\/loc>/g) || [];
    for (const match of matches) {
      urlSet.add(match.replace(/<\/?loc>/g, '').trim());
    }
  }
  return Array.from(urlSet);
}

async function submitToIndexNow() {
  const urls = collectIndexableUrls();
  const host = new URL(DOMAIN).hostname;
  const CHUNK_SIZE = 1000;

  console.log(`\nIndexNow Batch Submission`);
  console.log(`Total canonical URLs discovered: ${urls.length}`);
  console.log(`Host: ${host}\n`);

  for (let i = 0; i < urls.length; i += CHUNK_SIZE) {
    const batch = urls.slice(i, i + CHUNK_SIZE);
    const payload = {
      host,
      key: INDEXNOW_KEY,
      keyLocation: `${DOMAIN}/${INDEXNOW_KEY}.txt`,
      urlList: batch,
    };

    try {
      const response = await fetch(INDEXNOW_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
      });
      console.log(`Batch ${Math.floor(i / CHUNK_SIZE) + 1} (${batch.length} URLs): ${response.status} ${response.statusText}`);
      if (response.status !== 200 && response.status !== 202) {
        console.log(`Response: ${await response.text()}`);
      }
    } catch (error) {
      console.error(`Error submitting batch:`, error);
    }
  }
}

submitToIndexNow();
