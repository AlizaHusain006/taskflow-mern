import { useEffect } from 'react';

const TECH_LINKS = [
  { name: 'MongoDB', url: 'https://www.mongodb.com/docs/' },
  { name: 'Express', url: 'https://expressjs.com/' },
  { name: 'React', url: 'https://react.dev/' },
  { name: 'Node.js', url: 'https://nodejs.org/en/docs' },
  { name: 'Vite', url: 'https://vite.dev/' },
];

export default function ReferencesPage({ onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="references-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Project References"
    >
      <section
        className="clay-card references-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="references-header">
          <div>
            <span className="y2k-pill badge-lilac mono">CREDITS &amp; STACK</span>
            <h2>TaskFlow References</h2>
          </div>
          <button
            type="button"
            className="clay-btn btn-primary"
            onClick={onClose}
          >
            Back to Tasks
          </button>
        </div>

        <div className="references-section">
          <h3>Project Credits</h3>
          <p>
            Built as a minimal MERN stack Task Tracker (<code>taskflow-mern</code>)
            with a Claymorphism + Y2K aesthetic in plain CSS.
          </p>
        </div>

        <div className="references-section">
          <h3>Tech Stack Links</h3>
          <div className="tech-links">
            {TECH_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="clay-btn btn-baby-blue"
              >
                {item.name} ↗
              </a>
            ))}
          </div>
        </div>

        <div className="references-section">
          <h3>AI Tool Used</h3>
          <a
            href="https://marketplace.visualstudio.com/items?itemName=Code0.code0"
            target="_blank"
            rel="noreferrer"
            className="clay-btn btn-mint"
          >
            Code0 VS Code Extension ↗
          </a>
        </div>
      </section>
    </div>
  );
}
