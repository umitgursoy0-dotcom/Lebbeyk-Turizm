/**
 * Lebbeyk Turizm public social links.
 * Source: the existing website header at lebbeykturizm.com/rehberim/
 * inspected 2026-11-25. Link trackers were omitted from Instagram/YouTube.
 *
 * Facebook currently provides a share URL, not a canonical page handle.
 * Do not fabricate TikTok, LinkedIn, X or other accounts.
 */
export type LebbeykSocialPlatform = 'instagram' | 'youtube' | 'facebook';

export interface LebbeykSocialLink {
  id: LebbeykSocialPlatform;
  label: string;
  handle: string;
  href: string;
}

export const LEBBEYK_SOCIAL_LINKS: readonly LebbeykSocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@lebbeykturizm',
    href: 'https://www.instagram.com/lebbeykturizm/',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@lebbeykturizm',
    href: 'https://www.youtube.com/@lebbeykturizm',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'Lebbeyk Turizm',
    href: 'https://www.facebook.com/share/1CYGbHNxhX/',
  },
] as const;
