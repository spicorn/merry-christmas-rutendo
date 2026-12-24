import confetti from 'canvas-confetti'

const colors = ['#7D5A9E', '#1F5A42', '#A33B4C', '#B8923E', '#F4EEF8', '#C4A4DC']

export function celebrate(originY = 0.35) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) return

  confetti({
    particleCount: 90,
    spread: 72,
    startVelocity: 38,
    origin: { x: 0.5, y: originY },
    colors,
    scalar: 0.95,
  })

  window.setTimeout(() => {
    confetti({
      particleCount: 46,
      angle: 60,
      spread: 58,
      origin: { x: 0, y: 0.7 },
      colors,
    })
    confetti({
      particleCount: 46,
      angle: 120,
      spread: 58,
      origin: { x: 1, y: 0.7 },
      colors,
    })
  }, 180)
}
