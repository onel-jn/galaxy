import type { GuideEntry } from '../content'
import { Icon } from './Icon'

/** id 는 설명에서 돌아올 때 찾아갈 자리라서, 같은 줄이 두 번 나오는 검색 결과에는 넣지 않는다 */
export const GuideRow = ({ guide, category, id }: GuideEntry & { id?: string }) => (
  <a className="row" href={`#${guide.id}`} id={id} data-tone={category.tone}>
    <span className="dot">
      <Icon name={guide.icon} />
    </span>
    <span className="row__text">
      <b>{guide.title}</b>
      <small>{guide.summary}</small>
    </span>
    <Icon name="next" />
  </a>
)
