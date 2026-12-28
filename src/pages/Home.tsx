import { GuideRow } from '../components/GuideRow'
import { Icon } from '../components/Icon'
import { Models } from '../components/Models'
import { PracticePhone } from '../components/PracticePhone'
import { Search } from '../components/Search'
import { categories } from '../content'
import type { Category } from '../content/types'
import { jumpTo, rowId } from '../hooks/useRoute'

const features = categories.filter((c) => c.id !== 'help')
const help = categories.find((c) => c.id === 'help')!

const Rows = ({ category }: { category: Category }) =>
  category.guides.map((guide) => (
    <GuideRow key={guide.id} id={rowId(guide.id)} guide={guide} category={category} />
  ))

export const Home = () => (
  <main>
    <div className="hero">
      <div className="wrap hero__inner">
        <div>
          <h1>
            갤럭시 S24,
            <br />
            이제 쉽게 쓰세요
          </h1>
          <p className="hero__lead">어려운 말은 빼고, 누를 곳만 그림으로 하나씩 알려드려요.</p>
          <Search />
        </div>
        <PracticePhone />
      </div>
    </div>

    <section className="section wrap">
      <div className="section__title">
        <h2>무엇을 해볼까요?</h2>
        <p>궁금한 것을 누르면 순서대로 알려드려요.</p>
      </div>
      <nav className="shortcuts" aria-label="분류">
        {categories.map(({ id, shortTitle, icon, tone }) => (
          <a key={id} href={`#${id}`} data-tone={tone} onClick={() => jumpTo(id)}>
            <span className="dot">
              <Icon name={icon} />
            </span>
            {shortTitle}
          </a>
        ))}
        <a href="#models" data-tone="indigo" onClick={() => jumpTo('models')}>
          <span className="dot">
            <Icon name="film" />
          </span>
          내 모델
        </a>
      </nav>
      {features.map((category) => (
        <div className="group" key={category.id} id={category.id} data-tone={category.tone}>
          <div className="group__title">
            <h3>{category.title}</h3>
            <p>{category.description}</p>
          </div>
          <div className="group__rows">
            <Rows category={category} />
          </div>
        </div>
      ))}
    </section>

    <section className="section wrap" id={help.id}>
      <div className="section__title">
        <h2>{help.title}</h2>
        <p>{help.description}</p>
      </div>
      <div className="card card--columns">
        <Rows category={help} />
      </div>
      <div className="contact">
        <p>
          <b>그래도 안 되면 상담을 받으세요</b>
          <br />
          삼성전자서비스 대표전화예요. 통화료가 들어요.
        </p>
        <a className="btn" href="tel:15883366">
          1588-3366 전화 걸기
        </a>
        <a
          className="btn btn--plain"
          href="https://www.samsungsvc.co.kr/consult/call"
          target="_blank"
          rel="noopener"
        >
          전화상담 예약하기
        </a>
      </div>
    </section>

    <section className="section wrap" id="models">
      <div className="section__title">
        <h2>내 폰은 어떤 모델일까요?</h2>
        <p>S24는 크기에 따라 세 가지예요. S펜은 울트라에만 들어 있어요.</p>
      </div>
      <Models />
    </section>
  </main>
)
