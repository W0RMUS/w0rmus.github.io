import { Timeline } from '../components/Milestone/Milestone';
import { Section } from '../components/Section/Section';
import {
  athleticsHeading,
  athleticsIntro,
  milestones
} from '../content/athletics';
import './Athletics.css';

export function Athletics() {
  return (
    <Section id="athletics" labelledBy="athletics-heading" snap={false}>
      <div className="athletics">
        <div className="athletics-intro">
          <h2 id="athletics-heading">{athleticsHeading}</h2>
          <p>{athleticsIntro}</p>
        </div>
        <Timeline milestones={milestones} />
      </div>
    </Section>
  );
}
