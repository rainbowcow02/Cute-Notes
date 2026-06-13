import { getCardStyle } from '../data/cardStyles'
import type { CardStyleId } from '../types/note'

/** Matches EnvelopeSvg geometry */
const W = 260
const SEAL_Y = 58
const H = 166

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function buildOgEnvelopeSvg(styleId: CardStyleId = 'grid-garden'): string {
  const style = getCardStyle(styleId)
  const { outer, inner, flap, seal, sealText } = style.envelope
  const motif = escapeXml(style.motif)

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#dceeff"/>
      <stop offset="28%" stop-color="#e8e4ff"/>
      <stop offset="52%" stop-color="#f0e0f8"/>
      <stop offset="78%" stop-color="#fce4f0"/>
      <stop offset="100%" stop-color="#fff0f5"/>
    </linearGradient>
    <radialGradient id="skyGlow1" cx="12%" cy="35%" r="45%">
      <stop offset="0%" stop-color="rgba(220,210,255,0.5)"/>
      <stop offset="100%" stop-color="rgba(220,210,255,0)"/>
    </radialGradient>
    <radialGradient id="skyGlow2" cx="88%" cy="28%" r="40%">
      <stop offset="0%" stop-color="rgba(200,230,255,0.55)"/>
      <stop offset="100%" stop-color="rgba(200,230,255,0)"/>
    </radialGradient>
    <filter id="shadow" x="-50%" y="-30%" width="200%" height="200%">
      <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#3d2d5c" flood-opacity="0.14"/>
    </filter>
    <radialGradient id="groundShadow" cx="50%" cy="0%" rx="61%" ry="32.5%">
      <stop offset="0%" stop-color="rgba(45,30,70,0.52)"/>
      <stop offset="40%" stop-color="rgba(45,30,70,0.31)"/>
      <stop offset="66%" stop-color="rgba(45,30,70,0.13)"/>
      <stop offset="94%" stop-color="rgba(45,30,70,0)"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#sky)"/>
  <rect width="1200" height="630" fill="url(#skyGlow1)"/>
  <rect width="1200" height="630" fill="url(#skyGlow2)"/>

  <g transform="translate(600 340)">
    <ellipse cx="0" cy="176" rx="105" ry="38" fill="url(#groundShadow)"/>

    <g transform="scale(2) translate(-130 -83)" filter="url(#shadow)">
      <path
        d="M 0 0 L 0 ${H - 6} Q 0 ${H} 6 ${H} L ${W - 6} ${H} Q ${W} ${H} ${W} ${H - 6} L ${W} 0 Z"
        fill="${inner}"
      />
      <polygon points="0,${SEAL_Y} ${W / 2},${SEAL_Y} 0,${H}" fill="${outer}"/>
      <polygon points="${W},${SEAL_Y} ${W / 2},${SEAL_Y} ${W},${H}" fill="${outer}"/>
      <polygon points="0,0 ${W},0 ${W / 2},${SEAL_Y}" fill="${flap}"/>
      <circle cx="${W / 2}" cy="${SEAL_Y}" r="22" fill="${seal}"/>
      <text
        x="${W / 2}"
        y="59"
        text-anchor="middle"
        dominant-baseline="middle"
        fill="${sealText}"
        font-size="18"
        font-family="Georgia, serif"
      >${motif}</text>
    </g>
  </g>
</svg>`
}
