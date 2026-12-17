import { useState } from 'react';
import CopyButton from '../../components/CopyButton.jsx';

export default function JsonFormatter() {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const run = (spaces) => {
    try {
      setText(JSON.stringify(JSON.parse(text), null, spaces));
      setError('');
    } catch (e) {
      setError(`Invalid JSON: ${e.message}`);
    }
  };

  return (
    <div>
      <textarea
        className="field mono"
        rows={12}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder='{"paste": "JSON here"}'
        aria-label="JSON input"
      />
      <div className="row">
        <button className="btn" onClick={() => run(2)}>Format</button>
        <button className="btn alt" onClick={() => run(0)}>Minify</button>
        <CopyButton text={text} label="Copy" />
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  );
}
