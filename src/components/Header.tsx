import { useDisplaySetting } from '../hooks/useDisplaySetting'
import { jumpTo } from '../hooks/useRoute'
import { Icon } from './Icon'
import type { IconName } from './icons'

const TABS: { id: string; label: string; icon: IconName; covers?: string[] }[] = [
  { id: 'home', label: '홈', icon: 'home' },
  { id: 'see', label: '기본', icon: 'gear', covers: ['daily'] },
  { id: 'talk', label: '전화', icon: 'call' },
  { id: 'photo', label: '사진', icon: 'photo' },
  { id: 'help', label: '도움', icon: 'help' },
]

const SIZES = { s: '작게', m: '보통', l: '크게' }
const THEMES = { light: '밝게', dark: '어둡게' }

export function Header({ current }: { current: string }) {
  return (
    <header className="header">
      <div className="wrap header__inner">
        <a className="header__brand" href="#home" onClick={() => jumpTo('home')}>
          S24 쉬운 사용법
        </a>
        <nav className="tabs" aria-label="메뉴">
          {TABS.map(({ id, label, icon, covers }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => jumpTo(id)}
              aria-current={id === current || covers?.includes(current) ? 'true' : undefined}
            >
              <Icon name={icon} />
              {label}
            </a>
          ))}
        </nav>
        <div className="settings">
          <span>글자</span>
          <Choice setting="size" label="글자 크기" options={SIZES} />
          <span className="settings__wide">화면</span>
          <Choice setting="theme" label="화면 밝기" options={THEMES} />
        </div>
      </div>
    </header>
  )
}

interface ChoiceProps {
  setting: 'size' | 'theme'
  label: string
  options: Record<string, string>
}

function Choice({ setting, label, options }: ChoiceProps) {
  const [value, change] = useDisplaySetting(setting)
  return (
    <div className="choice" role="group" aria-label={label}>
      {Object.entries(options).map(([key, name]) => (
        <button key={key} type="button" aria-pressed={key === value} onClick={() => change(key)}>
          {name}
        </button>
      ))}
    </div>
  )
}
