import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { JsonLd } from '../components/JsonLd';
import { MarkdownView } from '../components/MarkdownView';
import { RelatedPrepLinks } from '../components/RelatedPrepLinks';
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
      <JsonLd
        learningResource={{
          name: pattern.pageTitle,
          description: pattern.subtitle,
        }}
        breadcrumbs={[
          { name: 'Node Patterns', path: '/node-patterns' },
          { name: pattern.title },
        ]}
      />
      <Breadcrumbs
        items={[
          { name: 'Node Patterns', path: '/node-patterns' },
          { name: pattern.title },
        ]}
      />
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
      <RelatedPrepLinks
        links={[
          { href: '/challenges/medium/02-fastify-plugin', label: 'Fastify plugin challenge' },
          { href: '/flashcards/async-event-loop', label: 'Async event loop flashcards' },
          { href: '/system-design/rate-limited-api', label: 'Rate-limited API system design' },
        ]}
      />
    </article>
  );
}
