const MODELS = [
  { name: 'S24', width: 70.6, height: 147, weight: 167, pen: false },
  { name: 'S24+', width: 75.9, height: 158.5, weight: 196, pen: false },
  { name: 'S24 울트라', width: 79, height: 162.3, weight: 232, pen: true },
]

export const Models = () => (
  <div className="card models">
    {MODELS.map((model) => (
      <div key={model.name}>
        <PhoneBack {...model} />
        <b>{model.name}</b>
        <p>
          높이 {Math.round(model.height) / 10}cm
          <br />
          무게 {model.weight}g
        </p>
        <p className={model.pen ? 'models__pen' : undefined}>{model.pen ? 'S펜 있음' : 'S펜 없음'}</p>
      </div>
    ))}
  </div>
)

/** 실제 크기(mm) 비율 그대로 그린 뒷모습 */
function PhoneBack({ width, height, pen }: { width: number; height: number; pen: boolean }) {
  const x = (82 - width) / 2
  const y = 163 - height
  const corner = pen ? 3 : 10
  return (
    <svg viewBox={`0 0 ${pen ? 96 : 82} 164`} aria-hidden="true">
      <rect x={x} y={y} width={width} height={height} rx={corner} fill={pen ? '#8d8a86' : '#6b7fa3'} />
      <rect
        x={x + 1.5}
        y={y + 1.5}
        width={width - 3}
        height={height - 3}
        rx={corner - 1}
        fill={pen ? '#b9b5af' : '#93a7cb'}
      />
      {[14, 30, 46].map((cy) => (
        <g key={cy}>
          <circle cx={x + 14} cy={y + cy} r="6.5" fill="#23262d" />
          <circle cx={x + 14} cy={y + cy} r="2.5" fill="#4d6b96" />
        </g>
      ))}
      {pen && (
        <>
          <circle cx={x + 29} cy={y + 22} r="4" fill="#23262d" />
          <circle cx={x + 29} cy={y + 38} r="4" fill="#23262d" />
          <g strokeLinecap="round">
            <path d="M89 62v88" stroke="#7d7a75" strokeWidth="6" />
            <path d="M89 152v9" stroke="#7d7a75" strokeWidth="2.5" />
            <path d="M89 126v10" stroke="#4a4845" strokeWidth="3" />
          </g>
        </>
      )}
    </svg>
  )
}
