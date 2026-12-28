/* 저장을 막아둔 브라우저에서도 사이트는 그대로 동작해야 한다 */

export function load(key: string): string | null {
  try {
    return localStorage.getItem(`s24-${key}`)
  } catch {
    return null
  }
}

export function save(key: string, value: string) {
  try {
    localStorage.setItem(`s24-${key}`, value)
  } catch {
    // 저장하지 못해도 이번 화면에서는 적용된다
  }
}
