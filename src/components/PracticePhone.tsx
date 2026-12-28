import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'

type Point = [number, number]
type Stage = 'press' | 'draw' | 'result'

const FLOWER = { x: 150, y: 240, ring: 94 }
const SAY: Record<Stage, string> = {
  press: '연습 1. 아래 파란 홈 버튼을 꾹 길게 누르세요',
  draw: '연습 2. 꽃에 손가락으로 동그라미를 그리세요',
  result: '잘하셨어요! 이렇게 꽃 이름을 찾아줘요',
}
const HELPER: Record<Stage, string> = {
  press: '그리는 모습만 보기',
  draw: '대신 그려주기',
  result: '다시 연습하기',
}

/** 그린 선이 꽃 가운데를 충분히 크게 감쌌는지 */
function surroundsFlower(points: Point[]) {
  const xs = points.map(([x]) => x)
  const ys = points.map(([, y]) => y)
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  return (
    right - left > 50 &&
    bottom - top > 50 &&
    left < FLOWER.x &&
    right > FLOWER.x &&
    top < FLOWER.y &&
    bottom > FLOWER.y
  )
}

/** 서클 투 서치 연습: 홈 버튼 길게 누르기 → 동그라미 그리기 → 결과 */
export function PracticePhone() {
  const [stage, setStage] = useState<Stage>('press')
  const [hint, setHint] = useState('')
  const [points, setPoints] = useState<Point[]>([])
  const drawing = useRef(false)
  const timer = useRef(0)
  const svg = useRef<SVGSVGElement>(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const go = (next: Stage, message = '') => {
    clearTimeout(timer.current)
    timer.current = 0
    drawing.current = false
    setStage(next)
    setHint(message)
    if (next !== 'result') setPoints([])
  }

  const pressStart = () => {
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => go('draw'), 550)
  }
  const pressEnd = (released: boolean) => {
    if (!timer.current) return
    clearTimeout(timer.current)
    timer.current = 0
    if (released) setHint('조금 더 길게 꾹 누르고 계세요')
  }
  const pressKey = (e: KeyboardEvent) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    go('draw')
  }

  const pointAt = (e: PointerEvent): Point => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current!.getScreenCTM()!.inverse())
    return [p.x, p.y]
  }
  const drawStart = (e: PointerEvent) => {
    if (stage !== 'draw') return
    clearTimeout(timer.current)
    e.currentTarget.setPointerCapture(e.pointerId)
    drawing.current = true
    setPoints([pointAt(e)])
  }
  const drawMove = (e: PointerEvent) => {
    if (!drawing.current) return
    const point = pointAt(e)
    setPoints((prev) => [...prev, point])
  }
  const drawEnd = () => {
    if (!drawing.current) return
    if (surroundsFlower(points)) go('result')
    else go('draw', '꽃을 빙 둘러서 크게 그려보세요')
  }

  const showMe = () => {
    go('draw')
    let i = 0
    const tick = () => {
      const angle = -Math.PI / 2 + (i / 40) * Math.PI * 2.05
      const point: Point = [
        FLOWER.x + FLOWER.ring * Math.cos(angle),
        FLOWER.y + FLOWER.ring * Math.sin(angle),
      ]
      setPoints((prev) => [...prev, point])
      if (++i > 40) go('result')
      else timer.current = window.setTimeout(tick, 28)
    }
    timer.current = window.setTimeout(tick, 28)
  }

  return (
    <div className={`practice practice--${stage}`}>
      <p className="practice__say" aria-live="polite">
        {hint || SAY[stage]}
      </p>
      <svg
        ref={svg}
        className="practice__phone"
        viewBox="0 0 300 560"
        role="group"
        aria-label="서클 투 서치 연습용 휴대폰"
        onContextMenu={(e) => e.preventDefault()}
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#8fd0ff" />
            <stop offset="1" stopColor="#e6f6ff" />
          </linearGradient>
          <linearGradient id="frame">
            <stop stopColor="#7d818a" />
            <stop offset=".12" stopColor="#d5d8dd" />
            <stop offset=".88" stopColor="#a9adb5" />
            <stop offset="1" stopColor="#6c7079" />
          </linearGradient>
          <clipPath id="screen">
            <rect x="12" y="12" width="276" height="536" rx="24" />
          </clipPath>
        </defs>
        <rect x="297" y="130" width="3" height="60" rx="1.5" fill="#7d818a" />
        <rect x="297" y="210" width="3" height="36" rx="1.5" fill="#7d818a" />
        <rect x="1" y="1" width="297" height="558" rx="34" fill="url(#frame)" />
        <rect x="6" y="6" width="287" height="548" rx="30" fill="#0c0d10" />
        <g clipPath="url(#screen)">
          <g
            className="practice__screen"
            onPointerDown={drawStart}
            onPointerMove={drawMove}
            onPointerUp={drawEnd}
            onPointerCancel={drawEnd}
          >
            <Sunflower />
          </g>
          <circle cx="150" cy="28" r="6" fill="#0c0d10" />
          {stage === 'draw' && (
            <g pointerEvents="none">
              <rect x="12" y="12" width="276" height="536" fill="#0b2a5c" opacity=".28" />
              <rect
                x="15"
                y="15"
                width="270"
                height="530"
                rx="22"
                fill="none"
                stroke="#6db1ff"
                strokeWidth="6"
              />
            </g>
          )}
          <polyline
            points={points.map((p) => p.map((v) => v.toFixed(1)).join()).join(' ')}
            fill="none"
            stroke="#fff"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
            pointerEvents="none"
          />
          {stage === 'result' && <Result />}
          {stage === 'press' && (
            <g>
              <rect x="12" y="500" width="276" height="50" fill="#fff" opacity=".93" />
              <g stroke="#4e5968" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M66 517v16M73 517v16M80 517v16M231 516l-9 9 9 9" />
              </g>
              <circle className="practice__pulse" cx="150" cy="525" r="20" fill="#3182f6" />
              <g
                className="practice__home"
                role="button"
                tabIndex={0}
                aria-label="홈 버튼 길게 누르기"
                onPointerDown={pressStart}
                onPointerUp={() => pressEnd(true)}
                onPointerLeave={() => pressEnd(false)}
                onPointerCancel={() => pressEnd(false)}
                onKeyDown={pressKey}
              >
                <rect x="108" y="498" width="84" height="52" fill="#fff" fillOpacity="0" />
                <rect
                  x="139"
                  y="514"
                  width="22"
                  height="22"
                  rx="7"
                  fill="none"
                  stroke="#1b64da"
                  strokeWidth="4"
                />
              </g>
            </g>
          )}
        </g>
      </svg>
      <button
        className="btn btn--plain"
        type="button"
        onClick={stage === 'result' ? () => go('press') : showMe}
      >
        {HELPER[stage]}
      </button>
    </div>
  )
}

