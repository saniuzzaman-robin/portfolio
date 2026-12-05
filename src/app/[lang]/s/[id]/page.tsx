import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { Container, PageHeader } from '@/components/ui/section';
import { buttonClass } from '@/components/ui/button';
import { CHANGELOOM } from '@/lib/data/changeloom';
import { fetchSharedStory, parseStoryId } from '@/lib/changeloom-share';
import { localeUrl } from '@/lib/metadata';

const DESCRIPTION_MAX = 200;

type Props = { params: Promise<{ lang: string; id: string }> };

function truncate(text: string, max: number): string {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}

// Shared story links. English only, never indexed: stories are short-lived. The Android app opens
// these URLs itself (App Links); this page is what everyone else, and link-preview crawlers, see.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const rawId = (await params).id;
  const id = parseStoryId(rawId);
  const story = id === null ? null : await fetchSharedStory(id);
  const title = story?.title ?? `${CHANGELOOM.app}: ${CHANGELOOM.tagline}`;
  const description = story ? truncate(story.summary, DESCRIPTION_MAX) : CHANGELOOM.description;
  const url = localeUrl('en', `/s/${rawId}`);
  return {
    title: { absolute: story ? `${title} | ${CHANGELOOM.app}` : title },
    description,
    robots: { index: false, follow: false },
    alternates: { canonical: url },
    openGraph: { type: 'article', url, title, description, siteName: CHANGELOOM.app },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function SharedStoryPage({ params }: Props) {
  const id = parseStoryId((await params).id);
  const story = id === null ? null : await fetchSharedStory(id);
  return (
    <div lang="en" dir="ltr">
      <PageHeader
        label={story ? `Shared on ${CHANGELOOM.app}` : CHANGELOOM.app}
        title={story?.title ?? CHANGELOOM.tagline}
        description={story?.summary ?? CHANGELOOM.description}
      >
        <a
          href={CHANGELOOM.playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass({ variant: 'primary' })}
        >
          Get {CHANGELOOM.app} on Google Play
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </PageHeader>
      <Container className="pb-20">
        <p className="text-sm text-fg-muted">
          {CHANGELOOM.app} shows short summaries of the updates that matter to your work.
        </p>
      </Container>
    </div>
  );
}
