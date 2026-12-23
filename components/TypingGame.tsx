import { useEffect, useReducer, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { duration, lettersPerWord, newSprint, sprintScore, updateSprint } from '@/lib/typing'
import { Counter } from './Counter'
import GameReplay from './GameReplay'

export default function TypingGame() {
  const [round, replay] = useState(0)
  return <div className="crt type-screen">
    <Sprint key={round} onReplay={() => flushSync(() => replay(round + 1))}/>
  </div>
}

function Sprint({ onReplay }: { onReplay: () => void }) {
  const [game, dispatch] = useReducer(updateSprint, undefined, newSprint)
  const [focused, setFocused] = useState(true)
  const field = useRef<HTMLInputElement>(null)
  const { deck, index, cursor, deadline, remaining, mistake } = game
  const word = deck[index]
  const next = deck[(index + 1) % deck.length]

  useEffect(() => {
    if (deadline === null) return
    const id = window.setInterval(() => dispatch({ type: 'tick', now: performance.now() }), 100)
    return () => window.clearInterval(id)
  }, [deadline])

  useEffect(() => {
    const blur = () => field.current?.blur()
    const onVisibility = () => { if (document.hidden) blur() }
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) blur() })
    observer.observe(field.current!)
    window.addEventListener('blur', blur)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      observer.disconnect()
      window.removeEventListener('blur', blur)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  if (!remaining) {
    const { wpm, accuracy } = sprintScore(game)
    const breakdown = `${game.hits} correct out of ${game.hits + game.misses} attempts in ${duration / 1000} seconds. Every ${lettersPerWord} correct letters count as one word.`
    return <div className="type-score">
      <div className="type-result" title={breakdown}>
        <strong aria-hidden><Counter value={String(wpm)}/><span>WPM</span></strong>
        <span aria-hidden>{accuracy}% ACC</span>
        <span className="sr" id="sprint-result">{wpm} words per minute, {accuracy} percent accuracy. {breakdown}</span>
      </div>
      <GameReplay label="Replay" onReplay={onReplay} description="sprint-result"/>
    </div>
  }

  return <>
    <div className="type-prompt" aria-hidden>
      <div className="type-clock">
        <span>{Math.ceil(remaining / 1000)}s</span>
        <span className="type-meter"><span style={{ width: 100 * remaining / duration + '%' }}/></span>
      </div>
      <strong className="type-word">
        <span>{word.slice(0, cursor)}</span><mark className={mistake ? 'miss' : ''}>{word[cursor]}</mark>{word.slice(cursor + 1)}
      </strong>
      <span className="type-hint">{!focused ? 'TAP HERE' : remaining === duration && deadline === null ? 'TYPE THIS' : '› ' + next}</span>
    </div>
    <span className="sr" role="status">{mistake ? 'Try '+word[cursor] : 'Type '+word}</span>
    <input ref={field} autoFocus type="text" inputMode="text" className="type-input"
      aria-label={'Typing sprint. Type '+word+'. You have 15 seconds from the first letter. Words advance automatically. Press Space or Escape, or tap the illustrated spacebar to exit.'}
      autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false}
      onPaste={e => e.preventDefault()} onDrop={e => e.preventDefault()}
      onKeyDown={e => { if (e.repeat && e.key.length === 1) e.preventDefault() }}
      onFocus={() => setFocused(true)}
      onBlur={() => { setFocused(false); dispatch({ type: 'pause', now: performance.now() }) }}
      onChange={e => {
        const key = e.currentTarget.value
        e.currentTarget.value = ''
        if (key.length === 1) dispatch({ type: 'letter', key, now: performance.now() })
      }}/>
  </>
}
