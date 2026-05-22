# 📸 메이TV 인스타그램 카드뉴스 자동 생성기

> 클로드코드(Claude Code)로 만든 1080×1350 카드뉴스 10장 자동 생성 프로젝트

---

## 🎯 핵심 가치

**`cards.json` 텍스트만 바꾸면, 5분 안에 카드뉴스 10장 완성**

---

## 🚀 빠른 시작 (3단계)

### 1단계: 설치 (최초 1회)

```bash
npm install
npx playwright install chromium
```

### 2단계: 콘텐츠 작성

`content/cards.json` 파일을 열어서 텍스트만 수정합니다.

### 3단계: 실행

```bash
node scripts/generate.js
```

→ `output/` 폴더에 `card-01.png` ~ `card-10.png` 생성 완료!

---

## 📁 폴더 구조

```
instagram-cardnews/
├── CLAUDE.md              # 클로드코드 작업 지침서
├── README.md              # 이 파일
├── package.json
├── templates/
│   ├── cover.html         # 표지 (1번)
│   ├── content.html       # 본문 (2~9번)
│   └── cta.html           # CTA (10번)
├── content/
│   └── cards.json         # ← 여기만 수정!
├── scripts/
│   └── generate.js
└── output/                # 결과 PNG 저장
```

---

## ✏️ cards.json 구조

```json
{
  "meta": {
    "series": "시리즈 이름",
    "channel": "@AICLab_TV",
    "totalPages": 10
  },
  "cards": [
    { "page": 1,  "type": "cover",   "title": "...", ... },
    { "page": 2,  "type": "content", "number": "01", "title": "...", "body": "..." },
    ...
    { "page": 10, "type": "cta",     "title": "...", "channel": "..." }
  ]
}
```

### 카드 타입 3종

| type | 사용 | 필수 필드 |
|------|------|----------|
| `cover` | 1번 카드 | badge, title, subtitle, highlight |
| `content` | 2~9번 카드 | number, subtitle, title, body |
| `cta` | 10번 카드 | title, subtitle, homepage, email, book |

---

## 🎨 디자인 시스템

| 항목 | 값 |
|------|---|
| 메인 컬러 | `#1a2332` 딥네이비 |
| 포인트 컬러 | `#d4af37` 골드 |
| 배경 컬러 | `#f5f1e8` 아이보리 |
| 폰트 | Pretendard Variable |
| 사이즈 | 1080 × 1350px |

디자인을 바꾸려면 각 템플릿 HTML 상단의 `:root { }` CSS 변수를 수정하세요.

---

## 🔄 재사용 워크플로우

### 시나리오 1: 새 주제로 카드뉴스 만들기
1. `content/cards.json` 백업 (예: `cards-geo.json`으로 이름 변경)
2. 새로 `cards.json` 작성
3. `node scripts/generate.js` 실행

### 시나리오 2: 유튜브 영상 연동
1. 클로드에게 "유튜브 스크립트로 카드뉴스 10장 만들어줘" 요청
2. `youtube-script-to-3pack` 스킬이 cards.json 자동 생성
3. 클로드코드로 이 프로젝트 실행 → PNG 10장 완성

### 시나리오 3: 시리즈 제작
- `content/` 폴더에 `cards-01.json`, `cards-02.json` … 생성
- generate.js에 `--input` 옵션 추가하여 분기 (확장 가능)

---

## 💡 클로드코드에서 사용하기

프로젝트 폴더에서 클로드코드를 실행하면:

```bash
cd instagram-cardnews
claude
```

클로드에게 다음과 같이 요청할 수 있습니다:

- "GEO 마케팅 주제로 새 카드뉴스 콘텐츠 작성해줘"
- "표지 디자인을 좀 더 미니멀하게 바꿔줘"
- "본문 카드에 진행 표시줄 추가해줘"
- "유튜브 스크립트 파일 읽어서 cards.json 만들어줘"

CLAUDE.md를 자동으로 읽고 프로젝트 컨텍스트를 이해합니다.

---

## ⚠️ 문제 해결

### Q. 폰트가 깨져 보여요
A. `npx playwright install chromium` 재실행 후 다시 시도

### Q. 한글이 제대로 안 나와요
A. Pretendard CDN 로딩 대기 시간을 늘려보세요 (generate.js 내 `waitForTimeout` 값)

### Q. 카드 비율이 이상해요
A. 인스타그램 권장 사이즈는 1080×1350 (4:5)입니다. viewport 설정 확인

---

## 👤 제작자

- **김진수 (May 작가)** - AICLab 소장 / 메이랜드AI비즈랩 CEO
- **브랜드**: AI활용교육 & GEO마케팅전문가
- **유튜브**: [@AICLab_TV](https://www.youtube.com/@AICLab_TV)
- **저서**: 《이것이 GEO마케팅이다》

---

## 📄 라이선스

MIT License - 자유롭게 수정·재배포 가능
