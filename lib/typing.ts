export const duration = 15_000
export const lettersPerWord = 5

const words = [
  'pixel', 'nile', 'code', 'palm', 'river', 'desk', 'sail', 'mouse',
  'sand', 'shift', 'boat', 'save', 'click', 'tower', 'sun', 'disk',
  'byte', 'dune', 'type', 'moon', 'key', 'build', 'camel', 'print',
  'loop', 'date', 'draw', 'light', 'play', 'path', 'star', 'cloud',
]

export function newSprint() {
  const deck = [...words]
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const pick = deck[j]
    deck[j] = deck[i]
    deck[i] = pick
  }
  return {
    deck: ['cairo', ...deck], index: 0, cursor: 0, hits: 0, misses: 0,
    mistake: false, remaining: duration, deadline: null as number | null,
  }
}

type Sprint = ReturnType<typeof newSprint>
type Action = { type: 'tick' | 'pause', now: number } | { type: 'letter', now: number, key: string }

export function updateSprint(state: Sprint, action: Action): Sprint {
  if (!state.remaining) return state
  const remaining = state.deadline === null ? state.remaining : Math.max(0, state.deadline - action.now)
  if (!remaining || action.type === 'pause') return { ...state, remaining, deadline: null }
  if (action.type !== 'letter') return { ...state, remaining }

  // Advance automatically. An optional space between words costs no accuracy.
  if (action.key === ' ' && state.cursor === 0) return state
  const deadline = state.deadline ?? action.now + remaining
  const word = state.deck[state.index]
  if (action.key.toLowerCase() !== word[state.cursor]) {
    return { ...state, remaining, deadline, misses: state.misses + 1, mistake: true }
  }
  const complete = state.cursor + 1 === word.length
  return {
    ...state, remaining, deadline, hits: state.hits + 1, mistake: false,
    cursor: complete ? 0 : state.cursor + 1,
    index: complete ? (state.index + 1) % state.deck.length : state.index,
  }
}

export function sprintScore({ hits, misses, remaining }: Sprint) {
  // Use the active clock, capped at the deadline even when a timer tick is late.
  // Words advance automatically. No spaces are credited or accuracy penalty applied twice.
  const elapsed = duration - remaining
  return {
    wpm: elapsed > 0 ? Math.round(hits * 60_000 / (lettersPerWord * elapsed)) : 0,
    accuracy: Math.round(100 * hits / Math.max(1, hits + misses)),
  }
}
