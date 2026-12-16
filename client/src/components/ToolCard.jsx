import { Link } from 'react-router-dom';
import { isReady } from '../tools/registry.js';

export default function ToolCard({ tool }) {
  const Icon = tool.icon;
  const ready = isReady(tool);
  return (
    <Link to={`/tools/${tool.id}`} className={`card${ready ? '' : ' soon'}`} data-cat={tool.category}>
      <span className="icon"><Icon size={22} strokeWidth={1.8} /></span>
      <strong>{tool.name}</strong>
      <span className="desc">{tool.description}</span>
      <span className={`badge${ready ? ' live' : ''}`}>{ready ? 'Ready to use' : `Coming in phase ${tool.phase}`}</span>
    </Link>
  );
}
