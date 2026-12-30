/**
 * Career timeline entries, ported verbatim from v1 `components/about/CareerTimeline.tsx`.
 * The rich `details` bodies live in `src/components/career/experiences/*.astro`, keyed by `event`.
 * `kind`, `tone`, `projects` and `stack` feed /career.
 */
import type { PaletteToken } from '~/config/site';
import type { EmojiName } from '~/lib/emoji';
import type { SimpleIconSlug } from '~/lib/simple-icons';

/** A tool used in a role; `icon` only when simple-icons has the exact logo. */
export type StackTool = { name: string; icon?: SimpleIconSlug };

export interface Experience {
  org: string;
  url: string;
  /** `public/static/images/experiences/` path (v1 URL); rendered from its `src/assets/experiences/` twin. */
  logo: string;
  start: string;
  end: string;
  title: string;
  icon: EmojiName;
  /** Umami event prefix (`${event} expand` / `${event} collapse`); also the details partial key. */
  event: ExperienceEvent;
  /** `work` sits on the git graph's main lane; `education` on its own branch that merges back. */
  kind: 'work' | 'education';
  /** Git-graph branch name for education entries (e.g. `education/uit`). */
  branch?: string;
  /** Git-graph commit message override. */
  message?: string;
  /** Tokyonight tone for the dot, ruler bar and accents. */
  tone: PaletteToken;
  /** Named products from the details text. */
  projects?: { name: string; url?: string }[];
  stack: StackTool[];
}

export type ExperienceEvent =
  'career-ocb' | 'career-efl' | 'career-younet' | 'career-fpt' | 'career-mwg' | 'career-fptu';

export const EXPERIENCES: Experience[] = [
  {
    org: 'OCB',
    url: 'https://www.ocb.com.vn',
    logo: '/static/images/experiences/ocb-logo.png',
    start: 'Nov 2026',
    end: 'Present',
    title: 'Senior Backend Developer (Java)',
    icon: 'man-technologist',
    event: 'career-ocb',
    kind: 'work',
    tone: 'green',
    stack: [{ name: 'Java', icon: 'openjdk' }, { name: 'Spring Boot', icon: 'springboot' }, { name: 'Backbase' }],
  },
  {
    org: 'EFL',
    url: 'https://efl.vn',
    logo: '/static/images/experiences/efl-logo.png',
    start: 'Oct 2025',
    end: 'Present',
    title: 'Freelance Full-stack Engineer (part-time)',
    icon: 'man-technologist',
    event: 'career-efl',
    kind: 'work',
    message: 'feat: build the EFL learning platform from scratch',
    tone: 'orange',
    projects: [
      { name: 'EFL platform', url: 'https://efl.vn' },
      { name: 'efl-mcp', url: 'https://mcp.efl.vn' },
    ],
    stack: [
      { name: 'Next.js', icon: 'nextdotjs' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Redis', icon: 'redis' },
      { name: 'BullMQ' },
      { name: 'LiveKit', icon: 'livekit' },
      { name: 'Gemini', icon: 'googlegemini' },
      { name: 'Claude', icon: 'claude' },
      { name: 'MCP', icon: 'modelcontextprotocol' },
      { name: 'Cloudflare R2', icon: 'cloudflare' },
      { name: 'Docker', icon: 'docker' },
      { name: 'GitHub Actions', icon: 'githubactions' },
    ],
  },
  {
    org: 'YouNet Group',
    url: 'https://younetmedia.com',
    logo: '/static/images/experiences/younetmedia-logo.png',
    start: 'May 2024',
    end: 'Oct 2026',
    title: 'Software Engineer',
    icon: 'man-technologist',
    event: 'career-younet',
    kind: 'work',
    tone: 'blue',
    projects: [
      { name: 'SocialHeat', url: 'https://socialheat.vn' },
      { name: 'EcomHeat', url: 'https://youneteci.com/en/eci-ecomheat/' },
    ],
    stack: [
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'RabbitMQ', icon: 'rabbitmq' },
      { name: 'Apache Solr', icon: 'apachesolr' },
      { name: 'Lucene', icon: 'apachelucene' },
      { name: 'Java', icon: 'openjdk' },
      { name: 'BigQuery', icon: 'googlebigquery' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'Redis', icon: 'redis' },
      { name: 'React', icon: 'react' },
      { name: 'Kubernetes', icon: 'kubernetes' },
      { name: 'Helm', icon: 'helm' },
      { name: 'Jenkins', icon: 'jenkins' },
      { name: 'Chrome MV3', icon: 'googlechrome' },
    ],
  },
  {
    org: 'FPT Software',
    url: 'https://fptsoftware.com',
    logo: '/static/images/experiences/fpt-software-logo.png',
    start: 'May 2023',
    end: 'Feb 2024',
    title: 'Backend Engineer',
    icon: 'man-technologist',
    event: 'career-fpt',
    kind: 'work',
    tone: 'green',
    stack: [
      { name: 'Java', icon: 'openjdk' },
      { name: 'Spring Boot', icon: 'springboot' },
      { name: 'C#', icon: 'dotnet' },
      { name: 'C', icon: 'c' },
    ],
  },
  {
    org: 'MWG',
    url: 'https://www.thegioididong.com',
    logo: '/static/images/experiences/mwg-logo.png',
    start: 'May 2022',
    end: 'Jan 2023',
    title: 'Backend Developer Intern',
    icon: 'man-technologist',
    event: 'career-mwg',
    kind: 'work',
    tone: 'yellow',
    stack: [
      { name: 'ASP.NET', icon: 'dotnet' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Elasticsearch', icon: 'elasticsearch' },
    ],
  },
  {
    org: 'FPT University',
    url: 'https://fpt.edu.vn',
    logo: '/static/images/experiences/fpt-university-logo.png',
    start: 'Jan 2020',
    end: 'Dec 2024',
    title: 'B.Sc. Software Engineering (GPA 3.4/4.0)',
    icon: 'student',
    event: 'career-fptu',
    kind: 'education',
    branch: 'education/fptu',
    message: 'init: start B.Sc. in Software Engineering',
    tone: 'purple',
    stack: [
      { name: 'Java', icon: 'openjdk' },
      { name: 'C#', icon: 'dotnet' },
      { name: 'JavaScript', icon: 'javascript' },
    ],
  },
];
