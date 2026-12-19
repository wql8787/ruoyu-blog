export const CONSTELLATION = {
  portal: 'https://doki.top',
  blog: 'https://blog.doki.top',
  // Future subdomain switch: replace with 'https://lab.doki.top' and 'https://gallery.doki.top'
  lab: 'https://doki.top/#/lab',
  gallery: 'https://doki.top/#/gallery',
  github: 'https://github.com/wql8787',
} as const;

export type PortalTarget =
  | 'lab-ecg'
  | 'lab-tools'
  | 'gallery-acg'
  | 'gallery-footprints'
  | 'portal';

export const PORTAL_TARGETS: Record<
  PortalTarget,
  {
    href: string;
    eyebrow: string;
    defaultLabel: string;
    defaultDescription: string;
    accent: 'medical' | 'sakura';
    icon: 'activity' | 'flask' | 'film' | 'map-pin' | 'compass';
  }
> = {
  'lab-ecg': {
    href: `${CONSTELLATION.lab}?tab=ecg`,
    eyebrow: 'DOKI · LAB / ECG',
    defaultLabel: '前往实验舱 · ECG 监护模拟器',
    defaultDescription: '实操窦性、房颤、室早等 4 种经典心律走纸与节律提示音',
    accent: 'medical',
    icon: 'activity',
  },
  'lab-tools': {
    href: `${CONSTELLATION.lab}?tab=calc`,
    eyebrow: 'DOKI · LAB / TOOLS',
    defaultLabel: '前往实验舱 · 输液与护考工具箱',
    defaultDescription: '滴速换算、BMI/血糖速算、高频护考闪卡与番茄白噪音钟',
    accent: 'medical',
    icon: 'flask',
  },
  'gallery-acg': {
    href: `${CONSTELLATION.gallery}?tab=acg`,
    eyebrow: 'DOKI · GALLERY / SCREENING',
    defaultLabel: '前往幻想馆 · Yuri · ACG 放映室',
    defaultDescription: '浏览精选双色色板海报墙与番剧笔记索引',
    accent: 'sakura',
    icon: 'film',
  },
  'gallery-footprints': {
    href: `${CONSTELLATION.gallery}?tab=footprints`,
    eyebrow: 'DOKI · GALLERY / FOOTPRINTS',
    defaultLabel: '前往幻想馆 · 城市明信片墙',
    defaultDescription: '查看上海、重庆、大同、景德镇等城市光影足迹',
    accent: 'sakura',
    icon: 'map-pin',
  },
  portal: {
    href: CONSTELLATION.portal,
    eyebrow: 'DOKI · PORTAL',
    defaultLabel: '返回主站星门 · doki.top',
    defaultDescription: '回到樱花玻璃主控台、音乐播放器与实时心电看板',
    accent: 'sakura',
    icon: 'compass',
  },
};

export type BlogCategory = 'essays' | 'clinical' | 'screening' | 'travel';

export const CATEGORIES: {
  id: BlogCategory;
  label: string;
  en: string;
  accentColor: string;
}[] = [
  { id: 'essays', label: '随笔', en: 'Essays', accentColor: '#ff4d79' },
  { id: 'clinical', label: '护理笔记', en: 'Clinical', accentColor: '#3b82f6' },
  { id: 'screening', label: '观影与番剧', en: 'Screening', accentColor: '#ec4899' },
  { id: 'travel', label: '游记明信片', en: 'Travel', accentColor: '#0ea5e9' },
];

export function getCategoryMeta(id: BlogCategory) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}
