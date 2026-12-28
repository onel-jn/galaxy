import type { Category, Guide } from './types'
import { see } from './guides/see'
import { daily } from './guides/daily'
import { safe } from './guides/safe'
import { talk } from './guides/talk'
import { photo } from './guides/photo'
import { read } from './guides/read'
import { ultra } from './guides/ultra'
import { help } from './guides/help'

/** 화면에 나오는 순서 그대로예요. 순서를 바꾸면 화면도 바뀝니다. */
export const categories: Category[] = [
  {
    id: 'see',
    title: '잘 보이고 잘 들리게',
    shortTitle: '보기·듣기',
    description: '글자는 크게, 소리는 또렷하게',
    icon: 'eye',
    tone: 'blue',
    guides: see,
  },
  {
    id: 'daily',
    title: '매일 쓰는 기본 기능',
    shortTitle: '기본 기능',
    description: '알아두면 자주 쓰게 돼요',
    icon: 'home',
    tone: 'green',
    guides: daily,
  },
  {
    id: 'safe',
    title: '안전하게 지키기',
    shortTitle: '안전',
    description: '오늘 꼭 한 번 설정해 두세요',
    icon: 'care',
    tone: 'coral',
    guides: safe,
  },
  {
    id: 'talk',
    title: '전화와 문자 편하게',
    shortTitle: '전화·문자',
    description: '외국어도, 맞춤법도 걱정 없어요',
    icon: 'call',
    tone: 'cyan',
    guides: talk,
  },
  {
    id: 'photo',
    title: '사진 찍고 고치고 보내기',
    shortTitle: '사진',
    description: '찍은 사진을 더 보기 좋게',
    icon: 'photo',
    tone: 'yellow',
    guides: photo,
  },
  {
    id: 'read',
    title: '빨리 찾고 쉽게 읽기',
    shortTitle: '찾기·읽기',
    description: '긴 글은 휴대폰이 줄여줘요',
    icon: 'search',
    tone: 'indigo',
    guides: read,
  },
  {
    id: 'ultra',
    title: 'S24 울트라에만 있는 기능',
    shortTitle: '울트라 전용',
    description: 'S펜과 더 좋은 카메라를 써보세요',
    icon: 'pen',
    tone: 'slate',
    guides: ultra,
  },
  {
    id: 'help',
    title: '휴대폰이 이상할 때',
    shortTitle: '이상할 때',
    description: '서비스센터에 가기 전에 먼저 확인해 보세요',
    icon: 'help',
    tone: 'red',
    guides: help,
  },
]

export interface GuideEntry {
  guide: Guide
  category: Category
}

export const allGuides: GuideEntry[] = categories.flatMap((category) =>
  category.guides.map((guide) => ({ guide, category })),
)

const byId = new Map(allGuides.map((entry) => [entry.guide.id, entry]))
if (byId.size !== allGuides.length || categories.some((c) => byId.has(c.id))) {
  throw new Error('사용법이나 분류의 id 가 겹칩니다. src/content 를 확인하세요.')
}

export const findGuide = (id: string) => byId.get(id)

/** 마지막 다음에는 처음으로 돌아갑니다. */
export const nextGuide = (id: string): Guide =>
  allGuides[(allGuides.findIndex((e) => e.guide.id === id) + 1) % allGuides.length]!.guide

const squash = (s: string) => s.toLowerCase().replace(/\s/g, '')

export function searchGuides(query: string): GuideEntry[] {
  const q = squash(query)
  if (!q) return []
  return allGuides.filter(({ guide: g }) => squash(g.title + g.summary + g.keywords + g.why).includes(q))
}
