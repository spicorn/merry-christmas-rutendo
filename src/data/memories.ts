import photo01 from '../assets/1.jpeg'
import photo02 from '../assets/2.jpeg'
import photo03 from '../assets/3.jpeg'
import photo04 from '../assets/4.jpeg'
import photo05 from '../assets/5.jpeg'
import photo06 from '../assets/6.jpeg'
import photo07 from '../assets/7.jpeg'
import photo08 from '../assets/8.jpeg'
import photo09 from '../assets/9.jpeg'
import photo10 from '../assets/10.jpeg'
import photo11 from '../assets/11.jpeg'
import photo12 from '../assets/12.jpeg'
import photo13 from '../assets/13.jpeg'
import photo14 from '../assets/14.jpeg'
import photo15 from '../assets/15.jpeg'

export type MemoryShape = 'portrait' | 'tall' | 'landscape' | 'screen'
export type MemoryLayout = 'split' | 'split-reverse' | 'stack' | 'phone'

export type Memory = {
  id: string
  src: string
  alt: string
  title: string
  body: string
  emoji: string
  layout: MemoryLayout
  shape: MemoryShape
  width: number
  height: number
}

export function photoCap(memory: Pick<Memory, 'shape' | 'width'>) {
  if (memory.shape === 'screen') return Math.min(memory.width, 300)
  if (memory.shape === 'landscape') return Math.min(memory.width, 620)
  if (memory.shape === 'tall') return Math.min(memory.width, memory.width < 700 ? 320 : 360)
  return Math.min(memory.width, 420)
}

