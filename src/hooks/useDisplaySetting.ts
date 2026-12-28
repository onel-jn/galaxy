import { useState } from 'react'
import { save } from './storage'

const LANDMARKS = 'main :is(.step, .row, h1, h2, h3)'

/** <html> 의 data-size / data-theme 를 바꾸고 저장한다. 첫 값은 index.html 의 스크립트가 넣어 둔다. */
export function useDisplaySetting(key: 'size' | 'theme') {
  const root = document.documentElement
  const [value, setValue] = useState(root.dataset[key] ?? '')

  const change = (next: string) => {
    // 글자 크기가 바뀌어도 보고 있던 곳이 제자리에 있도록 기준점을 잡아 둔다
    const anchor = [...document.querySelectorAll(LANDMARKS)].find((el) => el.getBoundingClientRect().top > 70)
    const before = anchor?.getBoundingClientRect().top ?? 0
    root.dataset[key] = next
    save(key, next)
    setValue(next)
    if (anchor && scrollY > 80) scrollBy(0, anchor.getBoundingClientRect().top - before)
  }

  return [value, change] as const
}
