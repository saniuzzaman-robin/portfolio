/** Changeloom api origin for shared-story previews; override per environment with CHANGELOOM_API_URL. */
const API_URL = (
  process.env.CHANGELOOM_API_URL || 'https://changeloom-api.saniuzzaman.dev'
).replace(/\/$/, '');

const FETCH_TIMEOUT_MS = 5000;
const REVALIDATE_SECONDS = 600;

export type SharedStory = { id: number; title: string; summary: string; publishedAt: string };

/** Story ids are positive integers; anything else is never sent to the api. */
export function parseStoryId(raw: string): number | null {
  return /^\d{1,15}$/.test(raw) && Number(raw) > 0 ? Number(raw) : null;
}

/**
 * Loads the public preview of a story. Returns null when the story does not exist or the api is
 * unavailable, so a link preview degrades to the generic page instead of failing.
 */
export async function fetchSharedStory(id: number): Promise<SharedStory | null> {
  try {
    const res = await fetch(`${API_URL}/public/stories/${id}`, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) {
      if (res.status !== 404) console.error(`changeloom share: api returned ${res.status}`);
      return null;
    }
    const body = (await res.json()) as {
      id: number;
      title: string;
      summary: string;
      published_at: string;
    };
    return {
      id: body.id,
      title: body.title,
      summary: body.summary,
      publishedAt: body.published_at,
    };
  } catch (err) {
    console.error('changeloom share: fetch failed', err);
    return null;
  }
}
