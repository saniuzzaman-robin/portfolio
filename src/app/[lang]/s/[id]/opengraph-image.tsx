import { ImageResponse } from 'next/og';
import { CHANGELOOM } from '@/lib/data/changeloom';
import { fetchSharedStory, parseStoryId } from '@/lib/changeloom-share';

export const alt = `${CHANGELOOM.app} story`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const TITLE_MAX = 140;

export default async function Image({ params }: { params: Promise<{ lang: string; id: string }> }) {
  const id = parseStoryId((await params).id);
  const story = id === null ? null : await fetchSharedStory(id);
  const title = story?.title ?? CHANGELOOM.tagline;
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: '#0b0d12',
        color: '#f5f6f8',
      }}
    >
      <div style={{ fontSize: 36, fontWeight: 700, color: '#8ea2ff' }}>{CHANGELOOM.app}</div>
      <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.15 }}>
        {title.length > TITLE_MAX ? `${title.slice(0, TITLE_MAX - 1).trimEnd()}…` : title}
      </div>
      <div style={{ fontSize: 28, color: '#9aa0ad' }}>Get it on Google Play</div>
    </div>,
    size
  );
}
