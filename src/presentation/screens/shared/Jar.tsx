import { dipClass } from './dipClass'

interface JarProps {
  /** One stick end pokes out of the jar per id (the first nine). */
  stickIds: string[]
  className?: string
}

// x position, lean and height of each stick, filled from the middle outwards.
const SLOTS = [
  [80, -3, 8],
  [62, -13, 22],
  [98, 12, 18],
  [72, -7, 34],
  [90, 6, 36],
  [52, -20, 46],
  [108, 19, 44],
  [66, 4, 56],
  [96, -5, 58],
]

/** Purely decorative: everything the jar shows is also available as text nearby. */
export function Jar({ stickIds, className }: JarProps) {
  return (
    <svg
      className={className ? `jar ${className}` : 'jar'}
      viewBox="0 0 160 190"
      aria-hidden="true"
      focusable="false"
    >
      {stickIds.slice(0, SLOTS.length).map((id, i) => {
        const [x, lean, top] = SLOTS[i]
        return (
          <g key={id} className={dipClass(id)} transform={`rotate(${lean} ${x} 165)`}>
            <rect
              x={x - 8}
              y={top}
              width="16"
              height={170 - top}
              rx="8"
              fill="var(--wood)"
              stroke="var(--wood-edge)"
              strokeWidth="2"
            />
            <path d={`M${x - 8} ${top + 26}V${top + 8}a8 8 0 0 1 16 0v18Z`} fill="var(--dip)" />
          </g>
        )
      })}
      <path
        d="M40 62h80v10c14 6 20 16 20 30v62c0 14-9 22-24 22H44c-15 0-24-8-24-22v-62c0-14 6-24 20-30Z"
        fill="var(--glass)"
        stroke="var(--glass-edge)"
        strokeWidth="4"
      />
      <rect x="35" y="56" width="90" height="14" rx="7" fill="var(--glass-edge)" />
      <path d="M33 108v52" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity="0.7" />
    </svg>
  )
}
