import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const sites = [
  { id: 'ridge', url: 'https://ridge-dental-studio-i2o174ui4-mohdyakubiitjee-6587s-projects.vercel.app/' },
  { id: 'aurum', url: 'https://aurum-dental-studio-mohdyakubiitjee-6587s-projects.vercel.app/' },
  { id: 'cubbon', url: 'https://banglore-dental-clinic-mohdyakubiitjee-6587s-projects.vercel.app/' },
  { id: 'bright-smiles', url: 'https://bright-smiles-dental-studio-mohdyakubiitjee-6587s-projects.vercel.app/' },
  { id: 'smile-mantra', url: 'https://smile-mantra-dental-care-mohdyakubiitjee-6587s-projects.vercel.app/' },
  { id: 'smile-care', url: 'https://prayag-dental-clinic-mohdyakubiitjee-6587s-projects.vercel.app/' },
  { id: 'bridge', url: 'https://bridge-dental-clinic-site.vercel.app/' },
];

const outDir = path.resolve('public/screenshots');
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

for (const site of sites) {
  try {
    console.log(`Navigating to ${site.id} -> ${site.url}`);
    await page.goto(site.url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(1200); // let animations/fonts settle
    const outPath = path.join(outDir, `${site.id}.jpg`);
    await page.screenshot({ path: outPath, type: 'jpeg', quality: 82 });
    console.log(`  saved ${outPath}`);
  } catch (err) {
    console.error(`  FAILED ${site.id}: ${err.message}`);
  }
}

await browser.close();
console.log('Done.');
