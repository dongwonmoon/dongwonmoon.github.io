export type CategoryKey = 'reading' | 'daily' | 'fashion' | 'etc';

export interface CategoryMeta {
  key: CategoryKey;
  labelEn: string;
  labelKo: string;
  shortLabel: string;
  description: string;
  editorialNote: string;
}

export const SITE = {
  title: '귀여워지고 싶다',
  fullTitle: '귀여워지고 싶다',
  description: '진주에서 읽은 책, 입은 옷, 지나간 일상들.',
  url: 'https://dongwonmoon.github.io',
  locale: 'ko_KR',
  lang: 'ko',
  location: 'JINJU, KR',
  author: {
    name: 'Dongwon Moon',
    handle: '@dongwonmoon',
    role: 'Reader · Collector · Observer',
    bio: '진주에서 지내며 읽은 책, 좋아하는 옷, 흘려보내기 아까운 일상들을 천천히 기록합니다.',
    email: 'ansehddnjs187@gmail.com',
    github: 'https://github.com/dongwonmoon',
  },
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Reading', href: '/category/reading/' },
    { label: 'Daily', href: '/category/daily/' },
    { label: 'Fashion', href: '/category/fashion/' },
    { label: 'Archive', href: '/archive/' },
    { label: 'About', href: '/about/' },
  ],
  now: [
    {
      label: 'Reading',
      value: '조용히 다시 꺼내 읽는 수필과 짧은 소설',
      note: '밑줄 그은 페이지를 옮겨 적는 중',
    },
    {
      label: 'Wearing',
      value: '차콜 울 코트, 헤비 코튼 셔츠, 가죽 로퍼',
      note: '실루엣과 소재의 밀도를 중심에 두기',
    },
    {
      label: 'Routine',
      value: '오후 세 시, 드립 커피 한 잔과 짧은 산책',
      note: '휴대폰을 잠시 내려놓고 걷는 시간',
    },
    {
      label: 'Desk',
      value: '소재를 던지면 함께 다듬고 기록하는 저널 워크플로',
      note: 'Human curated · AI editorial desk',
    },
  ],
} as const;

export const CATEGORIES: Record<CategoryKey, CategoryMeta> = {
  reading: {
    key: 'reading',
    labelEn: 'Reading',
    labelKo: '독서',
    shortLabel: 'Reading',
    description: '한 권을 다 읽고 나서도 오래 머무는 문장, 책의 여백에 남긴 생각들.',
    editorialNote: '밑줄과 메모, 그리고 다시 펼쳐 보고 싶은 문장의 아카이브.',
  },
  daily: {
    key: 'daily',
    labelEn: 'Daily',
    labelKo: '일상',
    shortLabel: 'Daily',
    description: '진주의 오후, 동네 카페, 남강 산책길과 계절의 속도.',
    editorialNote: '지나치기 쉬운 장면들을 천천히 붙잡아 둔 생활 기록.',
  },
  fashion: {
    key: 'fashion',
    labelEn: 'Fashion',
    labelKo: '패션',
    shortLabel: 'Fashion',
    description: '유행보다 소재의 밀도, 오래 입을 수 있는 옷과 계절의 실루엣.',
    editorialNote: '옷장 속 기본기와 좋아하는 질감, 착장에 대한 짧은 노트.',
  },
  etc: {
    key: 'etc',
    labelEn: 'Notes',
    labelKo: '메모',
    shortLabel: 'Notes',
    description: '분류하기엔 아직 이른 단상, 음악, 공간, 수집품에 대한 메모.',
    editorialNote: '어느 서랍에 넣기 전 잠시 펼쳐 두는 작업 노트.',
  },
};

export const CATEGORY_ORDER: CategoryKey[] = ['reading', 'daily', 'fashion', 'etc'];
