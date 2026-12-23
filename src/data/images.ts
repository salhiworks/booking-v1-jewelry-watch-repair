import { asset } from '@/lib/asset'

/**
 * Every photo on the site, in one place. Replace a file in public/images to change it everywhere.
 * All photos: Unsplash License (free for commercial use). Credits: README.md → "Photography".
 *
 * The watch and the ring were cut to a white background, so they lie directly on the page color
 * (src/index.css blends them with "multiply"). Use a white background for your own photos too.
 */
export interface SiteImage {
  src: string
  srcSet?: string
  width: number
  height: number
  alt: string
}

export const images = {
  /** The photo under the loupe, 3:2. */
  hero: {
    src: asset('/images/hero.webp'),
    srcSet: `${asset('/images/hero-900.webp')} 900w, ${asset('/images/hero.webp')} 1600w`,
    width: 1600,
    height: 1066,
    alt: 'Close-up of an old pocket watch lying on white: its ribbed crown, the metal ring behind it and a chain clipped to that ring.',
  },
  /** The same photo, twice as large: only the loupe shows it. */
  heroLoupe: { src: asset('/images/hero-loupe.webp'), width: 3200, height: 2134, alt: '' },
  ring: {
    src: asset('/images/ring.webp'),
    width: 960,
    height: 708,
    alt: 'An old silver ring with a pale oval stone held by a toothed setting.',
  },
  movement: {
    src: asset('/images/movement.webp'),
    width: 1120,
    height: 1120,
    alt: 'Inside a mechanical watch: steel and brass wheels, with small red jewels set in the plates.',
  },
} satisfies Record<string, SiteImage>

/**
 * Where the loupe can rest, and what the workshop looks at there.
 * x and y are measured on the photo, from its left and top edge (0 to 1). If you change the photo, change these.
 */
export const loupeSpots = [
  { id: 'crown', label: 'Crown', x: 0.438, y: 0.5, note: 'Does it wind, pull out and push back in cleanly? Water and dust often get into a watch here.' },
  { id: 'ring', label: 'Ring', x: 0.562, y: 0.535, note: 'Where metal rubs on metal, and how much of it is left before it wears through.' },
  { id: 'case', label: 'Case', x: 0.688, y: 0.49, note: 'Scratches, dents and worn plating, and whether the back still closes tightly.' },
  { id: 'clasp', label: 'Clasp', x: 0.6, y: 0.685, note: 'Does it open, close and stay closed? A tired spring is a common reason a chain gets lost.' },
]
