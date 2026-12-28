import { useSyncExternalStore } from 'react'

/* 주소의 # 뒤를 화면 이름으로 쓴다. 휴대폰의 ‘뒤로’ 버튼이 그대로 동작하고 서버 설정도 필요 없다. */

const read = () => location.hash.slice(1) || 'home'

const subscribe = (notify: () => void) => {
  addEventListener('hashchange', notify)
  return () => removeEventListener('hashchange', notify)
}

export const useRoute = () => useSyncExternalStore(subscribe, read)

export const rowId = (guideId: string) => `row-${guideId}`

export function scrollToSection(id: string) {
  const section = id === 'home' ? null : document.getElementById(id)
  if (section) section.scrollIntoView()
  else scrollTo(0, 0)
}

let jumped = false

/** 메뉴를 눌러 이동할 때 호출한다. 이미 그 주소에 있어도 다시 그 자리로 간다. */
export function jumpTo(id: string) {
  if (read() === id) scrollToSection(id)
  else jumped = true
}

export function consumeJump() {
  const value = jumped
  jumped = false
  return value
}

history.scrollRestoration = 'manual'