const Sunflower = () => (
  <>
    <rect x="12" y="12" width="276" height="536" fill="url(#sky)" />
    <circle cx="236" cy="86" r="24" fill="#fff6c7" />
    <path d="M40 118q8-20 28-14 12-20 32-6 20-4 20 20z" fill="#fff" opacity=".9" />
    <path d="M12 360q70-50 150-22t126-18v230H12z" fill="#a6d98a" />
    <path d="M12 410q90-40 160-10t116-14v170H12z" fill="#6fbd62" />
    <path d="M150 268c4 70-6 130 0 230" stroke="#3b8a3f" strokeWidth="11" fill="none" />
    <path
      d="M150 400c-44-34-74-18-86-4 26 26 62 24 86 4zM150 436c40-36 72-24 86-8-28 26-62 24-86 8z"
      fill="#4a9f4a"
    />
    {Array.from({ length: 16 }, (_, i) => (
      <path
        key={i}
        d="M150 240q-17-44 0-78 17 34 0 78z"
        fill={i % 2 ? '#ffc928' : '#f5ab12'}
        transform={`rotate(${i * 22.5} 150 240)`}
      />
    ))}
    <circle cx="150" cy="240" r="34" fill="#7a4a1e" />
    <circle cx="150" cy="240" r="22" fill="#5b3413" />
    <path d="M126 222a34 34 0 0 1 40-13" stroke="#a87036" strokeWidth="5" fill="none" strokeLinecap="round" />
  </>
)

const Result = () => (
  <g>
    <rect x="12" y="368" width="276" height="190" rx="24" fill="#fff" />
    <rect x="130" y="380" width="40" height="5" rx="3" fill="#ccd2d9" />
    <text x="34" y="420" fontSize="25" fontWeight="800" fill="#191f28">
      해바라기
    </text>
    <text x="34" y="449" fontSize="17" fill="#4e5968">
      여름에 노랗게 피는 꽃
    </text>
    <rect x="34" y="466" width="232" height="10" rx="5" fill="#e5e8eb" />
    <rect x="34" y="484" width="170" height="10" rx="5" fill="#e5e8eb" />
  </g>
)
