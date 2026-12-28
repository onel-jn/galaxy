import { useState } from 'react'
import { searchGuides } from '../content'
import { GuideRow } from './GuideRow'
import { Icon } from './Icon'

export function Search() {
  const [query, setQuery] = useState('')
  const found = searchGuides(query)

  return (
    <div className="search">
      <label className="search__box">
        <Icon name="search" />
        <span className="sr-only">사용법 찾기</span>
        <input
          id="search"
          type="search"
          autoComplete="off"
          placeholder="예: 와이파이, 사진, 소리"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      {query.trim() && (
        <div className="search__found" aria-live="polite">
          {found.map((entry) => (
            <GuideRow key={entry.guide.id} {...entry} />
          ))}
          {!found.length && <p>찾는 내용이 없어요. ‘사진’이나 ‘전화’처럼 짧게 적어보세요.</p>}
        </div>
      )}
    </div>
  )
}
