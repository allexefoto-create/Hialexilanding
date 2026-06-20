export type WorkItem = {
  title: string;
  subtitle: string;
  mark: string;
};

export type ProjectItem = {
  name: string;
  category: string;
  meta: string;
  image: string;
};

export type SnapshotItem = {
  name: string;
  duration: string;
  image: string;
};

export const navItems = ['ABOUT', 'PROJECTS', 'CONTACT'];

export const selectedWorks: WorkItem[] = [
  { title: 'AFTER EFFECTS', subtitle: 'Motion Design', mark: 'Ae' },
  { title: 'PREMIERE PRO', subtitle: 'Editing', mark: 'Pr' },
  { title: 'ADOBE PHOTOSHOP', subtitle: 'Image Work', mark: 'Ps' },
  { title: 'BLENDER', subtitle: '3D Pipeline', mark: 'Bl' },
  { title: 'UNREAL ENGINE', subtitle: 'Realtime', mark: 'UE' },
  { title: 'CAPCUT', subtitle: 'Short Form', mark: 'Cc' },
];

export const services = [
  {
    id: '01',
    title: 'AD CREATIVE DESIGN',
    description: 'Performance-focused creatives engineered for mobile marketing.',
  },
  {
    id: '02',
    title: 'CINEMATIC EDITING',
    description: 'Precision editing, rhythm, and motion built for attention retention.',
  },
  {
    id: '03',
    title: 'AI VISUAL PRODUCTION',
    description: 'Next-generation content creation powered by generative AI tools.',
  },
];

export const featuredProjects: ProjectItem[] = [
  {
    name: 'LUMEN',
    category: 'Brand Film',
    meta: 'Identity, 3D, Motion',
    image: '/assets/project-lumen.png',
  },
  {
    name: 'AEGIS',
    category: 'Product Launch',
    meta: '3D, Motion, VFX',
    image: '/assets/project-aegis.png',
  },
  {
    name: 'NEXORA',
    category: 'Brand Identity',
    meta: 'Motion System, Graphic',
    image: '/assets/project-nexora.png',
  },
];

export const snapshots: SnapshotItem[] = [
  { name: 'LUMEN', duration: '0:15', image: '/assets/snap-lumen.png' },
  { name: 'AEGIS', duration: '0:15', image: '/assets/snap-aegis.png' },
  { name: 'NEXORA', duration: '0:15', image: '/assets/snap-nexora.png' },
  { name: 'VERTEX', duration: '0:15', image: '/assets/snap-vertex.png' },
  { name: 'PULSE', duration: '0:15', image: '/assets/snap-pulse.png' },
  { name: 'ORBITAL', duration: '0:15', image: '/assets/snap-orbital.png' },
];
