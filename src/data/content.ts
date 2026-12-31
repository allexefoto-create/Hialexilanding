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
  title: string;
  detail: string;
  duration: string;
  poster: string;
  video: string;
};

export const navItems = ['PROJECTS', 'SERVICES', 'ABOUT', 'CONTACT'];

export const selectedWorks: WorkItem[] = [
  { title: 'AFTER EFFECTS', subtitle: 'Motion Design', mark: 'Ae' },
  { title: 'PREMIERE PRO', subtitle: 'Editing', mark: 'Pr' },
  { title: 'ADOBE PHOTOSHOP', subtitle: 'Image Work', mark: 'Ps' },
  { title: 'BLENDER', subtitle: '3D Pipeline', mark: 'Bl' },
];

export const services = [
  {
    id: '01',
    title: 'PERFORMANCE AD CREATIVES',
    description: 'I turn app features into short ads with a clear opening and a reason to install.',
  },
  {
    id: '02',
    title: 'CREATIVE CONCEPT DEVELOPMENT',
    description: 'I develop ad concepts, write scripts and guide each project from storyboard to final cut.',
  },
  {
    id: '03',
    title: 'AI-POWERED PRODUCTION',
    description: 'I combine AI-generated scenes with animation and compositing.',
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
  {
    name: 'OE 1823',
    title: 'Closer look',
    detail: 'A phone screen frames the eye in a live-action portrait.',
    duration: '0:15',
    poster: '/assets/video_poster/OE_1823_9x16_av.jpg',
    video: '/assets/video_asset/OE_1823_9x16_av.mp4',
  },
  {
    name: 'OE 2456',
    title: 'Face scan',
    detail: 'A face-scanning graphic overlays a close-up shot.',
    duration: '0:15',
    poster: '/assets/video_poster/OE_2456_9x16_av.jpg',
    video: '/assets/video_asset/OE_2456_9x16_av.mp4',
  },
  {
    name: 'CMSA 204',
    title: 'Race day',
    detail: 'I stacked three racing shots to fit the action into a vertical frame.',
    duration: '0:15',
    poster: '/assets/video_poster/CMSA_204_9x16_av.jpg',
    video: '/assets/video_asset/CMSA_204_9x16_av.mp4',
  },
  {
    name: 'CMSA 79',
    title: 'Five minutes',
    detail: 'A handwritten question opens a short whiteboard ad.',
    duration: '0:15',
    poster: '/assets/video_poster/CMSA_79_9x16_03_av.jpg',
    video: '/assets/video_asset/CMSA_79_9x16_03_av.mp4',
  },
  {
    name: 'FTA 565',
    title: 'Profile views',
    detail: 'I animated chat bubbles to tell a story without cutting away from the couple.',
    duration: '0:11',
    poster: '/assets/video_poster/ftacut.jpg',
    video: '/assets/video_asset/ftacut.mp4',
  },
  {
    name: 'OE 2597',
    title: 'Growing together',
    detail: 'A split-screen comic pairs two expressions across the years.',
    duration: '0:23',
    poster: '/assets/video_poster/OE_2597_9x16_av.jpg',
    video: '/assets/video_asset/OE_2597_9x16_av.mp4',
  },
];
