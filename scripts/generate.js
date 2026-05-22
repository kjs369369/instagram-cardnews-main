/**
 * 인스타그램 카드뉴스 자동 생성기
 * - content/cards.json 읽기
 * - 카드 타입별 템플릿 적용 (cover/content/cta)
 * - 1080x1350 PNG로 캡처
 * - output/ 폴더에 저장
 *
 * 실행: node scripts/generate.js
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TEMPLATE_DIR = path.join(ROOT, 'templates');

// --- CLI 인자: 입력 파일 경로 ---
// 사용 예) node scripts/generate.js content/cards-01-web-vs-app.json
const inputArg = process.argv[2];
const CONTENT_PATH = inputArg
  ? (path.isAbsolute(inputArg) ? inputArg : path.resolve(inputArg))
  : path.join(ROOT, 'content', 'cards.json');

// 출력 폴더는 입력 파일명에서 자동 도출
// cards.json → output/, cards-01-web-vs-app.json → output/01-web-vs-app/
const inputBasename = path.basename(CONTENT_PATH, '.json');
const subdir = inputBasename.replace(/^cards-?/, '');
const OUTPUT_DIR = subdir
  ? path.join(ROOT, 'output', subdir)
  : path.join(ROOT, 'output');

// 출력 폴더 보장
if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

// 템플릿 로드 (1회만)
const templates = {
  cover: fs.readFileSync(path.join(TEMPLATE_DIR, 'cover.html'), 'utf-8'),
  content: fs.readFileSync(path.join(TEMPLATE_DIR, 'content.html'), 'utf-8'),
  mission: fs.readFileSync(path.join(TEMPLATE_DIR, 'mission.html'), 'utf-8'),
  challenge: fs.readFileSync(path.join(TEMPLATE_DIR, 'challenge.html'), 'utf-8'),
  cta: fs.readFileSync(path.join(TEMPLATE_DIR, 'cta.html'), 'utf-8'),
};

// 치환 함수: {{key}} → value
function fillTemplate(html, data) {
  return html.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    const val = data[key];
    if (val === undefined || val === null) return '';
    // 줄바꿈을 <br>로 변환
    return String(val).replace(/\n/g, '<br>');
  });
}

(async () => {
  console.log('🎨 인스타그램 카드뉴스 생성 시작...\n');
  console.log(`📂 입력: ${path.relative(ROOT, CONTENT_PATH)}`);
  console.log(`📁 출력: ${path.relative(ROOT, OUTPUT_DIR)}\n`);

  // 콘텐츠 로드
  const raw = fs.readFileSync(CONTENT_PATH, 'utf-8');
  const { meta, cards } = JSON.parse(raw);
  console.log(`📋 시리즈: ${meta.series}`);
  if (meta.episode) console.log(`🎬 ${meta.episode}회차: ${meta.episodeTitle || ''}`);
  console.log(`📱 채널: ${meta.channel}`);
  console.log(`📊 총 ${cards.length}장 생성 예정\n`);

  // 브라우저 실행
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1080, height: 1350 },
    deviceScaleFactor: 2, // 2배 해상도 (선명도 향상)
  });

  for (const card of cards) {
    const tpl = templates[card.type];
    if (!tpl) {
      console.warn(`⚠️  알 수 없는 카드 타입: ${card.type} (page ${card.page})`);
      continue;
    }

    // 치환 데이터에 채널 정보 자동 주입
    const data = { ...card, channel: meta.channel };
    const html = fillTemplate(tpl, data);

    const page = await context.newPage();
    await page.setContent(html, { waitUntil: 'networkidle' });
    // 폰트 로딩 안정화
    await page.waitForTimeout(800);

    const filename = `card-${String(card.page).padStart(2, '0')}.png`;
    const filepath = path.join(OUTPUT_DIR, filename);
    await page.screenshot({
      path: filepath,
      clip: { x: 0, y: 0, width: 1080, height: 1350 },
    });
    await page.close();

    console.log(`✅ ${filename}  (${card.type}: ${card.title || card.badge || ''})`);
  }

  await browser.close();

  console.log(`\n🎉 완료! ${cards.length}장 → ${OUTPUT_DIR}`);
  console.log('💡 인스타그램에 업로드하려면 순서대로 선택하세요.');
})();
