import { useState } from 'react';

const fmt = (n) => Number(n.toFixed(2)).toLocaleString();
const Num = ({ label, value, set, ...rest }) => (
  <label className="lbl">{label}<input className="field" type="number" value={value} onChange={(e) => set(e.target.value)} {...rest} /></label>
);

function Percentage() {
  const [a, setA] = useState('15'); const [b, setB] = useState('200');
  const x = parseFloat(a), y = parseFloat(b);
  const ok = Number.isFinite(x) && Number.isFinite(y);
  return (
    <section>
      <h3 className="sub">Percentage</h3>
      <div className="opts"><Num label="Number A" value={a} set={setA} /><Num label="Number B" value={b} set={setB} /></div>
      {ok && <div className="out">{`${x}% of ${y} = ${fmt((x * y) / 100)}\n${x} is ${y ? fmt((x / y) * 100) : '–'}% of ${y}`}</div>}
    </section>
  );
}

function Emi() {
  const [p, setP] = useState('500000'); const [r, setR] = useState('12'); const [m, setM] = useState('24');
  const P = parseFloat(p), n = parseInt(m, 10), i = parseFloat(r) / 1200;
  let body = null;
  if (P > 0 && n > 0 && i >= 0) {
    const emi = i === 0 ? P / n : (P * i * (1 + i) ** n) / ((1 + i) ** n - 1);
    body = `Monthly payment  ${fmt(emi)}\nTotal paid       ${fmt(emi * n)}\nTotal interest   ${fmt(emi * n - P)}`;
  }
  return (
    <section>
      <h3 className="sub">Loan EMI</h3>
      <div className="opts"><Num label="Loan amount" value={p} set={setP} /><Num label="Yearly interest rate (%)" value={r} set={setR} step="0.1" /><Num label="Months" value={m} set={setM} /></div>
      {body && <div className="out">{body}</div>}
    </section>
  );
}

function Age() {
  const [dob, setDob] = useState('');
  let body = null;
  if (dob) {
    const d = new Date(dob), t = new Date();
    if (d > t) body = 'That date is in the future.';
    else {
      let y = t.getFullYear() - d.getFullYear(), mo = t.getMonth() - d.getMonth(), day = t.getDate() - d.getDate();
      if (day < 0) { mo--; day += new Date(t.getFullYear(), t.getMonth(), 0).getDate(); }
      if (mo < 0) { y--; mo += 12; }
      body = `${y} years, ${mo} months, ${day} days\n${Math.floor((t - d) / 86400000).toLocaleString()} days in total`;
    }
  }
  return (
    <section>
      <h3 className="sub">Age</h3>
      <div className="opts"><label className="lbl">Date of birth<input className="field" type="date" value={dob} onChange={(e) => setDob(e.target.value)} /></label></div>
      {body && <div className="out">{body}</div>}
    </section>
  );
}

function Bmi() {
  const [w, setW] = useState(''); const [h, setH] = useState('');
  const kg = parseFloat(w), cm = parseFloat(h);
  let body = null;
  if (kg > 0 && cm > 0) {
    const bmi = kg / (cm / 100) ** 2;
    body = `BMI ${bmi.toFixed(1)}: ${bmi < 18.5 ? 'underweight' : bmi < 25 ? 'healthy range' : bmi < 30 ? 'overweight' : 'obese'}`;
  }
  return (
    <section>
      <h3 className="sub">BMI</h3>
      <div className="opts"><Num label="Weight (kg)" value={w} set={setW} /><Num label="Height (cm)" value={h} set={setH} /></div>
      {body && <><div className="out">{body}</div><p className="note">BMI is a rough screening number, not a diagnosis.</p></>}
    </section>
  );
}

export default function Calculators() {
  return <div className="stack"><Percentage /><Emi /><Age /><Bmi /></div>;
}
