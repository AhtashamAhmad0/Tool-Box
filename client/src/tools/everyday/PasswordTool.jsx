import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import CopyButton from '../../components/CopyButton.jsx';

const SETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  digits: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?',
};
const AMBIGUOUS = /[O0Il1]/g;

// Unbiased random index using rejection sampling.
function randomIndex(max) {
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
  return buf[0] % max;
}

export default function PasswordTool() {
  const [length, setLength] = useState(16);
  const [on, setOn] = useState({ lower: true, upper: true, digits: true, symbols: true });
  const [noAmbig, setNoAmbig] = useState(true);
  const [pw, setPw] = useState('');

  const pool = Object.keys(on).filter((k) => on[k]).map((k) => (noAmbig ? SETS[k].replace(AMBIGUOUS, '') : SETS[k]));
  const chars = pool.join('');

  const generate = useCallback(() => {
    if (!chars) { setPw(''); return; }
    // Guarantee at least one character from every selected set.
    const out = pool.map((s) => s[randomIndex(s.length)]);
    while (out.length < length) out.push(chars[randomIndex(chars.length)]);
    for (let i = out.length - 1; i > 0; i--) { const j = randomIndex(i + 1); [out[i], out[j]] = [out[j], out[i]]; }
    setPw(out.slice(0, Math.max(length, pool.length)).join(''));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, chars, noAmbig, on]);

  useEffect(generate, [generate]);

  const bits = chars ? Math.round(pw.length * Math.log2(chars.length)) : 0;
  const strength = bits < 50 ? 'Weak' : bits < 80 ? 'Good' : 'Strong';

  return (
    <div>
      <div className="out pw">{pw || 'Select at least one character type'}</div>
      <p className="note">{pw && `${strength} · about ${bits} bits of randomness`}</p>
      <div className="row">
        <CopyButton text={pw} label="Copy password" className="btn" />
        <button className="btn alt" onClick={generate}><RefreshCw size={15} /> New password</button>
      </div>
      <div className="opts">
        <label className="lbl">Length: {length}
          <input type="range" min="6" max="64" value={length} onChange={(e) => setLength(+e.target.value)} />
        </label>
        <div className="checks">
          {[['lower', 'Lowercase'], ['upper', 'Uppercase'], ['digits', 'Numbers'], ['symbols', 'Symbols']].map(([k, label]) => (
            <label key={k}><input type="checkbox" checked={on[k]} onChange={(e) => setOn({ ...on, [k]: e.target.checked })} /> {label}</label>
          ))}
          <label><input type="checkbox" checked={noAmbig} onChange={(e) => setNoAmbig(e.target.checked)} /> Avoid look-alike characters (O, 0, I, l, 1)</label>
        </div>
      </div>
    </div>
  );
}
