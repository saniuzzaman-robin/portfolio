import { describe, expect, it } from 'vitest';
import { parseStoryId } from '@/lib/changeloom-share';

describe('parseStoryId', () => {
  it('accepts positive integers', () => {
    expect(parseStoryId('42')).toBe(42);
  });
  it.each(['0', '-1', '1.5', 'abc', '', '1e3', '1234567890123456'])('rejects %j', (raw) => {
    expect(parseStoryId(raw)).toBeNull();
  });
});
