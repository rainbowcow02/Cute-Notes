import { memo } from 'react'
import './DreamAmbient.css'

const FULL_PUFF_INDICES = Array.from({ length: 14 }, (_, i) => i + 1)
const LITE_PUFF_INDICES = [1, 3]

interface DreamAmbientProps {
  variant?: 'full' | 'lite'
}

export const DreamAmbient = memo(function DreamAmbient({
  variant = 'full',
}: DreamAmbientProps) {
  const puffIndices = variant === 'full' ? FULL_PUFF_INDICES : LITE_PUFF_INDICES

  return (
    <div className={`dream-ambient dream-ambient--${variant}`} aria-hidden="true">
      <div className="dream-ambient__stars" />
      <div className="dream-ambient__cloud-field">
        {puffIndices.map((n) => (
          <span
            key={n}
            className={`dream-ambient__cloud-puff dream-ambient__cloud-puff--${n}`}
          />
        ))}
      </div>
      <div className="dream-ambient__clouds dream-ambient__clouds--horizon" />
      {variant === 'full' && <div className="dream-ambient__glitter" />}
    </div>
  )
})
