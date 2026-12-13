import { Footer } from './components/Footer/Footer';
import { Nav } from './components/Nav/Nav';
import { useSectionSnap } from './hooks/useSectionSnap';
import { navItems } from './content/navigation';
import { profile } from './content/profile';
import { Athletics } from './sections/Athletics';
import { Career } from './sections/Career';
import { Contact } from './sections/Contact';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';
import './App.css';

export default function App() {
  useSectionSnap('main > section');

  return (
    <>
      <Nav name={profile.name} initials={profile.initials} items={navItems} />
      <main id="top" className="page">
        <Hero />
        <Skills />
        <Projects />
        <Career />
        <Athletics />
        <Contact />
        <Footer name={profile.name} />
      </main>
    </>
  );
}
