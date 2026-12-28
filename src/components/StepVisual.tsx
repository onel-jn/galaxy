import type { Visual } from '../content/types'
import { Icon } from './Icon'

const GESTURES = {
  down: { label: '위에서 아래로 쓸어내리는 손', x: 112, y: 52 },
  up: { label: '아래에서 위로 쓸어올리는 손', x: 85, y: 92 },
  in: { label: '옆에서 안쪽으로 미는 손', x: 34, y: 66 },
  hold: { label: '길게 누르는 손', x: 85, y: 66 },
}

/** 실제 휴대폰에서 찾아야 할 메뉴나 버튼을 흉내 낸 그림. 글로 이미 설명했으므로 화면 낭독기에는 숨긴다. */
export function StepVisual({ visual }: { visual: Visual }) {
  if (visual.kind === 'gesture') {
    const { label, x, y } = GESTURES[visual.move]
    return (
      <div className="visual">
        <svg className="gesture" viewBox="0 0 170 130" role="img" aria-label={label}>
          <rect className="gesture__phone" x="28" y="4" width="114" height="150" rx="18" />
          <g className={`gesture__finger gesture__finger--${visual.move}`}>
            <circle cx={x} cy={y} r="22" opacity=".25" />
            <circle cx={x} cy={y} r="12" />
          </g>
        </svg>
        {visual.move === 'hold' && <b>꾹 길게</b>}
      </div>
    )
  }

  return (
    <div className="visual" aria-hidden="true">
      {visual.kind === 'icon' && (
        <div className="app-icon">
          <i>
            <Icon name={visual.icon} />
          </i>
          {visual.label}
        </div>
      )}
      {visual.kind === 'button' && <span className="fake-button">{visual.label}</span>}
      {visual.kind === 'slider' && (
        <div className="slider">
          <span className="slider__small">작게</span>
          <span className="slider__track">
            <i />
          </span>
          <span className="slider__big">크게</span>
        </div>
      )}
      {(visual.kind === 'menu' || visual.kind === 'switch') && (
        <>
          <div className="menu-ghost" />
          <div className="menu-line">
            <span>{visual.label}</span>
            {visual.kind === 'menu' ? (
              <Icon name="next" />
            ) : (
              <span className={visual.on ? 'switch switch--on' : 'switch'} />
            )}
          </div>
          <div className="menu-ghost" />
        </>
      )}
    </div>
  )
}
