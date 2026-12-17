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
  const P = Number(p), n = Number(m), rate = Number(r), i = rate / 1200;
  let body = null;
  if (Number.isFinite(P) && P > 0 && Number.isInteger(n) && n > 0 && Number.isFinite(rate) && rate >= 0) {
    const emi = i === 0 ? P / n : (P * i) / (1 - (1 + i) ** -n);
    const total = emi * n;
    body = Number.isFinite(emi) && Number.isFinite(total)
      ? `Monthly payment  ${fmt(emi)}\nTotal paid       ${fmt(total)}\nTotal interest   ${fmt(total - P)}`
      : 'These values are too large to calculate. Try smaller values.';
  }
  return (
    <section>
      <h3 className="sub">Loan EMI</h3>
      <div className="opts"><Num label="Loan amount" value={p} set={setP} min="0.01" step="any" /><Num label="Yearly interest rate (%)" value={r} set={setR} min="0" step="any" /><Num label="Months" value={m} set={setM} min="1" step="1" /></div>
      {body && <div className="out">{body}</div>}
    </section>
  );
}

function Age() {
  const [dob, setDob] = useState('');
  let body = null;
  if (dob) {
    const [year, month, date] = dob.split('-').map(Number);
    const d = new Date(year, month - 1, date);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (d > today) body = 'That date is in the future.';
    else {
      let y = today.getFullYear() - d.getFullYear(), mo = today.getMonth() - d.getMonth(), day = today.getDate() - d.getDate();
      if (day < 0) { mo--; day += new Date(today.getFullYear(), today.getMonth(), 0).getDate(); }
      if (mo < 0) { y--; mo += 12; }
      const totalDays = (Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) -
        Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000;
      body = `${y} years, ${mo} months, ${day} days\n${totalDays.toLocaleString()} days in total`;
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
    if (Number.isFinite(bmi)) {
      body = `BMI ${bmi.toFixed(1)}: ${bmi < 18.5 ? 'underweight' : bmi < 25 ? 'healthy range' : bmi < 30 ? 'overweight' : 'obese'}`;
    }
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
