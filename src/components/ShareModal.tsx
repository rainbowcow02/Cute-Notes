import { useCallback, useEffect, useState } from 'react'
import './ShareModal.css'

interface ShareModalProps {
  url: string
  onClose: () => void
}

const FAREWELL_HOLD_MS = 650
const FADE_OUT_MS = 350
const CLOSE_MS = FAREWELL_HOLD_MS + FADE_OUT_MS

export function ShareModal({ url, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false)
  const [closing, setClosing] = useState(false)

  const beginClose = useCallback(() => {
    setClosing((wasClosing) => (wasClosing ? wasClosing : true))
  }, [])

  useEffect(() => {
    if (!closing) return
    const timer = window.setTimeout(onClose, CLOSE_MS)
    return () => window.clearTimeout(timer)
  }, [closing, onClose])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') beginClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [beginClose])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* fallback: user can select manually */
    }
  }

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) beginClose()
  }

  return (
    <div
      className={`modal-backdrop${closing ? ' modal-backdrop--closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={closing ? undefined : 'share-title'}
      onClick={handleBackdropClick}
    >
      <div
        className={`share-modal${closing ? ' share-modal--closing' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="share-modal__body" aria-hidden={closing}>
          <button type="button" className="share-modal__close" onClick={beginClose} aria-label="Close">
            ×
          </button>
          <h2 id="share-title" className="share-modal__title">
            Your wish is drifting ✨
          </h2>
          <p className="share-modal__subtitle">
            Share this link — no account, just starlight
          </p>
          <div className="share-modal__url-row">
            <input className="share-modal__url" readOnly value={url} onFocus={(e) => e.target.select()} />
            <button
              type="button"
              className={`share-modal__copy${copied ? ' share-modal__copy--copied' : ''}`}
              onClick={copy}
            >
              {copied ? 'Copied!' : 'Copy link'}
            </button>
          </div>
          <p className="share-modal__hint">Send via text, DMs, or anywhere the sky reaches</p>
        </div>

        <p className="share-modal__farewell" aria-live="polite">
          <span className="share-modal__farewell-text">Back to the clouds</span>
          <span className="share-modal__farewell-sparkles" aria-hidden="true">
            ✧ ✦ ✧
          </span>
        </p>
      </div>
    </div>
  )
}
