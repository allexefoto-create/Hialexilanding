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
  poster: string;
  video: string;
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
  {
    name: 'CMSA 204',
    duration: '0:15',
    poster: '/assets/video_poster/CMSA_204_9x16_av.jpg',
    video: '/assets/video_asset/CMSA_204_9x16_av.mp4',
  },
  {
    name: 'CMSA 79',
    duration: '0:15',
    poster: '/assets/video_poster/CMSA_79_9x16_03_av.jpg',
    video: '/assets/video_asset/CMSA_79_9x16_03_av.mp4',
  },
  {
    name: 'FTA 565',
    duration: '0:11',
    poster: '/assets/video_poster/Fta_565_Comics_Ai_New_1_9X16_02_av.jpg',
    video: '/assets/video_asset/Fta_565_Comics_Ai_New_1_9X16_02_av.mp4',
  },
  {
    name: 'OE 1823',
    duration: '0:15',
    poster: '/assets/video_poster/OE_1823_9x16_av.jpg',
    video: '/assets/video_asset/OE_1823_9x16_av.mp4',
  },
  {
    name: 'OE 2456',
    duration: '0:15',
    poster: '/assets/video_poster/OE_2456_9x16_av.jpg',
    video: '/assets/video_asset/OE_2456_9x16_av.mp4',
  },
  {
    name: 'OE 2597',
    duration: '0:23',
    poster: '/assets/video_poster/OE_2597_9x16_av.jpg',
    video: '/assets/video_asset/OE_2597_9x16_av.mp4',
  },
];
