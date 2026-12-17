import { useState } from 'react';
import CopyButton from '../../components/CopyButton.jsx';
import FileDrop from '../../components/FileDrop.jsx';

const toB64 = (str) => {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(bin);
};
const fromB64 = (b64) => {
  const bin = atob(b64.replace(/\s/g, ''));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
};

export default function Base64Tool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const run = (fn) => {
    try { setOutput(fn(input)); setError(''); }
    catch { setOutput(''); setError('That input is not valid Base64.'); }
  };
  const readImage = ([file]) => {
    const r = new FileReader();
    r.onload = () => { setOutput(String(r.result)); setError(''); };
    r.onerror = () => { setOutput(''); setError('Could not read that image. Please try another file.'); };
    r.readAsDataURL(file);
  };

  return (
    <div>
      <textarea className="field mono" rows={7} value={input} onChange={(e) => setInput(e.target.value)}
        placeholder="Text to encode, or Base64 to decode" aria-label="Input" />
      <div className="row">
        <button className="btn" onClick={() => run(toB64)}>Encode</button>
        <button className="btn alt" onClick={() => run(fromB64)}>Decode</button>
      </div>
      <h3 className="sub">Or convert an image to Base64</h3>
      <FileDrop accept="image/*" onFiles={readImage}>Choose an image to get its data URL</FileDrop>
      {error && <p className="error" role="alert">{error}</p>}
      {output && (
        <>
          <div className="out">{output}</div>
          <div className="row"><CopyButton text={output} label="Copy result" className="btn" /></div>
        </>
      )}
    </div>
  );
}
