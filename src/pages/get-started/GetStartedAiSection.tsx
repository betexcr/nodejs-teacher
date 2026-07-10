import { Link } from 'react-router-dom';

const AI_LINKS = [
  { href: '/flashcards/ai-llm-rag-mcp', label: 'AI, RAG, Agents & MCP flashcards' },
  { href: '/system-design/rag-qa-api', label: 'RAG Q&A API system design' },
  { href: '/system-design/llm-agent-tools', label: 'LLM Agent with Tools' },
  { href: '/system-design/vector-search', label: 'Vector Search' },
  { href: '/challenges/hard/05-rag-ingest', label: 'RAG ingestion challenge' },
  { href: '/challenges/hard/06-structured-llm', label: 'Structured LLM output' },
  { href: '/challenges/very-hard/01-mcp-server', label: 'MCP server challenge' },
  { href: '/challenges/very-hard/02-production-rag', label: 'Production RAG' },
  { href: '/challenges/very-hard/03-multi-agent', label: 'Multi-agent orchestration' },
  { href: '/node-patterns/clean-architecture', label: 'Clean architecture pattern' },
];

export function GetStartedAiSection() {
  return (
    <section className="get-started-section">
      <h2>AI & LLM learning path</h2>
      <p className="get-started-section-intro">
        After Node fundamentals and web basics, follow this path for production AI systems — from API
        calls through RAG, agents, and MCP.
      </p>
      <ul className="get-started-pointers">
        {AI_LINKS.map((link) => (
          <li key={link.href}>
            <Link to={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
