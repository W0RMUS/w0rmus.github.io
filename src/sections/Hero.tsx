import { Button } from '../components/Button/Button';
import { Icon } from '../components/Icon/Icon';
import { Tag } from '../components/Tag/Tag';
import { useInView } from '../hooks/useInView';
import { links, profile } from '../content/profile';
import portrait from '../assets/images/portrait-680.webp';
import portraitSmall from '../assets/images/portrait-340.webp';
import './Hero.css';

export function Hero() {
  // Decorative animations pause while the hero is scrolled out of view
  const [ref, inView] = useInView<HTMLElement>();
  const lastLine = profile.headline.length - 1;

  return (
    <section
      ref={ref}
      className={`hero${inView ? '' : ' hero--paused'}`}
      aria-labelledby="hero-heading"
    >
      <div className="hero-blob" aria-hidden="true" />
      <div className="hero-orb" aria-hidden="true" />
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
        <div className="hero-portrait-frame">
          <div className="hero-portrait-blob" aria-hidden="true" />
          {/* A running track around the photo with a runner doing laps */}
          <div className="hero-track" aria-hidden="true">
            <span className="hero-runner" />
          </div>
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
          <div className="hero-code" aria-hidden="true">
            <Icon name="code" size={20} strokeWidth={2.5} />
          </div>
        </div>
        <div className="hero-location">{profile.location}</div>
      </div>
    </section>
  );
}
