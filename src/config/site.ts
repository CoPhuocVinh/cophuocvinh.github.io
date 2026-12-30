import type { SimpleIconSlug } from '~/lib/simple-icons';

/**
 * Site-wide configuration, ported from v1 `data/siteMetadata.js`.
 *
 * Environment-dependent values (Umami website id, Giscus ids, …) are NOT here:
 * they are declared in the `astro:env` schema in `astro.config.mjs` and read
 * from `astro:env/server` where they are needed.
 */
/** `'december'` shows snow only in December (visitor's local month). Filled by task 29. */
export type SnowfallMode = boolean | 'december';

/** An entry of the footer version switcher. Filled by task 09. */
export type SiteVersion = { branch: string; stack: string; url: string; current?: boolean };

/** A Tokyonight colour token usable as `var(--{tone})` (see `src/styles/theme.css`). */
export type PaletteToken = 'fg' | 'blue' | 'blue1' | 'cyan' | 'teal' | 'green' | 'yellow' | 'orange' | 'red' | 'purple';

/** A "Daily stack" badge: the exact simple-icons logo, tinted with a Tokyonight token (never a brand hex). */
export type StackItem = { name: string; icon: SimpleIconSlug; tone: PaletteToken };

export type SiteConfig = {
  title: string;
  author: string;
  fullName: string;
  headerTitle: string;
  description: string;
  language: string;
  locale: string;
  siteUrl: string;
  siteRepo: string;
  analyticsURL: string;
  siteLogo: string;
  image: string;
  email: string;
  github: string;
  facebook: string;
  linkedin: string;
  twitter: string;
  socialAccounts: { github: string; linkedin: string; facebook: string };
  /** IANA time zone. */
  timezone: string;
  location: string;
  postsPerPage: number;
  // Added by later tasks: snowfall (29), versions (09), stack and nowLearning (15).
  snowfall?: SnowfallMode;
  versions?: readonly SiteVersion[];
  stack?: readonly StackItem[];
  nowLearning?: { readonly items: readonly string[]; readonly text: string };
};

export const SITE = {
  title: 'Vinh Co - Software Engineer',
  author: 'Vinh Co',
  fullName: 'Co Phuoc Vinh',
  headerTitle: 'vinhcp.dev',
  description:
    'Software Engineer at OCB in Ho Chi Minh City. I design and build backend systems end to end: banking services, event-driven data platforms and search.',
  language: 'en-us',
  locale: 'en-US',
  siteUrl: 'https://cophuocvinh.github.io',
  siteRepo: 'https://github.com/CoPhuocVinh/cophuocvinh.github.io',
  analyticsURL: '',
  siteLogo: '/static/images/avatar.jpg',
  image: '/static/images/avatar.jpg',
  email: 'cophuocvinh@gmail.com',
  github: 'https://github.com/CoPhuocVinh',
  facebook: '',
  linkedin: 'https://www.linkedin.com/in/vinh-cophuoc',
  twitter: '',
  socialAccounts: {
    github: 'CoPhuocVinh',
    linkedin: 'vinh-cophuoc',
    facebook: '',
  },
  timezone: 'Asia/Ho_Chi_Minh',
  location: 'Ho Chi Minh City, Viet Nam',
  postsPerPage: 5,
  /** Homepage snowfall: `true` always, `false` never, `'december'` in December only. */
  snowfall: 'december' as SnowfallMode,
  /** Footer version switcher (task 09). `v1.karhdo.dev` goes live after v2 ships (task 28). */
  versions: [
    { branch: 'main', stack: 'Astro × Bun', url: 'https://cophuocvinh.github.io', current: true },
  ] satisfies SiteVersion[],
  /** Homepage "Daily stack" marquee (task 15): first 7 on the top row, the rest on the reversed row. */
  stack: [
    { name: 'Java', icon: 'openjdk', tone: 'yellow' },
    { name: 'Spring Boot', icon: 'springboot', tone: 'green' },
    { name: 'TypeScript', icon: 'typescript', tone: 'blue' },
    { name: 'Python', icon: 'python', tone: 'yellow' },
    { name: 'Go', icon: 'go', tone: 'cyan' },
    { name: 'NestJS', icon: 'nestjs', tone: 'red' },
    { name: 'Node.js', icon: 'nodedotjs', tone: 'green' },
    { name: 'Next.js', icon: 'nextdotjs', tone: 'fg' },
    { name: 'RabbitMQ', icon: 'rabbitmq', tone: 'orange' },
    { name: 'Apache Solr', icon: 'apachesolr', tone: 'red' },
    { name: 'React', icon: 'react', tone: 'cyan' },
    { name: 'MongoDB', icon: 'mongodb', tone: 'green' },
    { name: 'Redis', icon: 'redis', tone: 'red' },
    { name: 'BigQuery', icon: 'googlebigquery', tone: 'blue' },
    { name: 'Docker', icon: 'docker', tone: 'blue1' },
    { name: 'Kubernetes', icon: 'kubernetes', tone: 'blue' },
    { name: 'Claude', icon: 'claude', tone: 'orange' },
  ] satisfies StackItem[],
  /** Daily stack footer: "Now learning **Astro** & **Bun** by rebuilding this site". */
  nowLearning: { items: ['MCP', 'AI agents'], text: 'by building tools for my own team' },
} as const satisfies SiteConfig;

/**
 * Giscus defaults (v1 `siteMetadata.comments.giscusConfig`). The repo/category
 * ids come from the `NEXT_PUBLIC_GISCUS_*` env vars via `astro:env/server`.
 */
export const GISCUS = {
  mapping: 'title',
  reactions: '1',
  metadata: '0',
  theme: 'light',
  darkTheme: 'transparent_dark',
  lang: 'en',
  inputPosition: 'bottom',
} as const;
