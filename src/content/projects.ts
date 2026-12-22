export type ProjectId =
  | 'cicalino' | 'kumo' | 'getko' | 'mlops' | 'modernize' | 'vmshift'
  | 'pickly' | 'littleOwl' | 'iseo' | 'bellolandia' | 'meme';

export type Project = {
  id: ProjectId;
  name: string;
  stack: string[];
} & (
  | { kind: 'web'; url: string; image: string }
  | { kind: 'video'; youtubeId: string; startSeconds: number }
);

/** El orden es el que se ve en el selector: primero lo más representativo. */
export const projects: Project[] = [
  { id: 'iseo', kind: 'web', name: 'ISEO RH', stack: ['Next.js', 'React', 'TypeScript'], url: 'https://www.iseo-rh.com/', image: '/projects/iseo.webp' },
  { id: 'bellolandia', kind: 'web', name: 'Bellolandia', stack: ['Webflow'], url: 'https://bellolandia.com/', image: '/projects/bellolandia.webp' },
  { id: 'mlops', kind: 'video', name: 'MLOps Platform', stack: ['React', 'TypeScript', 'Next.js'], youtubeId: '35cZI82f6WA', startSeconds: 0 },
  { id: 'modernize', kind: 'video', name: 'Modernize CardDemo', stack: ['Next.js', 'React', 'TypeScript'], youtubeId: 'Y9_RQciGVn4', startSeconds: 240 },
  { id: 'vmshift', kind: 'video', name: 'VMShift', stack: ['Next.js', 'React', 'TypeScript'], youtubeId: 'vOvt-jMorQw', startSeconds: 200 },
  { id: 'getko', kind: 'web', name: 'Getko', stack: ['Next.js', 'Expo', 'TypeScript', 'Supabase'], url: 'https://www.wegetko.com/', image: '/projects/getko.webp' },
  { id: 'cicalino', kind: 'web', name: 'Cicalino', stack: ['Next.js', 'React', 'TypeScript'], url: 'https://www.cicalino.net/', image: '/projects/cicalino.webp' },
  { id: 'kumo', kind: 'web', name: 'Kumo', stack: ['Next.js', 'TypeScript', 'Supabase'], url: 'https://www.kumo-app.com/demo', image: '/projects/kumo.webp' },
  { id: 'pickly', kind: 'web', name: 'Pickly', stack: ['Next.js', 'React', 'TypeScript', 'PWA'], url: 'https://www.letspickly.com/', image: '/projects/pickly.webp' },
  { id: 'littleOwl', kind: 'web', name: 'Little Owl Code', stack: ['TypeScript', 'Node.js', 'CLI'], url: 'https://littleowlcode.com/', image: '/projects/little-owl.webp' },
  { id: 'meme', kind: 'web', name: 'Meme Maker', stack: ['React', 'Next.js', 'TypeScript'], url: 'https://meme-maker-mg.vercel.app/', image: '/projects/meme.webp' },
];
