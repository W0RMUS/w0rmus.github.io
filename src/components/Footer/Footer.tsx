import './Footer.css';

export function Footer({ name }: { name: string }) {
  return (
    <footer className="footer">
      <span>
        © {new Date().getFullYear()} {name}
      </span>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
