import { useState, useEffect, useRef, lazy, Suspense } from 'react';
const Gem = lazy(() => import('./Gem.jsx'));

const MODULES = [
  { t: 'Thinking in three dimensions', l: 5, m: 48, d: 'Camera, light and material in plain terms. You rebuild a flat landing page as a simple 3D scene.' },
  { t: 'Modelling for the browser', l: 7, m: 72, d: 'Low-poly shapes, bevels and booleans that stay under 200 KB. Why a 10 MB model ruins a page.' },
  { t: 'Glass, gradients and colour', l: 6, m: 64, d: 'The frosted gem in our hero, step by step: transmission, iridescence and environment light.' },
  { t: 'Animation and states', l: 8, m: 90, d: 'Hover, scroll and click states. Easing that feels physical instead of floaty.' },
  { t: 'Exporting to a live site', l: 6, m: 58, d: 'Embedding a scene in a no-code builder or a React app, with a fallback image for slow phones.' },
  { t: 'Performance and launch', l: 4, m: 40, d: 'Measuring frame rate, lazy loading and a checklist you run before every launch.' },
];
const PLANS = [
  { id: 'free', n: 'First lesson', p: '£0', f: ['Module 1, lesson 1', 'Project file for the gem', 'No card needed'] },
  { id: 'course', n: 'Full course', p: '£149', f: ['All 36 lessons, 6 hours', 'Every project file', 'Feedback on two projects', 'Lifetime updates'], hot: true },
  { id: 'team', n: 'Team of five', p: '£490', f: ['Five full seats', 'One live Q&A call', 'Invoice with VAT'] },
];
const COLOURS = { Violet: '#9b5cff', Magenta: '#ff3fd2', Ice: '#7fd8ff' };
const FAQ = [
  ['Do I need to know how to code?', 'No. Modules 1 to 4 use visual tools only. Module 5 shows both a no-code embed and a short React version.'],
  ['Which software do I need?', 'A free account on a browser-based 3D tool and any website builder. Everything runs on a normal laptop.'],
  ['How long do I keep access?', 'For as long as the course exists, including updates when the tools change.'],
  ['Can I get a refund?', 'Yes, within 14 days if you have watched fewer than a third of the lessons.'],
];

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.15 });
    document.querySelectorAll('.rv').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Hero() {
  const gem = useRef();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = e => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      gem.current.style.transform = `translate(${x * 24}px, ${y * 24}px) rotate(${x * 8}deg)`;
    };
    addEventListener('pointermove', move);
    return () => removeEventListener('pointermove', move);
  }, []);
  return (
    <section className="hero" id="top">
      <div className="wrap hero-in">
        <div>
          <p className="kicker"><span /> Online course · 6 modules</p>
          <h1>Learn 3D web design and animation ✨</h1>
          <p className="lede">Model, animate and ship real-time 3D on your own sites. 36 short lessons for designers, no code needed until the last module.</p>
          <div className="ctas"><a className="btn hot" href="#join">Start the free lesson</a><a className="btn ghost" href="#play">Try the live gem</a></div>
        </div>
        <div className="gem-wrap"><img ref={gem} className="gem" src="/img/gem.webp" alt="A frosted violet and pink glass icosahedron, the first project in the course" width="650" height="630" /></div>
      </div>
      <a className="scroll" href="#play"><span aria-hidden="true">↓</span> Scroll down</a>
    </section>
  );
}

function Playground() {
  const [detail, setDetail] = useState(0), [colour, setColour] = useState('Violet'), [speed, setSpeed] = useState(0.4), [wire, setWire] = useState(false);
  return (
    <section className="play" id="play">
      <div className="wrap play-in">
        <div className="stage">
          <Suspense fallback={<img src="/img/gem.webp" alt="" className="fallback" />}>
            <Gem detail={detail} color={COLOURS[colour]} speed={speed} wire={wire} />
          </Suspense>
          <span className="drag">Drag to orbit</span>
        </div>
        <div className="panel rv">
          <h2>The lesson-one gem, live in your browser</h2>
          <p className="muted">This is the shape you build in the first free lesson. Change it here; the code on the right updates with you.</p>
          <fieldset><legend>Facets</legend>
            {[0, 1, 2].map(d => <button key={d} aria-pressed={detail === d} onClick={() => setDetail(d)}>{[20, 80, 320][d]}</button>)}
          </fieldset>
          <fieldset><legend>Colour</legend>
            {Object.keys(COLOURS).map(c => <button key={c} aria-pressed={colour === c} onClick={() => setColour(c)}><i style={{ background: COLOURS[c] }} />{c}</button>)}
          </fieldset>
          <label className="range">Spin speed <input type="range" min="0" max="2" step="0.1" value={speed} onChange={e => setSpeed(+e.target.value)} /><output>{speed.toFixed(1)}</output></label>
          <label className="check"><input type="checkbox" checked={wire} onChange={e => setWire(e.target.checked)} /> Show wireframe</label>
          <pre aria-label="Code for the current gem"><code>{`<mesh>
  <icosahedronGeometry args={[1.25, ${detail}]} />
  <meshPhysicalMaterial
    color="${COLOURS[colour]}"
    transmission={${wire ? 0 : 0.55}} iridescence={1}
    wireframe={${wire}} />
</mesh>`}</code></pre>
        </div>
      </div>
    </section>
  );
}

