/**
 * OG 이미지 캡처 스크립트 (Phase 1 + Phase 2 둘 다 처리)
 *
 * 실행: node scripts/capture-og.js
 * 결과: ../instagram-cardnews-main/og.png
 *      ../instagram-cardnews-builder/og.png
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BUILDER = path.resolve(ROOT, '..', 'instagram-cardnews-builder');

const TARGETS = [
  { source: path.join(ROOT, 'og-source.html'),    out: path.join(ROOT, 'og.png'),    name: 'Phase 1 (main)' },
  { source: path.join(BUILDER, 'og-source.html'), out: path.join(BUILDER, 'og.png'), name: 'Phase 2 (builder)' },
];

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 2,
  });

  for (const t of TARGETS) {
    if (!fs.existsSync(t.source)) {
      console.warn(`⚠️  소스 없음: ${t.source}`);
      continue;
    }
    const html = fs.readFileSync(t.source, 'utf-8');
    const page = await context.newPage();
    await page.setContent(html, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800); // 폰트 안정화
    await page.screenshot({
      path: t.out,
      clip: { x: 0, y: 0, width: 1200, height: 630 },
    });
    await page.close();
    console.log(`✅ ${t.name} → ${path.relative(ROOT, t.out)}`);
  }

  await browser.close();
  console.log('\n🎉 OG 이미지 2장 생성 완료');
})();