export const memories: Memory[] = [
  {
    id: 'look-back',
    src: photo01,
    alt: 'Rutendo smiling back at Dancel in a sunny park, both in white, with rose petals on the grass',
    title: 'You looked back, and I stayed',
    body: 'The park was loud with sun and trees, and then you turned toward me with that smile. I had my arm around you and I still remember how easy it felt. White shirts, green grass, a few rose petals on the ground. I did not need a speech. I just needed you close enough to see me looking.',
    emoji: '🌿',
    layout: 'split',
    shape: 'portrait',
    width: 1920,
    height: 2560,
  },
  {
    id: 'hold-on',
    src: photo02,
    alt: 'Rutendo and Dancel walking away together, holding hands, Dancel pointing toward the trees',
    title: 'Hold my hand. Look ahead.',
    body: 'We stood with our backs to the camera, fingers locked, and I pointed at the trees like I had something important to show you. I did not. I just wanted another second of walking beside you. That red path under our feet felt like the start of something I already wanted to keep.',
    emoji: '🤝',
    layout: 'split-reverse',
    shape: 'portrait',
    width: 1920,
    height: 2560,
  },
  {
    id: 'shoulders',
    src: photo03,
    alt: 'Rutendo standing behind Dancel on a park bench, hands on his shoulders, both smiling',
    title: 'Your hands found my shoulders',
    body: 'The bench under the tree. You stood behind me and rested your hands there, like you already knew I needed somewhere to land. I smiled because you were there, not because the camera asked. That is still one of my favorite pictures of us. Calm. Close. Ours.',
    emoji: '🌳',
    layout: 'split',
    shape: 'portrait',
    width: 810,
    height: 1080,
  },
  {
    id: 'look-at-me',
    src: photo04,
    alt: 'Rutendo gently lifting Dancel’s chin while he looks up at her from the bench',
    title: 'Look at me',
    body: 'You tipped my chin up and I closed my eyes. Not because I was shy of you. Because looking at you that close is still a lot, in the best way. Your hand was careful. Mine stayed on your arm. I keep this one because it feels like trust, not a pose.',
    emoji: '💜',
    layout: 'split-reverse',
    shape: 'portrait',
    width: 810,
    height: 1080,
  },
  {
    id: 'park-heart',
    src: photo05,
    alt: 'Rutendo and Dancel seen from behind, making a heart with their hands toward the trees',
    title: 'A heart we made with our hands',
    body: 'We did not need a caption that day. Our hands did it. A small heart against a big sky, the two of us facing the same trees, still holding on with the other hand. I love that we can be soft without making a scene of it.',
    emoji: '🫶',
    layout: 'split',
    shape: 'portrait',
    width: 810,
    height: 1080,
  },
  {
    id: 'cheek-kiss',
    src: photo06,
    alt: 'Close selfie of Rutendo kissing Dancel on the cheek under a blue canopy',
    title: 'That kiss on my cheek',
    body: 'You kissed my cheek and I tried to look calm for the camera. I was not calm. Your face was right there, warm and sure, and I remember thinking I could stay in that second for a long time. This is the kind of ordinary love I want more of.',
    emoji: '😘',
    layout: 'stack',
    shape: 'tall',
    width: 607,
    height: 1080,
  },
  {
    id: 'mirror',
    src: photo07,
    alt: 'Mirror selfie of Rutendo hugging Dancel from behind, her face hidden against him',
    title: 'You hid, and I still felt you',
    body: 'Bathroom mirror. You hugged me from behind and tucked your face into my shoulder. The room was small and ordinary, and somehow it felt like home. I love this picture because you were not performing. You were just holding me.',
    emoji: '🪞',
    layout: 'stack',
    shape: 'tall',
    width: 1182,
    height: 2560,
  },
  {
    id: 'car-selfie',
    src: photo08,
    alt: 'Car selfie of Rutendo and Dancel smiling together in the front seats',
    title: 'Just us, in the car',
    body: 'No big plan. Just a selfie in the car, you in your denim jacket, both of us smiling like the day had been kind. Those are the photos I open when I miss you. Not the dressed-up ones. The real ones. The ones that still smell like an afternoon we actually lived.',
    emoji: '🚗',
    layout: 'stack',
    shape: 'tall',
    width: 428,
    height: 928,
  },
  {
    id: 'three-am',
    src: photo09,
    alt: 'Late-night video call with Rutendo in a pink bonnet and Dancel smiling in the small window',
    title: 'Three in the morning',
    body: 'The clock said 3:00. You were in your pink bonnet, half awake, and I was still on the call because hearing you breathe was enough. Love is not always flowers and parks. Sometimes it is a sleepy screen, a quiet room, and choosing to stay on the line.',
    emoji: '🌙',
    layout: 'phone',
    shape: 'screen',
    width: 738,
    height: 1600,
  },
  {
    id: 'fell-asleep',
    src: photo10,
    alt: 'Video call of Rutendo with her eyes closed and Dancel resting on the other side',
    title: 'You fell asleep on the call',
    body: 'Your eyes closed. Mine did too. We did not hang up. I keep this one because it is unposed and honest. No smile for the camera. Just two people who did not want the night to end, even from far away.',
    emoji: '😴',
    layout: 'phone',
    shape: 'screen',
    width: 738,
    height: 1600,
  },
  {
    id: 'silly',
    src: photo11,
    alt: 'Close selfie of Rutendo and Dancel making kissy faces against a brick wall',
    title: 'We can be ridiculous together',
    body: 'Kissy faces by the brick wall. Your hand on my chin. Me trying to look serious and failing. I love that we do not have to be perfect to be close. Some of my favorite love is the silly kind, the kind that makes us laugh at ourselves.',
    emoji: '😚',
    layout: 'stack',
    shape: 'landscape',
    width: 928,
    height: 428,
  },
  {
    id: 'dont-look',
    src: photo12,
    alt: 'Dancel playfully covering Rutendo’s eyes while she laughs',
    title: 'I covered your eyes. You laughed anyway.',
    body: 'I put my arm across your eyes and you laughed with your whole face. That laugh is my favorite sound, Christmas or not. I like knowing I can make you laugh even when you cannot see me. I like knowing you let me be playful with you.',
    emoji: '😂',
    layout: 'stack',
    shape: 'landscape',
    width: 928,
    height: 428,
  },
  {
    id: 'lean',
    src: photo13,
    alt: 'Rutendo resting on Dancel’s shoulder while he smiles at the camera',
    title: 'You leaned on me',
    body: 'You rested on my shoulder and I smiled like I had won something. I had. It is a small thing, your weight against me, but it tells me you feel safe. I want to keep being a place you can lean.',
    emoji: '🤗',
    layout: 'stack',
    shape: 'landscape',
    width: 928,
    height: 428,
  },
  {
    id: 'dashboard-heart',
    src: photo14,
    alt: 'Two hands forming a heart in front of a car dashboard',
    title: 'Heart over the dashboard',
    body: 'Our hands made a heart in the car, radio still on, brick wall outside the window. No speech. Just us, choosing the small romantic thing in the middle of an ordinary drive. I still see our fingers when I think of that day.',
    emoji: '❤️',
    layout: 'stack',
    shape: 'tall',
    width: 471,
    height: 1020,
  },
  {
    id: 'stay',
    src: photo15,
    alt: 'Rutendo resting her head on Dancel while they look softly at the camera',
    title: 'Stay here',
    body: 'Your head on my shoulder. Soft eyes. No joke this time. This is the picture I want under the tree. Not because it is perfect, but because it is us, quiet and close, already home.',
    emoji: '🎄',
    layout: 'stack',
    shape: 'landscape',
    width: 928,
    height: 428,
  },
]
