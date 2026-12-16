import { useState } from 'react';
import CopyButton from '../../components/CopyButton.jsx';

function convert(input) {
  let h = input.trim().replace('#', '');
  if (h.length === 3) h = [...h].map((x) => x + x).join('');
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  const R = r / 255, G = g / 255, B = b / 255;
  const mx = Math.max(R, G, B), mn = Math.min(R, G, B), d = mx - mn, L = (mx + mn) / 2;
  let H = 0, S = 0;
  if (d) {
    S = d / (1 - Math.abs(2 * L - 1));
    H = mx === R ? ((G - B) / d) % 6 : mx === G ? (B - R) / d + 2 : (R - G) / d + 4;
    H = Math.round(H * 60); if (H < 0) H += 360;
  }
  return {
    hex: `#${h.toLowerCase()}`,
    rgb: `rgb(${r}, ${g}, ${b})`,
    hsl: `hsl(${H}, ${Math.round(S * 100)}%, ${Math.round(L * 100)}%)`,
  };
}

export default function ColorTool() {
  const [value, setValue] = useState('#0f766e');
  const c = convert(value);
  return (
    <div>
      <div className="opts">
        <label className="lbl">Pick a color
          <input type="color" className="picker" value={c ? c.hex : '#000000'} onChange={(e) => setValue(e.target.value)} />
        </label>
        <label className="lbl">HEX code
          <input className="field" value={value} onChange={(e) => setValue(e.target.value)} placeholder="#0f766e" />
        </label>
      </div>
      {c ? (
        <>
          <div className="swatch" style={{ background: c.hex }} aria-label={`Preview of ${c.hex}`} />
          {Object.entries(c).map(([k, v]) => (
            <div key={k} className="kv"><div><strong>{k.toUpperCase()}</strong><code>{v}</code></div><CopyButton text={v} /></div>
          ))}
        </>
      ) : <p className="error">Enter a valid 3 or 6 digit HEX code, like #0f766e.</p>}
    </div>
  );
}
