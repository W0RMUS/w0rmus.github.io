import type { ReactNode } from 'react';
import './Tag.css';

export type TagTone = 'accent' | 'accent-2' | 'neutral';

interface TagProps {
  tone?: TagTone;
  large?: boolean;
  children: ReactNode;
}

/** Small pill label. `large` is the hero size. */
export function Tag({ tone = 'accent', large = false, children }: TagProps) {
  return (
    <span className={`tag tag-${tone}${large ? ' tag-lg' : ''}`}>
      {children}
    </span>
  );
}

/** A wrapping row of tags. */
export function TagList({ tags, tone }: { tags: string[]; tone?: TagTone }) {
  return (
    <div className="tag-list">
      {tags.map((tag) => (
        <Tag key={tag} tone={tone}>
          {tag}
        </Tag>
      ))}
    </div>
  );
}
