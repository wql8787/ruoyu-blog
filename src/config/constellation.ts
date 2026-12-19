export const CONSTELLATION = {
  portal: 'https://doki.top',
  blog: 'https://blog.doki.top',
  lab: 'https://doki.top/#/lab',
  gallery: 'https://doki.top/#/gallery',
  github: 'https://github.com/wql8787',
} as const;

export type PortalTarget =
  | 'lab-decider'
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
  'lab-decider': {
    href: `${CONSTELLATION.lab}?tab=decider`,
    eyebrow: 'DOKI · TOYS / DECIDER',
    defaultLabel: '去小玩具玩「今日瞎抽机」',
    defaultDescription: '摸鱼、晚饭、救命或乱来挑战，还能往里塞你自己的选项',
    accent: 'sakura',
    icon: 'compass',
  },
  'lab-ecg': {
    href: `${CONSTELLATION.lab}?tab=ecg`,
    eyebrow: 'DOKI · TOYS / ECG',
    defaultLabel: '去小玩具看「心电玩具箱」',
    defaultDescription: '切窦性、过速、房颤、室早四种波形，也能开滴答声听听',
    accent: 'medical',
    icon: 'activity',
  },
  'lab-tools': {
    href: `${CONSTELLATION.lab}?tab=study`,
    eyebrow: 'DOKI · TOYS / STUDY',
    defaultLabel: '去小玩具翻「备考小抄（正经用）」',
    defaultDescription: '输液滴速、BMI/血糖换算，外加 3D 护考翻卡',
    accent: 'medical',
    icon: 'flask',
  },
  'gallery-acg': {
    href: `${CONSTELLATION.gallery}?tab=acg`,
    eyebrow: 'DOKI · COLLECTIONS / ACG',
    defaultLabel: '去藏品架翻 Yuri · ACG 海报墙',
    defaultDescription: '10 张本地海报，诚实区分已看完和待刷/在看，底下还有杂食角落',
    accent: 'sakura',
    icon: 'film',
  },
  'gallery-footprints': {
    href: `${CONSTELLATION.gallery}?tab=footprints`,
    eyebrow: 'DOKI · COLLECTIONS / TRIPS',
    defaultLabel: '去藏品架看「走过的地方」',
    defaultDescription: '重庆、上海、运城、大同/五台山，还有两个待补图的坑',
    accent: 'sakura',
    icon: 'map-pin',
  },
  portal: {
    href: CONSTELLATION.portal,
    eyebrow: 'DOKI · HOME',
    defaultLabel: '回赛博杂货铺首页 · doki.top',
    defaultDescription: '回去戳宠物、听歌、翻碎碎念，或者在 ⌘K 里乱输暗号',
    accent: 'sakura',
    icon: 'compass',
  },
};

export type BlogCategory = 'tinkering' | 'watching' | 'trips' | 'notes';

export const CATEGORIES: {
  id: BlogCategory;
  label: string;
  en: string;
  accentColor: string;
}[] = [
  { id: 'tinkering', label: '折腾与翻车', en: 'Tinkering', accentColor: '#ff4d79' },
  { id: 'watching', label: '碎念与安利', en: 'Watching', accentColor: '#ec4899' },
  { id: 'trips', label: '走过的地方', en: 'Trips', accentColor: '#0ea5e9' },
  { id: 'notes', label: '备考小抄', en: 'Notes', accentColor: '#3b82f6' },
];

export function getCategoryMeta(id: BlogCategory) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}
