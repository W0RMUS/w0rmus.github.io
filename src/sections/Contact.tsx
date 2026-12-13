import { Button } from '../components/Button/Button';
import { ContactForm } from '../components/ContactForm/ContactForm';
import { Icon } from '../components/Icon/Icon';
import { Section } from '../components/Section/Section';
import { contactCopy, links } from '../content/profile';
import './Contact.css';

export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-heading" className="contact">
      <div className="contact-block">
        <div className="contact-blob" aria-hidden="true" />
        <div className="contact-intro">
          <h2 id="contact-heading">{contactCopy.heading}</h2>
          <p>{contactCopy.body}</p>
          <div className="contact-links">
            <Button
              href={links.github}
              variant="secondary"
              size="md"
              icon={<Icon name="github" />}
            >
              GitHub
            </Button>
            <Button
              href={links.linkedin}
              variant="secondary"
              size="md"
              icon={<Icon name="linkedin" />}
            >
              LinkedIn
            </Button>
            <Button
              href={links.cv}
              download={links.cvFileName}
              variant="secondary"
              size="md"
              icon={<Icon name="download" />}
            >
              CV (PDF)
            </Button>
          </div>
        </div>
        <div className="contact-panel">
          <ContactForm note={contactCopy.replyNote} />
        </div>
      </div>
    </Section>
  );
}
