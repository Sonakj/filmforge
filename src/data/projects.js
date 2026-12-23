/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO DATA — the single file that drives the Featured Work grid.
 *
 *  Every entry below is a DEMO PLACEHOLDER, clearly labelled on the site.
 *  None of them is client work. Replace them with real FILMFORGE projects:
 *
 *  {
 *    id:       unique string
 *    title:    project title
 *    category: one of the keys in `categories` below
 *    client:   '' unless you have permission to name the client
 *    year:     e.g. '2026'
 *    summary:  one or two lines
 *    video:    'media/your-film.mp4' (or hosted MP4 URL); '' = animated placeholder
 *    poster:   'media/your-film.jpg'; '' = generated artwork from `scene`
 *    scene:    artwork used when no poster is set (see components/Scene.jsx)
 *    size:     'wide' | 'tall' | 'large' | 'std'  (grid footprint)
 *    demo:     true for placeholders — shows the "DEMO" label. Set false for real work.
 *  }
 * ─────────────────────────────────────────────────────────────
 */
export const categories = [
  { key: 'all', label: 'ALL' },
  { key: 'real-estate', label: 'REAL ESTATE' },
  { key: 'corporate', label: 'CORPORATE' },
  { key: 'products', label: 'PRODUCTS' },
  { key: 'startups', label: 'STARTUPS' },
  { key: 'travel', label: 'TRAVEL' },
  { key: 'automotive', label: 'AUTOMOTIVE' },
  { key: 'motion', label: 'MOTION GRAPHICS' },
];

export const projects = [
  {
    id: 'demo-skyline',
    title: 'Skyline Residences',
    category: 'real-estate',
    client: '',
    year: '',
    summary: 'Concept demo — twilight aerial reveal for a premium residential tower.',
    video: '',
    poster: '',
    scene: 'skyline',
    size: 'large',
    demo: true,
  },
  {
    id: 'demo-precision',
    title: 'Precision in Motion',
    category: 'products',
    client: '',
    year: '',
    summary: 'Concept demo — macro light-sculpted product hero film.',
    video: '',
    poster: '',
    scene: 'product',
    size: 'tall',
    demo: true,
  },
  {
    id: 'demo-nightdrive',
    title: 'Night Drive',
    category: 'automotive',
    client: '',
    year: '',
    summary: 'Concept demo — anamorphic light trails and performance stance.',
    video: '',
    poster: '',
    scene: 'car',
    size: 'wide',
    demo: true,
  },
  {
    id: 'demo-vision',
    title: 'The Vision Statement',
    category: 'corporate',
    client: '',
    year: '',
    summary: 'Concept demo — leadership brand film with editorial pacing.',
    video: '',
    poster: '',
    scene: 'towers',
    size: 'std',
    demo: true,
  },
  {
    id: 'demo-launch',
    title: 'Day One Launch',
    category: 'startups',
    client: '',
    year: '',
    summary: 'Concept demo — high-energy launch film for a product debut.',
    video: '',
    poster: '',
    scene: 'ascent',
    size: 'std',
    demo: true,
  },
  {
    id: 'demo-coastline',
    title: 'Coastline Stories',
    category: 'travel',
    client: '',
    year: '',
    summary: 'Concept demo — golden-hour destination film.',
    video: '',
    poster: '',
    scene: 'horizon',
    size: 'wide',
    demo: true,
  },
  {
    id: 'demo-orbit',
    title: 'Orbit — Logo Sting',
    category: 'motion',
    client: '',
    year: '',
    summary: 'Concept demo — 3D metallic logo reveal with orbiting light.',
    video: '',
    poster: '',
    scene: 'shards',
    size: 'std',
    demo: true,
  },
  {
    id: 'demo-interiors',
    title: 'Interior Light Study',
    category: 'real-estate',
    client: '',
    year: '',
    summary: 'Concept demo — slow, warm walkthrough of a luxury interior.',
    video: '',
    poster: '',
    scene: 'hotel',
    size: 'std',
    demo: true,
  },
  {
    id: 'demo-kinetic',
    title: 'Kinetic Systems',
    category: 'motion',
    client: '',
    year: '',
    summary: 'Concept demo — abstract 3D motion explainer loop.',
    video: '',
    poster: '',
    scene: 'rings',
    size: 'tall',
    demo: true,
  },
  {
    id: 'demo-scale',
    title: 'Built to Scale',
    category: 'corporate',
    client: '',
    year: '',
    summary: 'Concept demo — data-driven corporate capability film.',
    video: '',
    poster: '',
    scene: 'grid',
    size: 'std',
    demo: true,
  },
  {
    id: 'demo-unbox',
    title: 'The Unboxing',
    category: 'products',
    client: '',
    year: '',
    summary: 'Concept demo — vertical social cut-down for product launch.',
    video: '',
    poster: '',
    scene: 'vertical',
    size: 'std',
    demo: true,
  },
  {
    id: 'demo-pitch',
    title: 'Pitch Day',
    category: 'startups',
    client: '',
    year: '',
    summary: 'Concept demo — investor story film with motion data overlays.',
    video: '',
    poster: '',
    scene: 'chart',
    size: 'wide',
    demo: true,
  },
];
