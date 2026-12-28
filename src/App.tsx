import { useEffect, useRef } from 'react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { findGuide } from './content'
import { consumeJump, rowId, scrollToSection, useRoute } from './hooks/useRoute'
import { GuidePage } from './pages/GuidePage'
import { Home } from './pages/Home'

const SITE = '갤럭시 S24 쉬운 사용법'

export function App() {
  const route = useRoute()
  const entry = findGuide(route)
  const lastGuide = useRef<string | null>(null)

  useEffect(() => {
    document.title = entry ? `${entry.guide.title} | ${SITE}` : SITE
    const jumped = consumeJump()
    if (entry) {
      lastGuide.current = route
      scrollTo(0, 0)
      document.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true })
      return
    }
    // 설명을 보다가 돌아오면 방금 눌렀던 줄로 되돌아간다. 메뉴를 눌러 왔다면 그 메뉴로 간다.
    const row = !jumped && lastGuide.current && document.getElementById(rowId(lastGuide.current))
    lastGuide.current = null
    if (row) {
      row.scrollIntoView({ block: 'center' })
      row.focus({ preventScroll: true })
    } else {
      scrollToSection(route)
    }
  }, [route, entry])

  return (
    <>
      <Header current={entry?.category.id ?? route} />
      {entry ? <GuidePage key={route} {...entry} /> : <Home />}
      <Footer />
    </>
  )
}
