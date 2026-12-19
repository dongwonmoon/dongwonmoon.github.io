# EDITORIAL_GUIDE.md — DONGWON Journal 운영 매뉴얼

이 문서는 **dongwonmoon.github.io** 블로그를 동원(Dongwon)님의 취향과 일관된 에디토리얼 톤으로 운영하기 위한 기준서입니다. 사용자가 짧은 메모, 사진 설명, 책 제목, 착장 리스트 등 **소재**를 주면, 이 가이드에 따라 글을 기획·작성·시각화·검수·발행합니다.

---

## 1. 브랜드 아이덴티티

- **이름**: `DONGWON — JOURNAL & ARCHIVE`
- **핵심 주제**:
  - `reading` (독서 / Library) — 책에서 건져 올린 문장, 여백 메모, 다시 읽기의 기록
  - `daily` (일상 / Dispatch) — 서울의 오후, 카페, 산책길, 계절의 속도
  - `fashion` (패션 / Wardrobe) — 소재의 밀도, 오래 입는 기본기, 계절의 실루엣
  - `etc` (메모 / Index) — 아직 분류하기 이른 단상, 공간, 음악, 오브제
- **레퍼런스 무드**: *Kinfolk*, *Cereal*, *Monocle*, 조용한 독립 출판 에세이
- **컬러 언어**: 따뜻한 종이(Warm Paper `#F7F5F0`), 먹색 잉크(`#1A1918`), 절제된 테라코타 브릭 액센트(`#8C4A32`). 순백(`#FFFFFF`)·순흑(`#000000`) 및 과한 채도는 사용하지 않습니다.

---

## 2. 한국어 에디토리얼 문체 가이드

1. **담백하고 차분한 존댓말 (`~합니다`, `~였습니다`, `~입니다`)**을 기본으로 합니다.
2. **구체적인 감각과 장면**으로 시작하세요. (시간대, 빛의 각도, 원단의 질감, 커피 온도, 페이지 여백 등)
3. **짧은 문단**: 모바일 가독성을 위해 한 문단은 2~4문장 이내로 유지합니다.
4. **과잉 수식·클리셰 금지**:
   - 피할 표현: 느낌표 남발(`!`), `결론적으로`, `오늘은 ~에 대해 알아보겠습니다`, `~하는 것이 중요합니다`, `힐링`, `갓생`, `인생템`, `대박`, 이모지 남발.
   - 선호 표현: 짧고 절제된 인용구(`>`), 담백한 소제목(`##`), 실제 경험에 기댄 관찰.
5. **사실 존중**: 사용자가 주지 않은 구체적 경험(특정 브랜드명, 가격, 동행인 등)을 함부로 지어내지 말고, 모호한 부분은 자연스럽게 질문하거나 중립적인 에세이 문장으로 정리합니다.

---

## 3. 포스트 Frontmatter 스키마

모든 글은 `src/content/posts/YYYY-MM-DD-slug.md` 경로에 저장합니다.

```yaml
---
title: "제목 (간결하고 서정적인 한 줄)"
subtitle: "선택: 제목을 받쳐 주는 부제"
description: "목록 카드와 SEO에 노출되는 1~2문장 요약"
pubDate: 2026-12-20
category: reading # reading | daily | fashion | etc
tags: ["독서", "겨울", "산문"]
cover: "/images/editorial/YYYY-MM-DD-slug.jpg"
coverAlt: "시각 장애 독자를 위한 정확한 한국어 이미지 설명"
coverCaption: "Short minimal English or Korean caption."
coverAspect: landscape # landscape (4:3) | portrait (3:4, 패션 추천) | square (1:1)
featured: false # 홈 히어로에 띄울 글만 true (항상 최신 1개 권장)
draft: false # 초안은 true (production 빌드에서 자동 제외)
issue: "NO. 05"

# 카테고리별 선택 메타데이터 (해당 카테고리일 때 본문 상단 정보 카드로 자동 노출)
book:
  title: "책 제목"
  author: "저자"
  publisher: "출판사 (선택)"
  quote: "가장 오래 남은 문장 한 줄"

fashion:
  season: "2026 Autumn / Winter"
  fabric: "Heavyweight Wool · Cotton"
  items:
    - "Charcoal Overcoat"
    - "White Oxford Shirt"

daily:
  location: "Seoul · 성수동"
  weather: "맑음, 3°C"
  mood: "차분한 오후"
---
```

---

## 4. 커버 이미지 & Nano Banana 프롬프트 공식

사용자가 직접 사진을 주지 않은 경우, `image-generator` (Nano Banana)로 블로그 톤에 맞는 이미지를 생성해 `public/images/editorial/`에 저장합니다.

### 공통 스타일 블록 (모든 프롬프트 끝에 포함)
```text
analog 35mm Kodak Portra 400 editorial photography, Kinfolk and Cereal magazine aesthetic,
warm cream / oatmeal / natural oak / stone / charcoal neutral palette,
soft natural window light, subtle film grain, quiet calm atmosphere,
strictly NO text, NO letters, NO logos, NO watermarks, NO signage anywhere in the image.
```

### 비율 기준
- `reading`, `daily`, `etc`: **4:3 landscape** (`coverAspect: landscape`)
- `fashion`: **3:4 portrait** (`coverAspect: portrait`)

---

## 5. 소재 → 발행 표준 워크플로

1. **소재 접수**: 사용자의 메모/대화에서 핵심 카테고리, 포인트, 감정선을 파악합니다.
2. **초안 스캐폴드**:
   ```bash
   pnpm new-post <category> <slug>
   ```
3. **글 작성**: 위 문체 가이드에 맞춰 자연스럽고 여백 있는 에세이를 작성합니다.
4. **커버 이미지 준비**: 사용자 사진을 최적화해 넣거나, Nano Banana로 톤을 맞춘 이미지를 생성해 `public/images/editorial/`에 저장합니다.
5. **빌드 & 검증**:
   ```bash
   pnpm build
   ```
   타입 오류, 프론트매터 스키마 오류, 깨진 이미지 경로가 없는지 확인합니다.
6. **승인 후 배포**: 사용자가 로컬 미리보기나 초안을 확인하고 OK하면 `git commit` 후 `git push origin main` 하여 GitHub Actions로 자동 배포합니다.
