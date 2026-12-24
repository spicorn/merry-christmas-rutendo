import { Lottie } from 'lottie-react'
import { useReducedMotion } from 'motion/react'

type Props = {
  src: string
  className?: string
  label: string
  loop?: boolean
}

export function LottieBit({ src, className, label, loop = true }: Props) {
  const reduce = useReducedMotion()

  return (
    <Lottie
      src={src}
      autoplay={!reduce}
      loop={reduce ? false : loop}
      className={className}
      aria-label={label}
      role="img"
    />
  )
}
