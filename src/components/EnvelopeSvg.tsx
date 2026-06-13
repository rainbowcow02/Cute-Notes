import type { CardStyle } from '../data/cardStyles'

interface EnvelopePartProps {
  envelope: CardStyle['envelope']
  motif: string
  flapOpen?: boolean
  sealBreak?: boolean
}

/** Shared vertices: flap bottom & wing tops meet at y=58, full width 0–260 */
const W = 260
const SEAL_Y = 58
const FLAP_HINGE_X = W / 2
const FLAP_HINGE_Y = 0
const H = 166

export function EnvelopeBody({ envelope }: Pick<EnvelopePartProps, 'envelope'>) {
  return (
    <div className="envelope__body-wrap">
      <svg
        className="envelope__svg envelope__svg--body"
        viewBox={`0 0 ${W} ${H}`}
        width={W}
        height={H}
        aria-hidden="true"
      >
        <defs>
          <filter
            id="envelope-shadow"
            x="-50%"
            y="-30%"
            width="200%"
            height="200%"
            colorInterpolationFilters="sRGB"
          >
            <feDropShadow
              in="SourceAlpha"
              dx="0"
              dy="8"
              stdDeviation="8"
              floodColor="#3d2d5c"
              floodOpacity="0.14"
              result="shadow"
            />
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g className="envelope__body" filter="url(#envelope-shadow)">
          <path
            d={`M 0 0 L 0 ${H - 6} Q 0 ${H} 6 ${H} L ${W - 6} ${H} Q ${W} ${H} ${W} ${H - 6} L ${W} 0 Z`}
            fill={envelope.inner}
          />
          <polygon points={`0,${SEAL_Y} ${W / 2},${SEAL_Y} 0,${H}`} fill={envelope.outer} />
          <polygon points={`${W},${SEAL_Y} ${W / 2},${SEAL_Y} ${W},${H}`} fill={envelope.outer} />
        </g>
      </svg>
    </div>
  )
}

export function EnvelopeFlap({
  envelope,
  motif,
  flapOpen = false,
  sealBreak = false,
}: EnvelopePartProps) {
  return (
    <div className="envelope__flap-wrap">
      <svg
        className="envelope__svg envelope__svg--flap"
        viewBox={`0 0 ${W} ${H}`}
        width={W}
        height={H}
        aria-hidden="true"
      >
        <g className={`envelope__flap${flapOpen ? ' envelope__flap--open' : ''}`}>
          {/* Closed: wide edge at top, apex at seal. Opens by folding back around top hinge. */}
          <polygon
            points={`0,0 ${W},0 ${W / 2},${SEAL_Y}`}
            fill={envelope.flap}
          />
          {flapOpen && (
            <animateTransform
              attributeName="transform"
              attributeType="XML"
              type="rotate"
              from={`0 ${FLAP_HINGE_X} ${FLAP_HINGE_Y}`}
              to={`-180 ${FLAP_HINGE_X} ${FLAP_HINGE_Y}`}
              dur="0.36s"
              begin="0.12s"
              fill="freeze"
              calcMode="spline"
              keySplines="0.25 0.85 0.35 1"
              keyTimes="0;1"
            />
          )}
        </g>
        <g className={`envelope__seal${sealBreak ? ' envelope__seal--break' : ''}`}>
          <circle cx={W / 2} cy={SEAL_Y} r={22} fill={envelope.seal} />
          <text
            x={W / 2}
            y={SEAL_Y + 1}
            textAnchor="middle"
            dominantBaseline="middle"
            fill={envelope.sealText}
            fontSize={18}
          >
            {motif}
          </text>
        </g>
      </svg>
    </div>
  )
}

/** Legacy wrapper — prefer EnvelopeBody + EnvelopeFlap for card slot z-layering */
export function EnvelopeSvg(props: EnvelopePartProps) {
  return (
    <>
      <EnvelopeBody envelope={props.envelope} />
      <EnvelopeFlap {...props} />
    </>
  )
}
