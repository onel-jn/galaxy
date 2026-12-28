import type { IconName } from '../components/icons'

export type Tone = 'blue' | 'cyan' | 'indigo' | 'green' | 'yellow' | 'coral' | 'red' | 'slate'

export type Visual =
  | { kind: 'menu'; label: string }
  | { kind: 'switch'; label: string; on: boolean }
  | { kind: 'icon'; label: string; icon: IconName }
  | { kind: 'button'; label: string }
  | { kind: 'gesture'; move: 'down' | 'up' | 'in' | 'hold' }
  | { kind: 'slider' }

export interface Step {
  text: string
  visual?: Visual
}

export interface Guide {
  /** 주소에 쓰이는 영문 이름. 다른 글과 겹치면 안 돼요. */
  id: string
  title: string
  /** 목록에서 제목 아래에 나오는 짧은 설명 */
  summary: string
  icon: IconName
  /** 삼성전자서비스 글 번호 (samsungsvc.co.kr/solution/번호) */
  source: number
  /** 화면에는 안 나오고 검색에만 쓰이는 낱말 */
  keywords: string
  /** 언제, 왜 쓰는지 */
  why: string
  /** 시작하기 전에 확인할 것 */
  need?: string
  phones?: { name: string; number: string }[]
  parts: { title: string; steps: Step[] }[]
  tips: string[]
}

export interface Category {
  id: string
  title: string
  shortTitle: string
  description: string
  icon: IconName
  tone: Tone
  guides: Guide[]
}
