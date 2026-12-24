import { useReducedMotion } from 'motion/react'

const flakes = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: `${(index * 17 + 6) % 100}%`,
  delay: `${(index % 8) * 0.7}s`,
  duration: `${11 + (index % 6)}s`,
  size: `${6 + (index % 5)}px`,
  drift: `${index % 2 === 0 ? 18 : -16}px`,
}))

export function Snowfall() {
  const reduce = useReducedMotion()
  if (reduce) return null

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            width: flake.size,
            height: flake.size,
            ['--drift' as string]: flake.drift,
          }}
        />
      ))}
    </div>
  )
}
