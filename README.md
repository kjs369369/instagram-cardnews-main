# 📸 GEO 생존전략 카드뉴스 — 코드로 만드는 카드뉴스 자동화

> 메이TV가 **클로드코드**로 만든 인스타 카드뉴스 자동 생성 시스템.
> 클로드코드 + AI활용 강의의 **실습 결과물 + 학습 교재**입니다.

🌐 **라이브 사이트**: https://instagram-cardnews-geo.vercel.app
📁 **자매 프로젝트** (노코드 웹 빌더): https://instagram-cardnews-builder.vercel.app

![GEO 생존전략](og.png)

---

## 🎯 이 프로젝트의 두 가지 역할

### 1️⃣ 메이TV 콘텐츠 — 'GEO 생존전략' 카드뉴스 10장
검색이 사라지는 AI 시대, 살아남는 콘텐츠 6가지를 정리한 인스타 캐러셀.
→ [라이브 갤러리 보러가기](https://instagram-cardnews-geo.vercel.app)

### 2️⃣ 강의 교재 — '코드로 만드는 자동화'의 교과서적 예시
- `cards.json` 텍스트만 바꾸면 5분 안에 카드뉴스 10장 완성
- HTML 템플릿 + 데이터 분리 + Playwright 캡처 → **자동화의 3원칙**을 한 프로젝트에 담음
- 수강생이 fork해서 본인 콘텐츠로 만들기 좋은 깔끔한 베이스

---

## 🎓 강의에서 어떻게 활용하는가

### 강의 흐름 (예시 1시간)

| 시간 | 단계 | 보여줄 것 |
|------|------|----------|
| 0~5분 | **결과부터 보여주기** | 라이브 사이트 + 인스타에 올라간 실제 카드뉴스 |
| 5~15분 | **클론 + 설치** | `git clone` → `npm install` → 첫 실행으로 카드 10장 받기 |
| 15~30분 | **데이터만 바꿔보기** | `cards.json` 한 곳 수정 → 다시 실행 → 결과 확인 (수정 ↔ 결과 사이클 체험) |
| 30~45분 | **템플릿 살펴보기** | `templates/*.html` 5종 구조 분석 + CSS 변수로 컬러 변경 |
| 45~60분 | **본인 콘텐츠로 만들기** | 수강생 각자 주제로 10장 만들어보기 |

### 학습 포인트 (이 프로젝트로 배우는 것들)

```
✅ 데이터(콘텐츠) ↔ 디자인(템플릿) 분리의 가치
✅ {{변수}} 치환 패턴 — 가장 단순한 템플릿 엔진
✅ Playwright로 HTML → PNG 자동 캡처
✅ 한 번 만든 시스템으로 콘텐츠 N개 양산하는 워크플로우
✅ Pretendard CDN + CSS 변수로 디자인 시스템 관리
```

---

## 🚀 빠른 시작 (수강생용)

### 1단계: 설치 (최초 1회)
```bash
git clone https://github.com/kjs369369/instagram-cardnews-main.git
cd instagram-cardnews-main
npm install
npx playwright install chromium
```

### 2단계: 콘텐츠 작성
`content/cards.json` 파일을 열어서 텍스트만 수정합니다. 디자인은 손대지 않아도 됩니다.

### 3단계: 실행
```bash
node scripts/generate.js
```
→ `output/` 폴더에 `card-01.png` ~ `card-10.png` 자동 생성

### 4단계: 인스타 업로드
`output/` 폴더의 10장을 순서대로 선택해 캐러셀로 게시.

---

## 📁 폴더 구조

```
instagram-cardnews-main/
├── 📜 index.html              # 라이브 갤러리 페이지 (Vercel)
├── 🎨 og.png                  # OG 미리보기 (1200×630)
├── 🛠 scripts/
│   ├── generate.js            # 카드뉴스 자동 캡처
│   └── capture-og.js          # OG 이미지 캡처
├── 🖼 templates/              # 5종 HTML 템플릿
│   ├── cover.html             # 표지 (1번)
│   ├── content.html           # 본문 (2~9번)
│   ├── challenge.html         # 질문/도발 카드
│   ├── mission.html           # 미션/체크리스트 카드
│   └── cta.html               # CTA (10번)
├── 📝 content/                # 카드 텍스트 (수강생이 수정하는 곳)
│   ├── cards.json
│   ├── cards-geo-survival.json    # 라이브 사이트 콘텐츠
│   └── cards-geo-summary.json     # 또 다른 예시
├── 📦 output/                 # 결과 PNG 저장
└── 🎨 og-source.html          # OG 이미지 디자인 (재캡처 가능)
```

---

## 📋 카드 5종 템플릿 한눈에

| 타입 | 용도 | 필수 필드 |
|------|------|----------|
| `cover` | 표지 (1번) | badge, title, subtitle, highlight |
| `content` | 본문 (2~9번) | number, subtitle, title, body |
| `challenge` | 질문·도발 | label, question, prize, arrow |
| `mission` | 미션·체크리스트 | label, title, requirements, steps, duration, callToAction |
| `cta` | 클로징 (10번) | title, subtitle, homepage, email, book |

각 카드 타입은 `cards.json`의 `type` 필드로 지정. 자세한 예시는 `content/cards-geo-survival.json`을 참고하세요.

---

## ✏️ cards.json 작성 예시

```json
{
  "meta": {
    "series": "GEO 마케팅 시리즈",
    "channel": "@AICLab_TV",
    "totalPages": 10
  },
  "cards": [
    {
      "page": 1,
      "type": "cover",
      "badge": "GEO 생존전략",
      "title": "검색이 사라지는\n시대",
      "subtitle": "AI가 답을 대신 말하는 지금,\n살아남는 콘텐츠는 따로 있다",
      "highlight": "6가지 핵심 전략"
    },
    {
      "page": 2,
      "type": "challenge",
      "label": "잠깐, 질문 하나",
      "question": "당신의 글,\nChatGPT가\n인용하고 있나요?",
      "prize": "인용되지 않으면\n존재하지 않는 것과 같습니다",
      "arrow": "↓"
    }
    // ... 8장 더
  ]
}
```

---

## 🎨 디자인 시스템

| 항목 | 값 |
|------|---|
| 사이즈 | **1080 × 1350px** (인스타 4:5 세로) |
| 메인 컬러 | `#1a2332` 딥네이비 |
| 포인트 컬러 | `#d4af37` 골드 |
| 배경 컬러 | `#f5f1e8` 아이보리 |
| 폰트 | Pretendard Variable (CDN) |

**컬러 변경**: 각 템플릿 HTML 상단의 `:root { }` CSS 변수 3개만 바꾸면 전체 디자인이 갈아입어집니다.

---

## 🔄 강의에서 자주 묻는 질문 (FAQ)

**Q. 다른 주제로 만들고 싶어요.**
A. `content/cards-새주제.json`으로 새로 만들고 `node scripts/generate.js content/cards-새주제.json` 실행. 자동으로 `output/새주제/` 폴더에 분리 저장됩니다.

**Q. 본인 브랜드 컬러로 바꾸려면?**
A. `templates/*.html` 각 파일 상단의 `:root` CSS 변수에서 `--navy`, `--gold`, `--ivory` 3개만 변경.

**Q. 폰트가 깨져 보여요.**
A. `npx playwright install chromium` 재실행. 한글이 안 나오면 `generate.js`의 `waitForTimeout(800)`을 1500으로 늘려보세요.

**Q. 카드 수를 늘리고 싶어요.**
A. `cards.json`의 `cards` 배열에 더 추가하면 됩니다. 단, 인스타 캐러셀 최대는 10장입니다.

**Q. 텍스트로만 만들기는 코드가 부담스러워요.**
A. **노코드 웹 빌더**를 쓰세요 → https://instagram-cardnews-builder.vercel.app

---

## 🔗 자매 프로젝트

| 프로젝트 | URL | 누구한테 좋은지 |
|---------|-----|----------------|
| **이 프로젝트 (코드 버전)** | [GitHub](https://github.com/kjs369369/instagram-cardnews-main) | 개발 학습 + 자동화 응용 + 본인 시스템 구축 |
| **노코드 빌더 (웹 버전)** | [라이브](https://instagram-cardnews-builder.vercel.app) | 코드 부담 없이 즉시 만들기 |

같은 카드 디자인을 두 가지 방법으로 — 강의에서는 **결과를 먼저 보여주고(코드 버전), 즉시 만들어보기(웹 버전)** 순서로 활용하면 효과적입니다.

---

## 🔧 기술 스택

| 영역 | 기술 |
|------|------|
| 자동화 | Node.js + [Playwright](https://playwright.dev/) (chromium) |
| 디자인 | Pretendard Variable (CDN), 순수 HTML/CSS |
| 호스팅 | Vercel (정적 사이트, 빌드 단계 없음) |
| OG 이미지 | Playwright로 1200×630 캡처 |

---

## 👤 운영자

- **김진수 (May 작가)** — AICLab 소장 / 메이랜드AI비즈랩 CEO
- **브랜드**: AI활용교육 & GEO마케팅전문가
- **유튜브**: [@AICLab_TV](https://www.youtube.com/@AICLab_TV)
- **저서**: 《이것이 GEO마케팅이다》
- **이메일**: info@aiclab2020.com

---

## 📄 라이선스

MIT — 자유롭게 fork·수정·재배포. 강의 자료로 활용해도 좋습니다 (크레딧 부탁드려요).
