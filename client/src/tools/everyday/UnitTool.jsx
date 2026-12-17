import { useState } from 'react';

const UNITS = {
  Length: { metre: 1, kilometre: 1000, centimetre: 0.01, millimetre: 0.001, mile: 1609.344, yard: 0.9144, foot: 0.3048, inch: 0.0254 },
  Weight: { kilogram: 1, gram: 0.001, milligram: 1e-6, pound: 0.45359237, ounce: 0.028349523, tonne: 1000 },
  Volume: { litre: 1, millilitre: 0.001, 'US gallon': 3.785411784, 'US cup': 0.2365882365, 'US fl oz': 0.0295735296 },
  Speed: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704, knot: 1852 / 3600 },
  Area: { 'm²': 1, 'km²': 1e6, hectare: 1e4, acre: 4046.8564224, 'ft²': 0.09290304 },
  Data: { byte: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776 },
  Temperature: { '°C': 1, '°F': 1, K: 1 },
};

function convert(cat, value, from, to) {
  if (cat === 'Temperature') {
    const c = from === '°C' ? value : from === '°F' ? ((value - 32) * 5) / 9 : value - 273.15;
    return to === '°C' ? c : to === '°F' ? (c * 9) / 5 + 32 : c + 273.15;
  }
  return (value * UNITS[cat][from]) / UNITS[cat][to];
}

export default function UnitTool() {
  const [cat, setCat] = useState('Length');
  const [value, setValue] = useState('1');
  const names = Object.keys(UNITS[cat]);
  const [from, setFrom] = useState(names[0]);
  const [to, setTo] = useState(names[1]);

  const changeCat = (c) => { const n = Object.keys(UNITS[c]); setCat(c); setFrom(n[0]); setTo(n[1]); };
  const num = parseFloat(value);
  const result = Number.isFinite(num) ? convert(cat, num, from, to) : null;

  return (
    <div>
      <div className="filters" role="group" aria-label="Unit type">
        {Object.keys(UNITS).map((c) => <button key={c} className={c === cat ? 'on' : ''} aria-pressed={c === cat} onClick={() => changeCat(c)}>{c}</button>)}
      </div>
      <div className="opts">
        <label className="lbl">Value<input className="field" type="number" value={value} onChange={(e) => setValue(e.target.value)} /></label>
        <label className="lbl">From<select className="field" value={from} onChange={(e) => setFrom(e.target.value)}>{names.map((n) => <option key={n}>{n}</option>)}</select></label>
        <label className="lbl">To<select className="field" value={to} onChange={(e) => setTo(e.target.value)}>{names.map((n) => <option key={n}>{n}</option>)}</select></label>
      </div>
      <div className="out big">
        {result === null ? 'Enter a number' : `${num.toLocaleString()} ${from} = ${Number(result.toPrecision(10)).toLocaleString(undefined, { maximumFractionDigits: 10 })} ${to}`}
      </div>
    </div>
  );
}
