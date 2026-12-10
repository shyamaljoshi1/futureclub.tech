/**
 * Shared design tokens and deterministic visual helpers aligned with the FutureClub.tech brand system.
 */

export interface SwatchPair {
  bgClass: string;
  fgClass: string;
}

export const TILE_SWATCHES: SwatchPair[] = [
  { bgClass: 'bg-[#111318] dark:bg-[#1E222E]', fgClass: 'text-[#FFFFFF]' },
  { bgClass: 'bg-[#F4F5F8] dark:bg-[#181B22]', fgClass: 'text-[#111318] dark:text-[#F4F5F8]' },
  { bgClass: 'bg-[#2B59FF]', fgClass: 'text-[#FFFFFF]' },
  { bgClass: 'bg-[#E6ECFF] dark:bg-[#182348]', fgClass: 'text-[#2B59FF] dark:text-[#9DB7FF]' },
];

export function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function getSwatchForKey(key: string, offset = 0): SwatchPair {
  const idx = (hashString(key || 'fc') + offset) % TILE_SWATCHES.length;
  return TILE_SWATCHES[idx];
}

export function getInitials(name: string): string {
  if (!name) return 'AI';
  const upper = name.toLowerCase();
  if (upper.includes('ascii')) return '#@';
  if (upper.includes('github')) return 'GH';
  if (upper.includes('higgsfield')) return 'Hf';
  if (upper.includes('hf viewer') || upper.includes('huggingface')) return 'HV';
  if (upper.includes('turnitout')) return 'Tu';
  if (upper.includes('archify')) return 'Ar';

  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return 'AI';
  if (words.length === 1) return words[0].slice(0, 2);
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function getCategoryMonogram(slug: string): string {
  switch (slug) {
    case 'ai-writing':
      return 'Aa';
    case 'coding':
      return '</>';
    case 'image-generation':
      return 'Im';
    case 'video-generation':
      return 'Vd';
    case 'productivity':
      return 'Pr';
    case 'research':
      return 'Rs';
    case 'automation':
      return 'Au';
    case 'design':
      return 'Ui';
    case 'audio-voice':
      return 'Vo';
    default:
      return 'AI';
  }
}

export function getPricingPillClasses(pricing: string): string {
  switch (pricing) {
    case 'free':
      return 'bg-[#DCFCE7] text-[#166534] dark:bg-emerald-950/70 dark:text-emerald-300';
    case 'freemium':
      return 'bg-[#E6ECFF] text-[#1F3FC2] dark:bg-[#182348] dark:text-[#9DB7FF]';
    case 'paid':
      return 'bg-[#FEF3C7] text-[#92400E] dark:bg-amber-950/70 dark:text-amber-300';
    default:
      return 'bg-[#F4F5F8] text-[#3A3D46] dark:bg-[#181B22] dark:text-[#D4D6DC]';
  }
}

export function formatReadableDate(dateString: string): string {
  try {
    const d = new Date(dateString);
    if (Number.isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateString;
  }
}

export function formatCategoryLabel(slug: string): string {
  if (!slug) return '';
  return slug.replace(/-/g, ' ');
}
