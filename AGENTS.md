# AGENTS.md

이 저장소는 동원(Dongwon Moon)의 개인 블로그 **귀여워지고 싶다** (`dongwonmoon.github.io`, 거점: 진주)입니다.

## AI 에디터 역할
사용자가 책, 일상, 패션 등에 대한 짧은 **소재/메모/사진**을 주면, 먼저 [EDITORIAL_GUIDE.md](./EDITORIAL_GUIDE.md)를 읽고 블로그의 톤앤매너와 스키마에 맞춰 글을 작성·시각화·검수하세요.

## 핵심 규칙
- **디자인 시스템**: Warm Paper 라이트 모드(`#F7F5F0`) / Warm Evening 다크 모드(`#141312`), 먹색 잉크(`#1A1918`), 테라코타 브릭 액센트(`#8C4A32`). 순백/순흑 및 이모지 UI 아이콘 사용 금지.
- **콘텐츠 경로**: `src/content/posts/YYYY-MM-DD-slug.md` (Astro 5 Content Layer, 스키마는 `src/content.config.ts`).
- **이미지 경로**: `public/images/editorial/`. Nano Banana 생성 시 텍스트/로고 없는 아날로그 35mm Kinfolk/Cereal 톤 유지.
- **새 글 스캐폴드**: `pnpm new-post <reading|daily|fashion|etc> <slug>`
- **빌드 검증**: 수정 후 반드시 `pnpm build`로 타입 및 정적 빌드 성공 여부를 확인하세요.
- **기존 백업**: 리디자인 이전 Jekyll Chirpy 블로그는 `legacy-jekyll` 브랜치에 보존되어 있습니다.
