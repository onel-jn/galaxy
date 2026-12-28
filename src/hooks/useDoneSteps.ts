import { useState } from 'react'
import { load, save } from './storage'

function restore(key: string): number[] {
  try {
    const value: unknown = JSON.parse(load(key) ?? '[]')
    return Array.isArray(value) ? value.filter((n) => typeof n === 'number') : []
  } catch {
    return []
  }
}

/** ‘했어요’ 표시. 나갔다 와도 남아 있다. */
export function useDoneSteps(guideId: string) {
  const key = `done-${guideId}`
  const [done, setDone] = useState(() => restore(key))

  const update = (next: number[]) => {
    setDone(next)
    save(key, JSON.stringify(next))
  }

  return {
    isDone: (n: number) => done.includes(n),
    toggle: (n: number) => update(done.includes(n) ? done.filter((d) => d !== n) : [...done, n]),
    reset: () => update([]),
  }
}
