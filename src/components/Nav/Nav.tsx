import { Button } from '../Button/Button';
import './Nav.css';

interface NavProps {
  name: string;
  initials: string;
  items: { id: string; label: string }[];
}

/** Sticky top bar: name, section links and the Contact button. */
export function Nav({ name, initials, items }: NavProps) {
  return (
    <nav className="nav" aria-label="Main">
      <a href="#top" className="nav-brand">
        <span className="nav-avatar" aria-hidden="true">
          {initials}
        </span>
        <span className="nav-name">{name}</span>
      </a>
      <ul className="nav-links">
        {items.map((item) => (
          <li key={item.id}>
            <Button href={`#${item.id}`} variant="ghost">
              {item.label}
            </Button>
          </li>
        ))}
      </ul>
      <Button href="#contact" className="nav-cta">
        Contact
      </Button>
    </nav>
  );
}
