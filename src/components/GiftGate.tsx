import { motion, useReducedMotion } from 'motion/react'
import { LottieBit } from './LottieBit'

type Props = {
  onOpen: () => void
}

export function GiftGate({ onOpen }: Props) {
  const reduce = useReducedMotion()

  return (
    <section className="gate">
      <motion.div
        className="gate-card"
        initial={reduce ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="gate-kicker">A Christmas gift 🎁</p>
        <LottieBit src={`${import.meta.env.BASE_URL}lottie/wrappedGift.json`} className="gate-lottie" label="Wrapped Christmas gift" />
        <h1>
          For you,
          <span className="script"> Rutendo</span>
        </h1>
        <p className="gate-copy">
          I wrapped our memories instead of a box. Open it slowly. Every photo is a moment I still keep.
        </p>
        <button type="button" className="btn btn-primary" onClick={onOpen}>
          Open your gift
        </button>
        <p className="gate-from">From Dancel, with love 💜</p>
      </motion.div>
    </section>
  )
}
