import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Lock, Zap, UserX, ImageDown } from 'lucide-react';
import { CATEGORIES, TOOLS, isReady, searchTools } from '../tools/registry.js';
import ToolCard from '../components/ToolCard.jsx';

function Hero() {
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const results = searchTools(q).slice(0, 6);
  const popular = TOOLS.filter((t) => t.popular);

  const submit = (e) => {
    e.preventDefault();
    if (results[0]) navigate(`/tools/${results[0].id}`);
  };

  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <h1>Every small file task, one fast place.</h1>
          <p className="hero-lead">
            Compress an image, clean up text, format JSON or make a QR code. No sign-up, no uploads,
            and no hunting through search results.
          </p>

          <form className="finder" onSubmit={submit} role="search">
            <Search size={20} aria-hidden="true" />
            <input
              type="search" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="What do you need to do? Try “compress image”"
              aria-label="Search tools" autoComplete="off"
            />
            <button className="btn amber" type="submit">Open</button>
            {q.trim() && (
              <ul className="finder-results">
                {results.length === 0 && <li className="none">No tool matches “{q}”.</li>}
                {results.map((t) => (
                  <li key={t.id}>
                    <Link to={`/tools/${t.id}`}>
                      <t.icon size={18} /> <span>{t.name}</span>
                      <em>{isReady(t) ? t.category : 'Coming soon'}</em>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </form>

          <div className="chips">
            <span>Popular:</span>
            {popular.map((t) => <Link key={t.id} to={`/tools/${t.id}`}>{t.name}</Link>)}
          </div>
        </div>

        <div className="demo" aria-hidden="true">
          <div className="demo-head"><ImageDown size={18} /> Image compressor</div>
          <div className="demo-file">holiday-photo.png</div>
          <div className="meter"><div className="fill before" /><b>4.8 MB</b></div>
          <div className="meter"><div className="fill after" /><b>0.9 MB</b></div>
          <div className="demo-foot">81% smaller. Processed on your device.</div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    { icon: Lock, title: 'Private by design', text: 'Files are processed in your browser. Nothing is uploaded to a server.' },
    { icon: Zap, title: 'Instant results', text: 'No queues and no waiting for an upload or download to finish.' },
    { icon: UserX, title: 'No account needed', text: 'Open a tool and get started right away. No sign-up required.' },
  ];
  return (
    <section className="wrap promise">
      {items.map(({ icon: I, title, text }) => (
        <div key={title}>
          <I size={22} strokeWidth={1.8} />
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </section>
  );
}

function ToolsSection() {
  const [cat, setCat] = useState('All');
  const shown = TOOLS.filter((t) => cat === 'All' || t.category === cat)
    .sort((a, b) => Number(isReady(b)) - Number(isReady(a)));
  const ready = TOOLS.filter(isReady).length;
  return (
    <section className="wrap section" id="tools">
      <div className="section-head">
        <h2>All tools</h2>
        <p>{ready} ready now, {TOOLS.length - ready} more on the way.</p>
      </div>
      <div className="filters" role="group" aria-label="Filter by category">
        {['All', ...CATEGORIES].map((c) => (
          <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)} aria-pressed={c === cat}>{c}</button>
        ))}
      </div>
      <div className="grid">{shown.map((t) => <ToolCard key={t.id} tool={t} />)}</div>
    </section>
  );
}

function How() {
  const steps = [
    ['Pick a tool', 'Search or browse by category. Every tool has its own page.'],
    ['Add your file or text', 'Drop a file in or paste your text. It never leaves your device.'],
    ['Save the result', 'Download the output or copy it, then move on with your day.'],
  ];
  return (
    <section className="how" id="how">
      <div className="wrap">
        <h2>How it works</h2>
        <ol>
          {steps.map(([t, d], i) => (
            <li key={t}><span className="n">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Benefits />
      <ToolsSection />
      <How />
    </>
  );
}
