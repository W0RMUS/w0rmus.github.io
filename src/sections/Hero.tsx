import { Button } from '../components/Button/Button';
import { Icon } from '../components/Icon/Icon';
import { RaceTrack } from '../components/RaceTrack/RaceTrack';
import { Tag } from '../components/Tag/Tag';
import { links, profile } from '../content/profile';
import portrait from '../assets/images/portrait-680.webp';
import portraitSmall from '../assets/images/portrait-340.webp';
import './Hero.css';

export function Hero() {
  const lastLine = profile.headline.length - 1;

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <RaceTrack tone="lilac" className="hero-track hero-track--main" />
      <RaceTrack tone="indigo" className="hero-track hero-track--side" />
      <div className="hero-text">
        <div className="hero-tags">
          {profile.tags.map((tag, i) => (
            <Tag key={tag} tone={i === 0 ? 'accent' : 'accent-2'} large>
              {tag}
            </Tag>
          ))}
        </div>
        <h1 id="hero-heading" className="hero-title">
          {profile.headline.map((line, i) => (
            <span key={line}>
              {line}
              {i === lastLine && (
                <span className="hero-caret" aria-hidden="true" />
              )}
            </span>
          ))}
        </h1>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions">
          <Button href="#projects" size="lg">
            See my work
          </Button>
          <Button
            href={links.cv}
            download={links.cvFileName}
            variant="secondary"
            size="lg"
            icon={<Icon name="download" />}
          >
            Download CV
          </Button>
        </div>
      </div>
      <div className="hero-portrait">
        <RaceTrack tone="violet" className="hero-track hero-track--portrait" />
        <div className="hero-portrait-photo washed">
          <img
            src={portrait}
            srcSet={`${portraitSmall} 340w, ${portrait} 680w`}
            sizes="(max-width: 719px) 140px, 440px"
            width="340"
            height="340"
            alt={profile.portraitAlt}
          />
        </div>
        <div className="hero-location">{profile.location}</div>
      </div>
    </section>
  );
}
