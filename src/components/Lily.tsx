import { useEffect, useId, useRef, useState } from 'react'
import { motion, useReducedMotion, type Transition } from 'framer-motion'

/*
 * Easter egg: Lily, a small pomsky, waits below the sill of the ground-floor window to the right of the
 * door in the drawing of the pub front, until somebody taps the drawing five times in a second. She pops
 * up behind the glass, says woof, and goes back down.
 */

const snap: Transition = { type: 'spring', stiffness: 520, damping: 46, mass: 1 }

/** Five taps inside a second, and someone pops up to say hello. */
export function useKnock(times = 5, within = 1000, stay = 5000) {
  const taps = useRef<number[]>([])
  const [up, setUp] = useState(false)
  useEffect(() => {
    if (!up) return
    const t = window.setTimeout(() => setUp(false), stay)
    return () => window.clearTimeout(t)
  }, [up, stay])
  const knock = () => {
    const now = performance.now()
    taps.current = [...taps.current.filter((t) => now - t < within), now]
    if (taps.current.length >= times) {
      taps.current = []
      setUp(true)
    }
  }
  return { up, knock }
}

/** Lily inside a window of the drawing. The window is given in the drawing's own units; she sits on its sill. */
export function Lily({
  up,
  x,
  y,
  width,
  height,
}: {
  up: boolean
  x: number
  y: number
  width: number
  height: number
}) {
  const reduce = useReducedMotion()
  const clip = `lily-window-${useId().replace(/:/g, '')}`
  const w = width * 0.74
  const h = (w * 150) / 160
  return (
    <g className="lily" aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <rect x={x} y={y} width={width} height={height} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <motion.g initial={false} animate={{ y: up ? 0 : h + 2 }} transition={reduce ? { duration: 0 } : snap}>
          <svg
            x={x + (width - w) / 2}
            y={y + height - h}
            width={w}
            height={h}
            viewBox="0 0 160 150"
            className={up ? 'is-up' : ''}
          >
            <path d="M30 150 Q26 118 44 104 L116 104 Q134 118 130 150 Z" fill="#eceae6" />
            <g className="lily__ear lily__ear--l">
              <path d="M38 70 Q34 34 48 14 Q62 26 72 50 Z" fill="#596070" />
              <path d="M45 60 Q44 38 50 26 Q58 36 64 52 Z" fill="#f2c9c0" />
            </g>
            <g className="lily__ear lily__ear--r">
              <path d="M122 70 Q126 34 112 14 Q98 26 88 50 Z" fill="#596070" />
              <path d="M115 60 Q116 38 110 26 Q102 36 96 52 Z" fill="#f2c9c0" />
            </g>
            <path
              d="M80 36 C 112 36 130 56 132 82 C 134 104 120 122 80 124 C 40 122 26 104 28 82 C 30 56 48 36 80 36 Z"
              fill="#5f6675"
            />
            <path
              d="M30 86 C 32 70 44 64 58 68 C 68 71 74 76 80 84 C 86 76 92 71 102 68 C 116 64 128 70 130 86 C 132 108 116 124 80 125 C 44 124 28 108 30 86 Z"
              fill="#f7f6f3"
            />
            <ellipse cx="60" cy="62" rx="6" ry="4" fill="#f7f6f3" />
            <ellipse cx="100" cy="62" rx="6" ry="4" fill="#f7f6f3" />
            <path d="M30 92 l-6 4 l6 3 l-5 5 l7 1 l-3 6 l8 -2" fill="#f7f6f3" />
            <path d="M130 92 l6 4 l-6 3 l5 5 l-7 1 l3 6 l-8 -2" fill="#f7f6f3" />
            {/* one blue eye, one brown */}
            <g className="lily__eye">
              <ellipse cx="62" cy="82" rx="7.5" ry="8" fill="#1d2433" />
              <circle cx="62" cy="82" r="5.6" fill="#5aaee8" />
              <circle cx="62" cy="82.5" r="3" fill="#141a26" />
              <circle cx="64.2" cy="79.6" r="1.7" fill="#fff" />
            </g>
            <g className="lily__eye">
              <ellipse cx="98" cy="82" rx="7.5" ry="8" fill="#1d2433" />
              <circle cx="98" cy="82" r="5.6" fill="#8a5a2b" />
              <circle cx="98" cy="82.5" r="3" fill="#141a26" />
              <circle cx="100.2" cy="79.6" r="1.7" fill="#fff" />
            </g>
            <path d="M71 98 Q80 93 89 98 Q87 105 80 106 Q73 105 71 98 Z" fill="#1b1b1d" />
            <ellipse cx="77" cy="97.6" rx="2.6" ry="1.3" fill="#fff" opacity=".5" />
            <path
              d="M80 106 V110 M80 110 Q75 115 69 111 M80 110 Q85 115 91 111"
              stroke="#1b1b1d"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <path d="M76 112.5 Q80 121 84 112.5 Z" fill="#f08aa0" />
            <g fill="#f7f6f3" stroke="#d8d5ce" strokeWidth="1">
              <ellipse cx="46" cy="140" rx="16" ry="10" />
              <ellipse cx="114" cy="140" rx="16" ry="10" />
            </g>
            <path
              d="M40 136 v6 M46 135 v7 M52 136 v6 M108 136 v6 M114 135 v7 M120 136 v6"
              stroke="#cfcac0"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </motion.g>
      </g>
    </g>
  )
}

/** Her "woof!", placed over the drawing as a percentage of its width and height. */
export function LilyWoof({ up, left, bottom }: { up: boolean; left: string; bottom: string }) {
  return (
    <span className={`lily__woof ${up ? 'is-up' : ''}`} style={{ left, bottom }} aria-hidden="true">
      woof!
    </span>
  )
}
