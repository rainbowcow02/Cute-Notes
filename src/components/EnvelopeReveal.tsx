import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { NoteData } from '../types/note'
import { getCardStyle } from '../data/cardStyles'
import { NoteCard } from './NoteCard'
import { EnvelopeBody, EnvelopeFlap } from './EnvelopeSvg'
import './EnvelopeReveal.css'

type RevealPhase = 'sealed' | 'opening' | 'revealed'

interface EnvelopeRevealProps {
  note: NoteData
}

/** Card rise delay (850ms) + duration (1100ms) + small buffer */
const OPENING_MS = 2000
/** Valediction stagger (240ms) + note-reveal-rise duration (450ms) */
const TEXT_REVEAL_COMPLETE_MS = 690

export function EnvelopeReveal({ note }: EnvelopeRevealProps) {
  const [phase, setPhase] = useState<RevealPhase>('sealed')
  const [showSendBack, setShowSendBack] = useState(false)
  const style = getCardStyle(note.styleId)
  const isAnimating = phase !== 'sealed'
  const flapOpen = isAnimating
  const sealBreak = isAnimating

  useEffect(() => {
    if (phase !== 'opening') return
    const id = window.setTimeout(() => setPhase('revealed'), OPENING_MS)
    return () => window.clearTimeout(id)
  }, [phase])

  useEffect(() => {
    if (phase !== 'revealed') {
      setShowSendBack(false)
      return
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const delayMs = reducedMotion ? 0 : TEXT_REVEAL_COMPLETE_MS
    const id = window.setTimeout(() => setShowSendBack(true), delayMs)
    return () => window.clearTimeout(id)
  }, [phase])

  const handleOpen = useCallback(() => {
    if (phase !== 'sealed') return
    setPhase('opening')
  }, [phase])

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (phase !== 'sealed') return
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        handleOpen()
      }
    },
    [phase, handleOpen],
  )

  return (
    <div className={`envelope-scene envelope-scene--${phase}`}>
      <div
        className="envelope-scene__stage"
        role={phase === 'sealed' ? 'button' : undefined}
        tabIndex={phase === 'sealed' ? 0 : undefined}
        aria-label={phase === 'sealed' ? 'Open your note' : undefined}
        aria-busy={phase === 'opening' ? true : undefined}
        onClick={phase === 'sealed' ? handleOpen : undefined}
        onKeyDown={phase === 'sealed' ? handleKeyDown : undefined}
      >
        <div
          className={`envelope-scene__prompt-row${
            isAnimating ? ' envelope-scene__prompt-row--fade' : ''
          }`}
        >
          <p className="envelope__prompt">You've got a note 💌</p>
          <span className="envelope__hint">tap to open</span>
        </div>

        <div className="envelope-scene__stack">
          <EnvelopeBody envelope={style.envelope} />
          {isAnimating && (
            <div
              className={`envelope-reveal envelope-reveal--rising${
                phase === 'revealed' ? ' envelope-reveal--complete' : ''
              }`}
            >
              <NoteCard note={note} showParticles revealContent={phase === 'revealed'} />
            </div>
          )}
          <EnvelopeFlap
            envelope={style.envelope}
            motif={style.motif}
            flapOpen={flapOpen}
            sealBreak={sealBreak}
          />
        </div>
      </div>

      {showSendBack && (
        <Link to="/" className="envelope-scene__send-back">
          Send one back 💌
        </Link>
      )}
    </div>
  )
}
