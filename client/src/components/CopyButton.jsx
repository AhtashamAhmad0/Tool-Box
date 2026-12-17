import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export default function CopyButton({ text, label = 'Copy', className = 'btn alt small' }) {
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setError('');
      setTimeout(() => setDone(false), 1500);
    } catch {
      setError('Clipboard access is unavailable. Select and copy the text manually.');
    }
  };
  return (
    <>
      <button type="button" className={className} onClick={copy} disabled={!text}>
        {done ? <Check size={14} /> : <Copy size={14} />} {done ? 'Copied' : label}
      </button>
      {error && <span className="error copy-error" role="alert">{error}</span>}
    </>
  );
}
