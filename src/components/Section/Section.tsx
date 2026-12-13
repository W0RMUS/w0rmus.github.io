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
  snap?: 'start' | 'center';
  className?: string;
  children: ReactNode;
}

/** A full-screen page section with an id the nav can link to. */
export function Section({
  id,
  heading,
  labelledBy,
  align = 'center',
  snap = 'start',
  className,
  children
}: SectionProps) {
  const headingId = `${id}-heading`;
  const classes = [
    'section',
    align === 'top' && 'section--top',
    snap === 'center' && 'section--snap-center',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      id={id}
      className={classes}
      aria-labelledby={heading ? headingId : labelledBy}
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
