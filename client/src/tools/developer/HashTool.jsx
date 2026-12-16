import { useEffect, useState } from 'react';
import CopyButton from '../../components/CopyButton.jsx';
import FileDrop from '../../components/FileDrop.jsx';

const ALGOS = ['SHA-1', 'SHA-256', 'SHA-512'];
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

export default function HashTool() {
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [hashes, setHashes] = useState({});

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const data = file ? await file.arrayBuffer() : new TextEncoder().encode(text);
      if (!file && !text) { setHashes({}); return; }
      const out = {};
      for (const a of ALGOS) out[a] = hex(await crypto.subtle.digest(a, data));
      if (!cancelled) setHashes(out);
    })();
    return () => { cancelled = true; };
  }, [text, file]);

  return (
    <div>
      <textarea className="field mono" rows={5} value={text}
        onChange={(e) => { setText(e.target.value); setFile(null); }}
        placeholder="Type text to hash" aria-label="Text to hash" />
      <h3 className="sub">Or hash a file</h3>
      <FileDrop onFiles={([f]) => { setFile(f); setText(''); }}>{file ? `${file.name} selected. Click to change.` : 'Choose a file'}</FileDrop>
      {ALGOS.map((a) => hashes[a] && (
        <div key={a} className="kv">
          <div><strong>{a}</strong><code>{hashes[a]}</code></div>
          <CopyButton text={hashes[a]} />
        </div>
      ))}
    </div>
  );
}
