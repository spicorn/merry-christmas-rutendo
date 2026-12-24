import { useState, type CSSProperties } from 'react'
import { Heart } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { GiftGate } from './components/GiftGate'
import { LottieBit } from './components/LottieBit'
import { MemoryChapter } from './components/MemoryChapter'
import { Snowfall } from './components/Snowfall'
import { memories, photoCap } from './data/memories'
import { celebrate } from './lib/celebrate'
import './App.css'

function App() {
  const [opened, setOpened] = useState(false)
  const reduce = useReducedMotion()
  const hero = memories[0]

  const openGift = () => {
    setOpened(true)
    celebrate(0.42)
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <>
      <Snowfall />
      {!opened ? (
        <GiftGate onOpen={openGift} />
      ) : (
        <>
      <a className="skip" href="#letter">
        Skip to the letter
      </a>
      <header className="topbar">
        <p>
          Rutendo <span aria-hidden="true">💜</span> Dancel
        </p>
        <a href="#stay">Last photo</a>
      </header>

      <main>
        <section className="hero" id="letter">
          <div className="hero-copy">
            <p className="hero-kicker">Merry Christmas, my love 🎄</p>
            <h1>
              Every memory,
              <span> kept close.</span>
            </h1>
            <p className="hero-lead">
              A little Christmas story of us. Parks, late calls, silly faces, and the quiet ways you make me feel at home.
            </p>
            <a className="btn btn-primary" href="#look-back">
              Walk through our photos
            </a>
          </div>
          <div className="hero-visual">
            <img
              src={hero.src}
              alt={hero.alt}
              className="hero-photo"
              style={
                {
                  '--photo-cap': `${photoCap(hero)}px`,
                  '--photo-w': hero.width,
                  '--photo-h': hero.height,
                } as CSSProperties
              }
            />
          </div>
        </section>

        <section className="letter">
          <LottieBit src={`${import.meta.env.BASE_URL}lottie/evergreenTree.json`} className="letter-tree" label="Christmas tree" />
          <p className="letter-hello">Dear Rutendo,</p>
          <div className="letter-body">
            <p>
              I do not even know where to start, because words still feel small when I try to tell you what you mean to me. So I made this instead. A Christmas walk through the pictures we kept.
            </p>
            <p>
              Sometimes I stare at these photos and wonder how I got lucky enough to meet you. You have been my peace on loud days, and the reason I smile when a day feels heavy. You did not just walk into my life. You stayed, softly, and made a home there.
            </p>
            <p>
              There are nights I lie awake thinking about you. A lot, ufunge. The park. The bench. The 3am calls. The way you laugh when I cover your eyes. I do not want a single Christmas after this without you in it.
            </p>
            <p>
              If you ever doubt it, even for a second, know this. I choose you. Quiet days. Loud days. Every day.
            </p>
          </div>
          <p className="letter-sign script">Yours, Dancel</p>
        </section>

        <section className="story" aria-label="Our memories">
          {memories.map((memory, index) => (
            <MemoryChapter key={memory.id} memory={memory} index={index} />
          ))}
        </section>

        <motion.section
          className="closing"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <LottieBit src={`${import.meta.env.BASE_URL}lottie/revolvingHearts.json`} className="closing-hearts" label="Revolving hearts" />
          <h2>Merry Christmas, Rutendo</h2>
          <p>
            If Christmas is about coming home, you are already that for me. I love you. Keep writing this with me?
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => celebrate(0.55)}
          >
            <Heart size={18} strokeWidth={1.75} aria-hidden="true" />
            Send you a little love
          </button>
          <p className="closing-from">Always, Dancel 💜🎄</p>
        </motion.section>
      </main>
        </>
      )}
    </>
  )
}

export default App
