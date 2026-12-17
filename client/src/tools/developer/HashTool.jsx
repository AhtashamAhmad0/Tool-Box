import { useEffect, useState } from 'react';
import CopyButton from '../../components/CopyButton.jsx';
import FileDrop from '../../components/FileDrop.jsx';

const ALGOS = ['SHA-1', 'SHA-256', 'SHA-512'];
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

export default function HashTool() {
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [hashes, setHashes] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!file && !text) {
        setHashes({});
        setError('');
        setBusy(false);
        return;
      }
      setBusy(true);
      setError('');
      try {
        if (!globalThis.crypto?.subtle) throw new Error('Hashing requires a secure browser context (HTTPS or localhost).');
        const data = file ? await file.arrayBuffer() : new TextEncoder().encode(text);
        const out = {};
        for (const a of ALGOS) out[a] = hex(await crypto.subtle.digest(a, data));
        if (!cancelled) setHashes(out);
      } catch (e) {
        if (!cancelled) {
          setHashes({});
          setError(e instanceof Error ? e.message : 'Unable to hash this input.');
        }
      } finally {
        if (!cancelled) setBusy(false);
      }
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
      {busy && <p className="note" role="status">Calculating hashes…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {ALGOS.map((a) => hashes[a] && (
        <div key={a} className="kv">
          <div><strong>{a}</strong><code>{hashes[a]}</code></div>
          <CopyButton text={hashes[a]} />
        </div>
      ))}
      <p className="note">Hashing large files may use substantial memory. Files are processed in your browser.</p>
    </div>
  );
}
