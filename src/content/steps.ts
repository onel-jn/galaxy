import type { IconName } from '../components/icons'
import type { Step } from './types'

/* 단계 하나를 만드는 함수들. 첫 번째 글은 설명, 두 번째는 그림 속에 보일 글자예요. */

/** 그림 없이 설명만 */
export const text = (text: string): Step => ({ text })
/** 메뉴 한 줄을 누르기 */
export const menu = (text: string, label: string): Step => ({ text, visual: { kind: 'menu', label } })
/** 스위치 켜기 */
export const turnOn = (text: string, label: string): Step => ({
  text,
  visual: { kind: 'switch', label, on: true },
})
/** 스위치 끄기 */
export const turnOff = (text: string, label: string): Step => ({
  text,
  visual: { kind: 'switch', label, on: false },
})
/** 앱이나 동그란 아이콘 누르기 */
export const icon = (text: string, label: string, icon: IconName): Step => ({
  text,
  visual: { kind: 'icon', label, icon },
})
/** 버튼 누르기 */
export const button = (text: string, label: string): Step => ({ text, visual: { kind: 'button', label } })
/** 손동작 */
export const swipeDown = (text: string): Step => ({ text, visual: { kind: 'gesture', move: 'down' } })
export const swipeUp = (text: string): Step => ({ text, visual: { kind: 'gesture', move: 'up' } })
export const swipeIn = (text: string): Step => ({ text, visual: { kind: 'gesture', move: 'in' } })
export const longPress = (text: string): Step => ({ text, visual: { kind: 'gesture', move: 'hold' } })
/** 막대를 오른쪽으로 밀기 */
export const slideRight = (text: string): Step => ({ text, visual: { kind: 'slider' } })

/* 여러 글에서 똑같이 나오는 단계. 삼성이 메뉴 이름을 바꾸면 여기만 고치면 돼요. */
export const openSettings = icon('‘설정’ 앱을 여세요', '설정', 'gear')
export const openGalaxyAI = menu('‘Galaxy AI’를 누르세요', 'Galaxy AI')
export const openDisplay = menu('‘디스플레이’를 누르세요', '디스플레이')
export const openNavigationBar = menu('‘내비게이션 바’를 누르세요', '내비게이션 바')
export const openUsefulFeatures = menu('‘유용한 기능’을 누르세요', '유용한 기능')
export const openGallery = icon('‘갤러리’ 앱을 여세요', '갤러리', 'photo')
export const pullDown = swipeDown('화면 오른쪽 위를 아래로 쓸어내리세요')

/* 여러 글에서 똑같이 나오는 안내문 */
export const NEED_LOGIN = '인터넷(와이파이)에 연결하고 삼성 계정에 로그인해 두세요.'
export const AI_MAY_DIFFER = 'AI가 하는 일이라 결과가 조금 틀리거나 매번 다를 수 있어요.'
