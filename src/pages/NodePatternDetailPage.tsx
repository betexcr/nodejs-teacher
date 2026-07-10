import { Link, useParams } from 'react-router-dom';
import { MarkdownView } from '../components/MarkdownView';
import { getNodePatternHighlights } from '../data/node-patterns/codeHighlights';
import { getPatternBySlug } from '../data/node-patterns';
import { useRouteScrollTop } from '../hooks/useRouteScrollTop';
import { useReadTracking } from '../hooks/useReadTracking';

export function NodePatternDetailPage() {
  useRouteScrollTop();
  const { slug } = useParams<{ slug: string }>();
  const pattern = slug ? getPatternBySlug(slug) : undefined;
  useReadTracking('node-pattern', slug);

  if (!pattern) {
    return (
      <div>
        <p>Pattern not found.</p>
        <Link to="/node-patterns" className="sd-back-link">
          Back to Node Patterns
        </Link>
      </div>
    );
  }

  return (
    <article className="system-design-detail">
      <Link to="/node-patterns" className="sd-back-link">
        ← Node Patterns
      </Link>
      <div className="system-design-prose">
        <MarkdownView
          source={pattern.content}
          solutionHighlights={getNodePatternHighlights(pattern.slug)}
          codeHighlightLegend="Key terms in this example"
        />
      </div>
    </article>
  );
}
