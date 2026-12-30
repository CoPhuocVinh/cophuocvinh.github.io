/**
 * `/api/github/activity.json`: the bento GitHub card's data, prerendered at build time (static
 * hosting). The daily scheduled deploy keeps it fresh. No token or upstream failure → `{ message }`,
 * and the card shows its empty state.
 */
import type { APIRoute } from 'astro';
import { fetchGithubActivity } from '~/lib/services/github';

export const GET: APIRoute = async () => {
  const activity = await fetchGithubActivity();
  return Response.json(activity ?? { message: 'GitHub activity unavailable' });
};
