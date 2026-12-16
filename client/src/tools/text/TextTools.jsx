import { useState } from 'react';
import CopyButton from '../../components/CopyButton.jsx';

const ACTIONS = [
  ['UPPER CASE', (v) => v.toUpperCase()],
  ['lower case', (v) => v.toLowerCase()],
  ['Title Case', (v) => v.toLowerCase().replace(/\b\p{L}/gu, (m) => m.toUpperCase())],
  ['Sentence case', (v) => v.toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{L})/gu, (_, a, b) => a + b.toUpperCase())],
  ['Remove duplicate lines', (v) => [...new Set(v.split('\n'))].join('\n')],
  ['Sort lines A–Z', (v) => v.split('\n').sort((a, b) => a.localeCompare(b)).join('\n')],
  ['Remove extra spaces', (v) => v.split('\n').map((s) => s.trim().replace(/\s+/g, ' ')).join('\n')],
  ['Remove empty lines', (v) => v.split('\n').filter((s) => s.trim()).join('\n')],
];

export default function TextTools() {
  const [text, setText] = useState('');
  const [find, setFind] = useState('');
  const [rep, setRep] = useState('');

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const stats = [
    ['Words', words],
    ['Characters', text.length],
    ['Without spaces', text.replace(/\s/g, '').length],
    ['Lines', text ? text.split('\n').length : 0],
    ['Minutes to read', words ? Math.max(1, Math.round(words / 220)) : 0],
  ];

  return (
    <div>
      <textarea className="field mono" rows={10} value={text} onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type your text" aria-label="Text" />
      <div className="stats">
        {stats.map(([k, v]) => <div key={k}><b>{v}</b>{k}</div>)}
      </div>
      <div className="row">
        {ACTIONS.map(([label, fn]) => <button key={label} className="btn alt small" onClick={() => setText(fn(text))}>{label}</button>)}
      </div>
      <div className="opts">
        <label className="lbl">Find<input className="field" value={find} onChange={(e) => setFind(e.target.value)} /></label>
        <label className="lbl">Replace with<input className="field" value={rep} onChange={(e) => setRep(e.target.value)} /></label>
        <div className="lbl" style={{ justifyContent: 'flex-end' }}>
          <button className="btn alt" disabled={!find} onClick={() => setText(text.split(find).join(rep))}>Replace all</button>
        </div>
      </div>
      <div className="row"><CopyButton text={text} label="Copy text" className="btn" /><button className="btn alt" onClick={() => setText('')}>Clear</button></div>
    </div>
  );
}