function Modules() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mods" id="course">
      <div className="wrap">
        <div className="head rv"><h2>Six modules, from first shape to launch</h2><p className="muted">36 lessons · 6 hours 12 minutes · every lesson under 15 minutes</p></div>
        <ol className="list rv">
          {MODULES.map((m, i) => (
            <li key={m.t} className={open === i ? 'open' : undefined}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span className="no">0{i + 1}</span><b>{m.t}</b><span className="meta">{m.l} lessons · {m.m} min</span><span className="pm" aria-hidden="true">+</span>
              </button>
              <div className="body"><p>{m.d}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Pricing({ plan, setPlan }) {
  return (
    <section className="price" id="pricing">
      <div className="wrap">
        <h2 className="rv">Pricing</h2>
        <div className="plans">
          {PLANS.map(p => (
            <article key={p.id} className={'plan rv' + (p.hot ? ' hot' : '')}>
              {p.hot && <span className="tag">Most chosen</span>}
              <h3>{p.n}</h3><p className="amt">{p.p}</p>
              <ul>{p.f.map(f => <li key={f}>{f}</li>)}</ul>
              <a className={'btn ' + (p.hot ? 'hot' : 'ghost')} href="#join" onClick={() => setPlan(p.id)} aria-label={`Choose ${p.n}`}>{plan === p.id ? 'Selected' : 'Choose'}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Join({ plan, setPlan }) {
  const [f, setF] = useState({ name: '', email: '' }), [err, setErr] = useState(''), [done, setDone] = useState(null);
  const submit = e => {
    e.preventDefault();
    if (!f.name.trim()) return setErr('Please add your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return setErr('That email address looks incomplete.');
    setErr('');
    const ref = 'FC-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    const all = JSON.parse(localStorage.getItem('facet-signups') || '[]');
    all.push({ ref, ...f, plan, at: Date.now() }); localStorage.setItem('facet-signups', JSON.stringify(all));
    setDone({ ref, name: f.name.split(' ')[0], plan: PLANS.find(p => p.id === plan).n });
    setF({ name: '', email: '' });
  };
  return (
    <section className="join" id="join">
      <div className="wrap join-in">
        <div className="rv">
          <h2>Start with the free lesson</h2>
          <p className="muted">We send the lesson link and the gem project file straight away. Paid plans get a payment link by email; nothing is charged here.</p>
          <dl className="faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</dl>
        </div>
        <div className="card rv">
          {done ? (
            <div role="status">
              <h3>You're in, {done.name}.</h3>
              <p className="muted">Reference <b>{done.ref}</b> · {done.plan}. Check your inbox in the next few minutes.</p>
              <button className="btn ghost" onClick={() => setDone(null)}>Sign up someone else</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <label>Name<input value={f.name} onChange={e => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
              <label>Email<input type="email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} autoComplete="email" /></label>
              <label>Plan<select value={plan} onChange={e => setPlan(e.target.value)}>{PLANS.map(p => <option key={p.id} value={p.id}>{p.n} · {p.p}</option>)}</select></label>
              <p className="err" role="alert">{err}</p>
              <button className="btn hot full">{plan === 'free' ? 'Send me the free lesson' : 'Reserve my place'}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [plan, setPlan] = useState('free');
  const [solid, setSolid] = useState(false);
  useReveal();
  useEffect(() => { const s = () => setSolid(scrollY > 10); addEventListener('scroll', s, { passive: true }); return () => removeEventListener('scroll', s); }, []);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={'nav' + (solid ? ' solid' : '')}>
        <div className="wrap nav-in">
          <a className="logo" href="#top"><svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#16161d" /><path d="M16 5l10 7-4 13H10L6 12z" fill="none" stroke="#e23bff" strokeWidth="2.4" strokeLinejoin="round" /></svg>facet</a>
          <nav aria-label="Main"><a href="#play">Playground</a><a href="#course">Course</a><a href="#pricing">Pricing</a><a href="#join">FAQ</a></nav>
          <a className="contact" href="mailto:hello@facet.example">✉ Contact</a>
        </div>
      </header>
      <main id="main">
        <Hero />
        <Playground />
        <Modules />
        <Pricing plan={plan} setPlan={setPlan} />
        <Join plan={plan} setPlan={setPlan} />
      </main>
      <footer className="foot">
        <div className="wrap">
          <p><b>Facet</b> · Ancoats, Manchester · hello@facet.example</p>
          <p>Layout and gem image from <a href="https://www.figma.com/community/file/1309179616186676434" rel="noopener">“Website with 3D animation.”</a> by Marina Budarina, <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">CC BY 4.0</a>. Built by <a href="https://soheilsohrabi.com">Soheil Sohrabi</a>.</p>
        </div>
      </footer>
    </>
  );
}
