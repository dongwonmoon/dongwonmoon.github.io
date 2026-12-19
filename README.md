# 귀여워지고 싶다

진주에서 읽은 책, 입은 옷, 지나간 일상들을 기록하는 개인 블로그 (`https://dongwonmoon.github.io`)입니다.

- **Stack**: Astro 5 · Tailwind CSS v4 · Content Collections · GitHub Pages (Actions)
- **Design**: Warm Paper (Light) / Warm Evening (Dark), *Gowun Batang*, *Instrument Serif*, *Pretendard*, *JetBrains Mono*
- **Operator Guide**: AI와 함께 소재를 글로 다듬어 발행하는 규칙은 [EDITORIAL_GUIDE.md](./EDITORIAL_GUIDE.md)와 [AGENTS.md](./AGENTS.md)에 정리되어 있습니다.
- **Legacy Backup**: 기존 Jekyll Chirpy 블로그는 `legacy-jekyll` 브랜치에 보존되어 있습니다.

## 주요 명령어

```bash
pnpm dev                          # 로컬 개발 서버 실행
pnpm build                        # 타입 체크 및 정적 빌드 (dist/)
pnpm preview                      # 빌드 결과 미리보기
pnpm new-post reading my-essay    # 새 글 초안 스캐폴딩
```

## 배포 안내

GitHub 리포지토리 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 변경한 뒤 `main` 브랜치에 푸시하면 `.github/workflows/deploy.yml`이 자동으로 빌드 및 배포합니다.
