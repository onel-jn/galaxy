import { Icon } from '../components/Icon'
import { StepVisual } from '../components/StepVisual'
import { nextGuide, type GuideEntry } from '../content'
import { useDoneSteps } from '../hooks/useDoneSteps'

export function GuidePage({ guide, category }: GuideEntry) {
  const { isDone, toggle, reset } = useDoneSteps(guide.id)
  const next = nextGuide(guide.id)
  // 여러 묶음의 단계를 처음부터 끝까지 이어서 센 번호 (‘했어요’ 저장용)
  const offsets = guide.parts.map((_, i) =>
    guide.parts.slice(0, i).reduce((sum, p) => sum + p.steps.length, 0),
  )

  return (
    <main className="guide" data-tone={category.tone}>
      <a className="btn btn--plain guide__back" href={`#${category.id}`}>
        <Icon name="back" />
        목록으로
      </a>
      <div className="guide__top">
        <span className="dot">
          <Icon name={guide.icon} />
        </span>
        <h1 tabIndex={-1}>{guide.title}</h1>
      </div>
      <p className="guide__why">{guide.why}</p>
      {guide.need && (
        <p className="guide__need">
          <b>먼저 확인하세요</b>
          <br />
          {guide.need}
        </p>
      )}
      {guide.phones && (
        <div className="guide__phones">
          {guide.phones.map(({ name, number }) => (
            <a className="btn" key={name} href={`tel:${number.replaceAll('-', '')}`}>
              <Icon name="call" />
              <span>
                {name}
                <br />
                {number}
              </span>
            </a>
          ))}
        </div>
      )}

      {guide.parts.map((part, p) => (
        <section className="guide__part" key={part.title}>
          <h2>{part.title}</h2>
          <ol>
            {part.steps.map((step, s) => {
              const n = offsets[p]! + s
              const done = isDone(n)
              return (
                <li className={done ? 'step step--done' : 'step'} key={n}>
                  <span className="step__number">{s + 1}</span>
                  <p>{step.text}</p>
                  {step.visual && !done && <StepVisual visual={step.visual} />}
                  <button type="button" className="step__done" aria-pressed={done} onClick={() => toggle(n)}>
                    <Icon name="check" />
                    {done ? '했어요' : '했으면 누르세요'}
                  </button>
                </li>
              )
            })}
          </ol>
        </section>
      ))}

      <section className="tips">
        <h2>알아두세요</h2>
        <ul>
          {guide.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      <div className="guide__end">
        <button
          type="button"
          className="btn btn--plain"
          onClick={() => {
            reset()
            scrollTo(0, 0)
          }}
        >
          표시 지우고 처음부터
        </button>
        <a className="btn" href={`#${next.id}`}>
          다음: {next.title}
        </a>
        <a
          className="btn btn--plain"
          href={`https://www.samsungsvc.co.kr/solution/${guide.source}`}
          target="_blank"
          rel="noopener"
        >
          삼성 원문에서 실제 화면 보기
        </a>
      </div>
    </main>
  )
}
