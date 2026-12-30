/**
 * Project tech chips (task 17): `builtWith` label → simple-icons slug + Tokyonight tone.
 * Labels without a simple-icons logo (e.g. FeathersJS) are absent and render as text-only chips.
 */
import type { SimpleIconSlug } from '~/lib/simple-icons';

/** Literal tone classes so Tailwind generates them. */
export type ChipTone =
  | 'text-blue'
  | 'text-blue1'
  | 'text-cyan'
  | 'text-fg'
  | 'text-green'
  | 'text-orange'
  | 'text-purple'
  | 'text-red'
  | 'text-teal'
  | 'text-yellow';

const TECH: Record<string, { slug: SimpleIconSlug; tone: ChipTone }> = {
  react: { slug: 'react', tone: 'text-cyan' },
  bootstrap: { slug: 'bootstrap', tone: 'text-purple' },
  mysql: { slug: 'mysql', tone: 'text-blue1' },
  rabbitmq: { slug: 'rabbitmq', tone: 'text-orange' },
  nestjs: { slug: 'nestjs', tone: 'text-red' },
  postgresql: { slug: 'postgresql', tone: 'text-blue1' },
  jwt: { slug: 'jsonwebtokens', tone: 'text-purple' },
  vuejs: { slug: 'vuedotjs', tone: 'text-green' },
  tailwind: { slug: 'tailwindcss', tone: 'text-cyan' },
  astro: { slug: 'astro', tone: 'text-orange' },
  bun: { slug: 'bun', tone: 'text-yellow' },
  drizzle: { slug: 'drizzle', tone: 'text-green' },
  typescript: { slug: 'typescript', tone: 'text-blue' },
  umami: { slug: 'umami', tone: 'text-fg' },
  php: { slug: 'php', tone: 'text-purple' },
  laravel: { slug: 'laravel', tone: 'text-red' },
  javascript: { slug: 'javascript', tone: 'text-yellow' },
  jquery: { slug: 'jquery', tone: 'text-blue' },
  threejs: { slug: 'threedotjs', tone: 'text-fg' },
  go: { slug: 'go', tone: 'text-cyan' },
  scala: { slug: 'scala', tone: 'text-red' },
  apachespark: { slug: 'apachespark', tone: 'text-orange' },
  airflow: { slug: 'apacheairflow', tone: 'text-teal' },
  kubernetes: { slug: 'kubernetes', tone: 'text-blue' },
  trpc: { slug: 'trpc', tone: 'text-blue' },
  prisma: { slug: 'prisma', tone: 'text-fg' },
  turborepo: { slug: 'turborepo', tone: 'text-red' },
  kotlin: { slug: 'kotlin', tone: 'text-purple' },
  springboot: { slug: 'springboot', tone: 'text-green' },
  nextjs: { slug: 'nextdotjs', tone: 'text-fg' },
  mongodb: { slug: 'mongodb', tone: 'text-green' },
  livekit: { slug: 'livekit', tone: 'text-fg' },
  solr: { slug: 'apachesolr', tone: 'text-red' },
  java: { slug: 'openjdk', tone: 'text-yellow' },
  bigquery: { slug: 'googlebigquery', tone: 'text-blue' },
  appsscript: { slug: 'googleappsscript', tone: 'text-yellow' },
  vercel: { slug: 'vercel', tone: 'text-fg' },
  mcp: { slug: 'modelcontextprotocol', tone: 'text-fg' },
  nodejs: { slug: 'nodedotjs', tone: 'text-green' },
  chromemv3: { slug: 'googlechrome', tone: 'text-blue' },
  nginx: { slug: 'nginx', tone: 'text-green' },
  cloudflare: { slug: 'cloudflare', tone: 'text-orange' },
};

export function techIcon(label: string): { slug: SimpleIconSlug; tone: ChipTone } | undefined {
  return TECH[label.toLowerCase().replace(/[^a-z0-9]/g, '')];
}
