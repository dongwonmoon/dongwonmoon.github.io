#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ALLOWED = ['reading', 'daily', 'fashion', 'etc'];
const [, , categoryArg, slugArg] = process.argv;

if (!categoryArg || !ALLOWED.includes(categoryArg) || !slugArg) {
  console.error(
    '사용법: pnpm new-post <reading|daily|fashion|etc> <slug>\n예시: pnpm new-post reading winter-essay'
  );
  process.exit(1);
}

const cleanSlug = slugArg
  .toLowerCase()
  .trim()
  .replace(/[^a-z0-9-]+/g, '-')
  .replace(/^-+|-+$/g, '');

const now = new Date();
const yyyy = now.getFullYear();
const mm = String(now.getMonth() + 1).padStart(2, '0');
const dd = String(now.getDate()).padStart(2, '0');
const dateStr = `${yyyy}-${mm}-${dd}`;

const fileName = `${dateStr}-${cleanSlug}.md`;
const postsDir = path.resolve(process.cwd(), 'src/content/posts');
const targetPath = path.join(postsDir, fileName);

if (fs.existsSync(targetPath)) {
  console.error(`이미 존재하는 파일입니다: ${targetPath}`);
  process.exit(1);
}

// Compute next issue number
const existing = fs.existsSync(postsDir) ? fs.readdirSync(postsDir).filter((f) => f.endsWith('.md') || f.endsWith('.mdx')) : [];
const issueNum = String(existing.length + 1).padStart(2, '0');

const extraMeta = {
  reading: `book:
  title: "책 제목"
  author: "저자"
  publisher: ""
  quote: "가장 오래 남은 문장 한 줄"`,
  fashion: `fashion:
  season: "${yyyy} Autumn / Winter"
  fabric: ""
  items:
    - ""`,
  daily: `daily:
  location: "Seoul"
  weather: ""
  mood: ""`,
  etc: '',
}[categoryArg];

const coverAspect = categoryArg === 'fashion' ? 'portrait' : 'landscape';

const template = `---
title: "제목을 입력해 주세요"
subtitle: ""
description: "목록 카드와 검색 결과에 보일 1~2문장 요약"
pubDate: ${dateStr}
category: ${categoryArg}
tags: []
cover: ""
coverAlt: ""
coverCaption: ""
coverAspect: ${coverAspect}
featured: false
draft: true
issue: "NO. ${issueNum}"
${extraMeta ? extraMeta + '\n' : ''}---

여기에 첫 문단을 작성해 주세요.
`;

fs.mkdirSync(postsDir, { recursive: true });
fs.writeFileSync(targetPath, template, 'utf8');
console.log(`생성 완료: src/content/posts/${fileName}`);
