import type { ImageMetadata } from 'astro';
import cloudHarness from '~/assets/projects/cloud-harness-mcp.jpg';
import ecomHeat from '~/assets/projects/ecom-heat.png';
import efl from '~/assets/projects/efl.png';
import markdownViewer from '~/assets/projects/markdown-viewer.jpg';
import sidanman from '~/assets/projects/sidanman.png';
import socialheat from '~/assets/projects/socialheat.png';
import wedding from '~/assets/projects/wedding.png';

type Fact = { value: string; label: string };

export type Project = {
  type: 'work' | 'self';
  title: string;
  description?: string;
  builtWith: string[];
  image: ImageMetadata;
  imageAlt: string;
  /** Host label in the browser-frame bar, e.g. 'youneteci.com/eci-ecomheat'. */
  frameLabel: string;
  url?: string;
  /** GitHub repo as 'owner/name' (live repo data arrives in task 20). */
  repo?: string;
  org?: string;
  tagline?: string;
  featured?: boolean;
  /** Shown in the homepage "Selected projects" block (task 15), in this list's order; the first one is the wide card. */
  selected?: boolean;
  facts?: [Fact, Fact, Fact];
};

export const PROJECTS: Project[] = [
  {
    type: 'work',
    title: 'EFL',
    description:
      'English-learning platform built from scratch to production: student app, LMS with LiveKit live classes, CRM, HRM and payroll, omni-channel support inbox and AI speaking practice.',
    image: efl,
    imageAlt: 'EFL sign-in page with the orange fox mascot',
    frameLabel: 'efl.vn',
    url: 'https://efl.vn',
    org: 'Freelance',
    featured: true,
    selected: true,
    facts: [
      { value: '160+', label: 'data models' },
      { value: '270+', label: 'API routes' },
      { value: '~6,900', label: 'automated tests' },
    ],
    builtWith: ['Next.js', 'TypeScript', 'MongoDB', 'BullMQ', 'LiveKit'],
  },
  {
    type: 'work',
    title: 'SocialHeat',
    description:
      'Social listening platform. Real-time replication pipeline on RabbitMQ, a Java/Lucene search service for 6 SEA markets and automated Solr resharding for a 10K+ collection cluster.',
    image: socialheat,
    imageAlt: 'YouNet Media home page showing the SocialTrend dashboard',
    frameLabel: 'socialheat.vn',
    url: 'https://socialheat.vn',
    org: 'YouNet Group',
    featured: true,
    selected: true,
    facts: [
      { value: 'Millions', label: 'messages per day' },
      { value: '10K+', label: 'Solr collections' },
      { value: '-50%', label: 'search latency' },
    ],
    builtWith: ['NestJS', 'RabbitMQ', 'Solr', 'Java', 'BigQuery'],
  },
  {
    type: 'work',
    title: 'EcomHeat',
    description:
      'E-commerce data intelligence. Built BigQuery-backed brand monitoring for Shopee, Lazada, TikTok Shop and Tiki, and rebuilt statistics processing to run 80% faster.',
    image: ecomHeat,
    imageAlt: 'EcomHeat market overview dashboard: sold items, GMV and market share by brand',
    frameLabel: 'youneteci.com/eci-ecomheat',
    url: 'https://youneteci.com/en/eci-ecomheat/',
    org: 'YouNet Group',
    selected: true,
    builtWith: ['BigQuery', 'NestJS', 'React', 'MySQL'],
  },
  {
    type: 'work',
    title: 'Wedding invitation',
    description:
      'Online wedding invitation for a client, with RSVP and guest management in a Google Sheet through Apps Script, and an admin page.',
    image: wedding,
    imageAlt: 'Wedding invitation home page for Cong Minh and Huong Linh',
    frameLabel: 'congminh-huonglinh.vercel.app',
    url: 'https://congminh-huonglinh.vercel.app',
    repo: 'CoPhuocVinh/wedding-of-a-minh',
    org: 'Freelance',
    builtWith: ['Next.js', 'Apps Script', 'Vercel'],
  },
  {
    type: 'self',
    title: 'cloud-harness-mcp',
    description: 'A remote coding harness exposed as a secure Streamable HTTP MCP server.',
    image: cloudHarness,
    imageAlt: 'A terminal connected through a lock shield to a cloud server, labelled MCP and Streamable HTTP',
    frameLabel: 'github.com/CoPhuocVinh/cloud-harness-mcp',
    repo: 'CoPhuocVinh/cloud-harness-mcp',
    tagline: 'Open source',
    selected: true,
    builtWith: ['TypeScript', 'MCP', 'Node.js'],
  },
  {
    type: 'self',
    title: 'Markdown Viewer',
    description:
      'Chrome extension (MV3) that turns local Markdown files into a clean reader: React viewer shell, sidebar, TOC, file explorer, themes and plugins.',
    image: markdownViewer,
    imageAlt: 'Markdown Viewer rendering a README with a file tree and table of contents',
    frameLabel: 'github.com/CoPhuocVinh/markdown-viewer-chrome-extension',
    repo: 'CoPhuocVinh/markdown-viewer-chrome-extension',
    tagline: 'Chrome MV3',
    selected: true,
    builtWith: ['JavaScript', 'React', 'Chrome MV3'],
  },
  {
    type: 'self',
    title: 'Sidanman',
    description:
      'Coupon and deals site with a cozy retro pixel design. Self-hosted on a VPS with nginx, PM2 and MySQL behind Cloudflare.',
    image: sidanman,
    imageAlt: 'Sidanman home page with pixel-art store cards',
    frameLabel: 'sidanman.com',
    url: 'https://sidanman.com',
    builtWith: ['Node.js', 'MySQL', 'nginx', 'Cloudflare'],
  },
];
