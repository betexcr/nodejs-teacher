import { Link } from 'react-router-dom';
import { nodePatterns } from '../data/node-patterns';

export function NodePatternsPage() {
  return (
    <>
      <h1 className="page-title">Node Patterns</h1>
      <p className="get-started-lead get-started-lead--secondary">
        Idioms, design patterns, and architecture techniques with copyable examples — useful for interviews
        and production Node.js codebases.
      </p>
      <div className="system-design-grid">
        {nodePatterns.map((pattern) => (
          <Link
            key={pattern.slug}
            to={`/node-patterns/${pattern.slug}`}
            className="system-design-card"
          >
            <h3>{pattern.title}</h3>
            <p>{pattern.subtitle}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
