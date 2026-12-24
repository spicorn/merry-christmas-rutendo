import type { CSSProperties } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { photoCap, type Memory } from '../data/memories'

type Props = {
  memory: Memory
  index: number
}

export function MemoryChapter({ memory, index }: Props) {
  const reduce = useReducedMotion()
  const cap = photoCap(memory)

  return (
    <motion.article
      id={memory.id}
      className={`memory memory-${memory.layout} shape-${memory.shape}`}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="memory-copy">
        <p className="memory-emoji" aria-hidden="true">
          {memory.emoji}
        </p>
        <h2>{memory.title}</h2>
        <p>{memory.body}</p>
      </div>
      <figure
        className={`memory-photo ${memory.shape === 'screen' ? 'is-phone' : ''}`}
        style={
          {
            '--photo-cap': `${cap}px`,
            '--photo-w': memory.width,
            '--photo-h': memory.height,
          } as CSSProperties
        }
      >
        <img
          src={memory.src}
          alt={memory.alt}
          loading={index < 2 ? 'eager' : 'lazy'}
          decoding="async"
        />
      </figure>
    </motion.article>
  )
}
