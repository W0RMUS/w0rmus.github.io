import type { ReactNode } from 'react';
import './Section.css';

interface SectionProps {
  id: string;
  /** Visible heading. Omit when the section renders its own. */
  heading?: string;
  /** Labels the section when it renders its own heading. */
  labelledBy?: string;
  /** 'center' vertically centers content, 'top' pins it to the top. */
  align?: 'center' | 'top';
  /**
   * false opts the section out of section snapping (useSectionSnap): while
   * it is on screen the page scrolls normally. For long, read-through
   * sections such as the athletics timeline.
   */
  snap?: boolean;
  className?: string;
  children: ReactNode;
}

/** A full-screen page section with an id the nav can link to. */
export function Section({
  id,
  heading,
  labelledBy,
  align = 'center',
  snap = true,
  className,
  children
}: SectionProps) {
  const headingId = `${id}-heading`;
  const classes = ['section', align === 'top' && 'section--top', className]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      id={id}
      className={classes}
      aria-labelledby={heading ? headingId : labelledBy}
      data-snap={snap ? undefined : 'free'}
    >
      {heading && (
        <h2 id={headingId} className="section-heading">
          {heading}
        </h2>
      )}
      {children}
    </section>
  );
}
