import { Suspense } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { findTool, isReady, TOOLS } from '../tools/registry.js';
import ToolCard from '../components/ToolCard.jsx';
import NotFound from './NotFound.jsx';

export default function ToolPage() {
  const { toolId } = useParams();
  const tool = findTool(toolId);
  if (!tool) return <NotFound />;

  const Tool = tool.component;
  const Icon = tool.icon;
  const related = TOOLS.filter((t) => t.category === tool.category && t.id !== tool.id).slice(0, 3);

  return (
    <>
      <div className="tool-head" data-cat={tool.category}>
        <div className="wrap">
          <Link to="/" className="back"><ArrowLeft size={16} /> All tools</Link>
          <div className="tool-title">
            <span className="icon"><Icon size={26} strokeWidth={1.8} /></span>
            <div><h1>{tool.name}</h1><p>{tool.description}</p></div>
          </div>
        </div>
      </div>
      <div className="wrap tool-body">
        <div className="panel">
          {isReady(tool) ? (
            <Suspense fallback={<p>Loading…</p>}><Tool /></Suspense>
          ) : (
            <div className="notice">
              <strong>This tool is planned for phase {tool.phase}.</strong>
              <p>It will appear here as soon as it is built. <Link to="/">Back to all tools</Link></p>
            </div>
          )}
        </div>
        {related.length > 0 && (
          <>
            <h2 className="rel">More {tool.category.toLowerCase()} tools</h2>
            <div className="grid">{related.map((t) => <ToolCard key={t.id} tool={t} />)}</div>
          </>
        )}
      </div>
    </>
  );
}
