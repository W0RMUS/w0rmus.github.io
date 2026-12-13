import { PowerMarketAnimation } from '../components/PowerMarketAnimation/PowerMarketAnimation';
import { RoleCard } from '../components/RoleCard/RoleCard';
import { Section } from '../components/Section/Section';
import { careerHeading, roles } from '../content/career';

export function Career() {
  return (
    <Section id="career" heading={careerHeading} align="top">
      <div className="stack">
        {roles.map((role) => (
          <RoleCard
            key={`${role.company}-${role.years}`}
            {...role}
            visual={
              role.company === 'Elhub' ? (
                <PowerMarketAnimation hubLabel="Elhub" />
              ) : undefined
            }
          />
        ))}
      </div>
    </Section>
  );
}
