import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

// ─── STYLES ────────────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap');

:root {
  --bg: #0a0a0f;
  --bg2: #111118;
  --bg3: #181820;
  --text: #e8e6e1;
  --muted: #888882;
  --teal: #4ecdc4;
  --coral: #ff6b6b;
  --border: rgba(255,255,255,0.07);
  --serif: 'Instrument Serif', Georgia, serif;
  --sans: 'DM Sans', system-ui, sans-serif;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html { scroll-behavior: smooth; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--sans);
  font-size: 17px;
  line-height: 1.76;
  -webkit-font-smoothing: antialiased;
}

/* NAV */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 200;
  background: rgba(10,10,15,0.88);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  height: 54px;
  padding: 0 1rem;
  gap: 0;
}
.nav-btn {
  padding: 0.45rem 1rem;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--muted);
  background: none; border: none;
  cursor: pointer;
  transition: color 0.18s;
  font-family: var(--sans);
  white-space: nowrap;
}
.nav-btn:hover { color: var(--text); }
.nav-btn.active { color: var(--teal); }
@media (max-width: 600px) {
  .nav-btn { padding: 0.4rem 0.55rem; font-size: 0.66rem; }
}

/* LAYOUT */
.section {
  padding: 7rem 1.5rem;
}
.narrow {
  max-width: 680px;
  margin: 0 auto;
}
.wide {
  max-width: 920px;
  margin: 0 auto;
}

/* TYPOGRAPHY */
.section-label {
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 1.4rem;
}
h1 {
  font-family: var(--serif);
  font-size: clamp(2.4rem, 5.5vw, 4.2rem);
  font-weight: 400;
  line-height: 1.08;
  margin-bottom: 1.6rem;
  letter-spacing: -0.01em;
}
h2 {
  font-family: var(--serif);
  font-size: clamp(1.9rem, 3.8vw, 3rem);
  font-weight: 400;
  line-height: 1.15;
  margin-bottom: 1.5rem;
  letter-spacing: -0.01em;
}
p { margin-bottom: 1.35rem; }
em { font-style: italic; }
strong { font-weight: 600; }

.divider {
  height: 1px;
  background: var(--border);
  max-width: 920px;
  margin: 0 auto;
}

/* FADE IN */
.fade-in {
  opacity: 0;
  transform: translateY(22px);
  transition: opacity 0.65s ease, transform 0.65s ease;
}
.fade-in.visible {
  opacity: 1;
  transform: translateY(0);
}

/* HERO */
.hero {
  min-height: 100vh;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  text-align: center;
  padding: 7rem 1.5rem 5rem;
  position: relative;
}
.hero-subtitle {
  font-size: 1.05rem;
  color: var(--muted);
  max-width: 560px;
  line-height: 1.65;
  margin: 0 auto 1.5rem;
}
.hero-byline {
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 5rem;
}
.scroll-cue {
  position: absolute; bottom: 2.5rem; left: 50%;
  transform: translateX(-50%);
  display: flex; flex-direction: column; align-items: center; gap: 0.4rem;
  color: var(--muted);
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  animation: bob 2.2s ease-in-out infinite;
}
@keyframes bob {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(7px); }
}

/* CARDS */
.card {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 2rem 2rem;
  margin: 2.5rem 0;
}
.card-caption {
  font-size: 0.88rem;
  color: var(--muted);
  line-height: 1.6;
  margin-top: 1.25rem;
  margin-bottom: 0;
}

/* NAMING EXERCISE */
.ne-list {
  list-style: none;
  margin: 1.25rem 0 1rem;
  display: flex; flex-direction: column; gap: 0.5rem;
}
.ne-item {
  padding: 0.7rem 1rem;
  border-radius: 7px;
  font-size: 0.93rem;
  line-height: 1.5;
  transition: background 0.35s, border-color 0.35s;
  border: 1px solid var(--border);
  background: rgba(255,255,255,0.025);
}
.ne-item.clinical {
  background: rgba(78,205,196,0.06);
  border-color: rgba(78,205,196,0.25);
}
.ne-clinical-label {
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--teal);
  margin-bottom: 0.6rem;
}

/* BUTTONS */
.btn {
  display: inline-flex; align-items: center; gap: 0.45rem;
  padding: 0.55rem 1.35rem;
  border-radius: 999px;
  border: 1px solid var(--teal);
  background: transparent;
  color: var(--teal);
  font-size: 0.83rem;
  font-family: var(--sans);
  cursor: pointer;
  transition: background 0.18s;
  margin-top: 1.25rem;
}
.btn:hover { background: rgba(78,205,196,0.1); }
.btn-ghost {
  border-color: var(--border);
  color: var(--muted);
}
.btn-ghost:hover { background: rgba(255,255,255,0.04); color: var(--text); }

/* LOOP DIAGRAM */
.diagram-wrapper {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 2rem;
  align-items: start;
  margin: 2.5rem 0;
}
@media (max-width: 760px) {
  .diagram-wrapper { grid-template-columns: 1fr; }
}
.diagram-svg-wrap { flex-shrink: 0; }
.info-panel {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 1.5rem;
  min-height: 190px;
  display: flex; flex-direction: column; justify-content: center;
}
.info-panel-title {
  font-family: var(--serif);
  font-size: 1.25rem;
  font-weight: 400;
  color: var(--teal);
  margin-bottom: 0.7rem;
}
.info-panel-title.coral { color: var(--coral); }
.info-panel p {
  font-size: 0.88rem;
  line-height: 1.65;
  margin-bottom: 0;
}
.info-hint {
  color: var(--muted);
  font-size: 0.83rem;
  font-style: italic;
}

/* SVG LOOP ANIMATION */
@keyframes node-glow {
  0%, 100% { opacity: 0.45; r: 35; }
  50% { opacity: 0.9; r: 42; }
}

/* TOGGLE */
.toggle-row {
  display: flex; align-items: center; gap: 1rem;
  justify-content: center;
  margin-bottom: 2rem;
}
.toggle-lbl {
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
  transition: color 0.2s;
  cursor: pointer;
}
.toggle-lbl.on { color: var(--text); }
.toggle-track {
  width: 50px; height: 26px;
  background: rgba(255,255,255,0.1);
  border-radius: 999px;
  position: relative; cursor: pointer;
  border: none; padding: 0;
  transition: background 0.2s;
}
.toggle-track.on { background: rgba(78,205,196,0.3); }
.toggle-knob {
  position: absolute; top: 3px; left: 3px;
  width: 20px; height: 20px; border-radius: 50%;
  background: var(--muted);
  transition: left 0.2s, background 0.2s;
}
.toggle-track.on .toggle-knob { left: 27px; background: var(--teal); }

/* TWO LOOPS */
.two-loops-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin: 2.5rem 0;
}
@media (max-width: 760px) {
  .two-loops-grid { grid-template-columns: 1fr; }
}
.loop-box {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.5rem;
}
.loop-box-heading {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin-bottom: 0.4rem;
}
.loop-box-heading.t { color: var(--teal); }
.loop-box-heading.c { color: var(--coral); }
.loop-box-desc {
  font-size: 0.83rem;
  color: var(--muted);
  line-height: 1.55;
  margin-top: 1rem;
  margin-bottom: 0;
}

/* REFLECTION */
.refl-questions {
  margin: 1.5rem 0;
  display: flex; flex-direction: column; gap: 1.2rem;
}
.refl-q {
  font-family: var(--serif);
  font-style: italic;
  font-size: 1.05rem;
  padding-left: 1.1rem;
  border-left: 2px solid var(--teal);
  line-height: 1.45;
}

/* FOOTER */
.footer {
  border-top: 1px solid var(--border);
  padding: 4rem 1.5rem 3rem;
}
.footer-inner {
  max-width: 680px;
  margin: 0 auto;
}
.footer-meta {
  font-size: 0.79rem;
  color: var(--muted);
  margin-bottom: 1.5rem;
}
.refs-toggle {
  display: flex; align-items: center; gap: 0.45rem;
  background: none; border: none; cursor: pointer;
  color: var(--muted); font-size: 0.84rem;
  font-family: var(--sans);
  padding: 0;
  transition: color 0.18s;
}
.refs-toggle:hover { color: var(--text); }
.refs-list {
  list-style: none;
  margin-top: 1.1rem;
}
.refs-list li {
  font-size: 0.8rem;
  color: var(--muted);
  padding: 0.55rem 0;
  border-bottom: 1px solid var(--border);
  line-height: 1.5;
}
.refs-list li:last-child { border-bottom: none; }
`;

// ─── DATA ──────────────────────────────────────────────────────────────────────
const NAV = [
  { id: 's1', label: 'The Category' },
  { id: 's2', label: 'The Loop' },
  { id: 's3', label: 'ADHD × TikTok' },
  { id: 's4', label: 'The Algorithm' },
  { id: 's5', label: 'Conclusion' },
];

// Pentagon node positions (viewBox 0 0 400 400, center 200 195, radius 138)
const PENTA = [
  { id: 'classification', x: 200, y: 57 },
  { id: 'institutions',   x: 331, y: 152 },
  { id: 'knowledge',      x: 281, y: 307 },
  { id: 'experts',        x: 119, y: 307 },
  { id: 'people',         x: 69,  y: 152 },
];

const ABSTRACT_NODES = [
  {
    label: 'Classification',
    title: 'Classification',
    body: 'The category itself; a name that carves out a group. Names such as: "The mentally ill," "the obese," "the gifted," "ADHD." come from science, bureaucracy, or culture. The classification has to be articulable and recognizable, for people to be able to say "that\'s me" or "that\'s them."'
  },
  {
    label: 'Institutions',
    title: 'Institutions',
    body: 'The organizations that adopt and enforce the category. Clinics that diagnose. Schools that accommodate. Insurance companies that reimburse. Media outlets that publicize. Government agencies that count. Institutions give the classification material force, they turn a name into practices that have a real world impact.'
  },
  {
    label: 'Knowledge',
    title: 'Knowledge',
    body: 'The body of facts and assumptions that accumulates around the category. What causes it? How common is it? What\'s the prognosis? This includes both expert knowledge (peer-reviewed research) and popular knowledge (TikTok videos, internet theories).'
  },
  {
    label: 'Experts',
    title: 'Experts',
    body: 'The professionals who generate and apply the knowledge within institutions. Psychiatrists, psychologists, social workers, statisticians, geneticists. They serve as gatekeepers: they decide who fits the category. But they\'re also responsive to a variety of pressure from institutions demanding efficiency, or from people demanding recognition.'
  },
  {
    label: 'People',
    title: 'People',
    body: 'The individuals who get classified or who classify themselves. First, people encounter the category. Then, they recognize themselves in it. Next, they change their perspective: "I\'m not lazy, I just have ADHD." As a result, their behaviours change. Those changes alter who the category actually picks out in the world, which forces experts and institutions to revise.'
  },
];

const CONCRETE_NODES = [
  {
    label: 'Classification',
    title: 'Classification → DSM-5-TR + TikTok',
    body: 'The DSM-5-TR criteria for ADHD has specific symptom thresholds and duration requirements. But on TikTok, the classification gets detached from its clinical context. The 18 DSM criteria become a 30-second video: "If you do these five things, you might have ADHD."'
  },
  {
    label: 'Institutions',
    title: 'Institutions → Clinics, Platform, Telehealth',
    body: 'Clinics, schools, and insurance companies still matter. Now add: TikTok itself, telehealth ADHD services (which grew rapidly during the pandemic), and the FDA and DEA (issued a joint letter in 2023 expressing concern about adult ADHD diagnostic practice). The institutional address of ADHD has grown in the last 5 years.'
  },
  {
    label: 'Knowledge',
    title: 'Knowledge → Clinical vs. Platform',
    body: 'Two competing bodies of knowledge now coexist. Clinical knowledge (peer-reviewed research, diagnostic manuals) and platform knowledge (TikTok videos, comment sections, creator-driven narratives). Yeung et al. (2022) found that roughly half of popular #ADHD videos don\'t align with DSM criteria. Karasavva et al. (2025) found that 68.5% of inaccurate claims described experiences better characterized as "normal human experience."'
  },
  {
    label: 'Experts',
    title: 'Experts → Clinicians + Creators',
    body: 'Psychiatrists and psychologists are still the formal gatekeepers. But TikTok creators function as informal experts. They produce the content that introduces millions of viewers to the category. Some clinicians have described encountering patients who arrive with a self-diagnosis based entirely on TikTok content, presenting two visions of what ADHD is.'
  },
  {
    label: 'People',
    title: 'Creators → Viewers → Self-Diagnosis',
    body: 'Viewers watch ADHD content. They recognize themselves in the symptoms (which, by design, are broad enough to resonate widely). They begin to identify as having ADHD, adopt the label without a formal diagnosis. Karasavva et al. (2025) found that among undergraduates, the self-diagnosed group watched significantly more #ADHD content than both formally diagnosed and non-ADHD groups. Their content production keeps the cycle going.'
  },
];

// Hexagon node positions for the algorithmic loop (6 nodes, viewBox 0 0 400 420)
const HEXA = [
  { id: 'classification', x: 200, y: 65  },
  { id: 'institutions',   x: 315, y: 132 },
  { id: 'knowledge',      x: 315, y: 268 },
  { id: 'algorithm',      x: 200, y: 335 },
  { id: 'people',         x: 85,  y: 268 },
  { id: 'experts',        x: 85,  y: 132 },
];

const HEXA_LABELS = ['Classification','Institutions','Knowledge','Algorithm','People','Experts'];

// Pentagon positions for the traditional loop (5 nodes, no Algorithm)
const TRAD_PENTA = [
  { id: 'classification', x: 200, y: 65  },
  { id: 'institutions',   x: 325, y: 160 },
  { id: 'knowledge',      x: 278, y: 320 },
  { id: 'people',         x: 122, y: 320 },
  { id: 'experts',        x: 75,  y: 160 },
];
const TRAD_LABELS = ['Classification','Institutions','Knowledge','People','Experts'];

const BEHAVIORS = [
  'You reread the same paragraph three times without absorbing it.',
  'You start a task, get sidetracked, and forget what you were doing.',
  'You hyperfocus on something interesting and lose track of hours.',
  'You fidget during meetings or lectures.',
  'You feel restless when you have to sit still for a long time.',
  'You often misplace your keys or wallet.',
];

// ─── COMPONENTS ────────────────────────────────────────────────────────────────

function useFadeIn() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function FadeSection({ children, className = '' }) {
  const ref = useFadeIn();
  return <div ref={ref} className={`fade-in ${className}`}>{children}</div>;
}

// ─── NAMING EXERCISE ───────────────────────────────────────────────────────────
function NamingExercise() {
  const [step, setStep] = useState(1);
  return (
    <div className="card">
      {step === 1 && (
        <>
          <ul className="ne-list">
            {BEHAVIORS.map((b, i) => <li key={i} className="ne-item">{b}</li>)}
          </ul>
          <p className="card-caption">
            These are things most people experience sometimes. Now click to see what happens when we categorize it.
          </p>
          <button className="btn" onClick={() => setStep(2)}>
            Categorize <ChevronRight size={14} />
          </button>
        </>
      )}
      {step === 2 && (
        <>
          <div className="ne-clinical-label">Symptoms of ADHD (DSM-5-TR)</div>
          <ul className="ne-list">
            {BEHAVIORS.map((b, i) => <li key={i} className="ne-item clinical">{b}</li>)}
          </ul>
          <p className="card-caption">
            Notice what changed. Once these ordinary experiences get a clinical name, they become symptoms. A potential reason to seek diagnosis. The actual behaviours never changed, but your relationship to them did.
          </p>
          <button className="btn" onClick={() => setStep(3)}>
            What does this mean? <ChevronRight size={14} />
          </button>
        </>
      )}
      {step === 3 && (
        <>
          <p style={{ fontFamily: 'var(--serif)', fontSize: '1.1rem', marginBottom: '1rem', lineHeight: 1.55 }}>
            This is what Hacking means by dynamic nominalism.
          </p>
          <p className="card-caption">
            Once a category describes a topic, it reorganizes how people interact with ourselves. Framing the list as symptoms did not change anything about the list, yet the list cohered into a story once it was categorized.
          </p>
          <button className="btn btn-ghost" onClick={() => setStep(1)}>
            Start over
          </button>
        </>
      )}
    </div>
  );
}

// ─── LOOP DIAGRAM (PENTAGON, 5 nodes) ─────────────────────────────────────────
function buildPentaPath(pts) {
  return pts.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ') + ' Z';
}

function LoopDiagram({ nodes, accentColor = '#4ecdc4', pulseSpeed = '5s' }) {
  const [active, setActive] = useState(null);
  const activeNode = active !== null ? nodes[active] : null;
  const pathD = buildPentaPath(PENTA);

  function nodeLabel(label) {
    if (label.length <= 10) return [label];
    const mid = Math.ceil(label.length / 2);
    let split = label.indexOf(' ', mid - 3);
    if (split === -1) split = mid;
    return [label.slice(0, split), label.slice(split).trim()];
  }

  return (
    <div className="diagram-wrapper">
      <div className="diagram-svg-wrap">
        <svg
          viewBox="0 0 400 370"
          style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}
          role="img"
          aria-label="The Looping Effect diagram"
        >
          <defs>
            <marker id={`arr-${accentColor.replace('#','')}`} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <polygon points="0 0, 7 3.5, 0 7" fill={accentColor} opacity="0.6" />
            </marker>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {/* Edges */}
          {PENTA.map((p, i) => {
            const next = PENTA[(i + 1) % PENTA.length];
            const dx = next.x - p.x, dy = next.y - p.y;
            const len = Math.sqrt(dx*dx + dy*dy);
            const ux = dx/len, uy = dy/len;
            const r = 34;
            const x1 = p.x + ux*r, y1 = p.y + uy*r;
            const x2 = next.x - ux*(r+6), y2 = next.y - uy*(r+6);
            return (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                stroke={accentColor} strokeOpacity="0.35" strokeWidth="1.5"
                markerEnd={`url(#arr-${accentColor.replace('#','')})`}
              />
            );
          })}

          {/* Animated pulse dot */}
          <circle r="5" fill={accentColor} opacity="0.85" filter="url(#glow)">
            <animateMotion dur={pulseSpeed} repeatCount="indefinite" calcMode="linear">
              <mpath href="#penta-path" />
            </animateMotion>
          </circle>
          <path id="penta-path" d={pathD} fill="none" stroke="none" />

          {/* Nodes */}
          {PENTA.map((p, i) => {
            const lines = nodeLabel(nodes[i].label);
            const isActive = active === i;
            return (
              <g key={i} onClick={() => setActive(active === i ? null : i)} style={{ cursor: 'pointer' }}>
                {isActive && (
                  <circle cx={p.x} cy={p.y} r={44} fill={accentColor} opacity="0.12" />
                )}
                <circle
                  cx={p.x} cy={p.y} r={34}
                  fill={isActive ? `${accentColor}22` : 'rgba(255,255,255,0.04)'}
                  stroke={isActive ? accentColor : 'rgba(255,255,255,0.15)'}
                  strokeWidth={isActive ? 1.5 : 1}
                  style={{ transition: 'all 0.25s' }}
                />
                {lines.map((line, li) => (
                  <text
                    key={li}
                    x={p.x} y={p.y + (lines.length === 1 ? 4 : li * 12 - 3)}
                    textAnchor="middle"
                    fill={isActive ? accentColor : 'rgba(232,230,225,0.75)'}
                    fontSize="9.5"
                    fontFamily="DM Sans, sans-serif"
                    fontWeight="500"
                    style={{ transition: 'fill 0.25s', pointerEvents: 'none', letterSpacing: '0.02em' }}
                  >
                    {line}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="info-panel">
        {activeNode ? (
          <>
            <div className="info-panel-title" style={{ color: accentColor }}>{activeNode.title}</div>
            <p>{activeNode.body}</p>
          </>
        ) : (
          <p className="info-hint">Click any node to explore that element of the loop.</p>
        )}
      </div>
    </div>
  );
}

// ─── HEXAGON LOOP DIAGRAM (6 nodes, for Section 4 right side) ─────────────────
function HexLoop({ accentColor = '#4ecdc4', pulseSpeed = '2s', label, desc }) {
  const hexPath = HEXA.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ') + ' Z';
  const markerId = `arr-hex-${accentColor.replace('#','')}`;

  function nodeLabel(lbl) {
    if (lbl.length <= 10) return [lbl];
    return [lbl.slice(0, Math.ceil(lbl.length/2)), lbl.slice(Math.ceil(lbl.length/2))];
  }

  return (
    <div className="loop-box">
      <div className={`loop-box-heading ${accentColor === '#4ecdc4' ? 't' : 'c'}`}>{label}</div>
      <svg viewBox="0 0 400 410" style={{ width: '100%', maxWidth: 340, display: 'block', margin: '0 auto' }}>
        <defs>
          <marker id={markerId} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <polygon points="0 0, 7 3.5, 0 7" fill={accentColor} opacity="0.6" />
          </marker>
          <filter id={`glow-${accentColor.replace('#','')}`}>
            <feGaussianBlur stdDeviation="3" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Edges */}
        {HEXA.map((p, i) => {
          const next = HEXA[(i + 1) % HEXA.length];
          const dx = next.x - p.x, dy = next.y - p.y;
          const len = Math.sqrt(dx*dx + dy*dy);
          const ux = dx/len, uy = dy/len;
          const r = 30;
          const x1 = p.x + ux*r, y1 = p.y + uy*r;
          const x2 = next.x - ux*(r+5), y2 = next.y - uy*(r+5);
          const isAlgoEdge = i === 3 || i === 2;
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={isAlgoEdge && accentColor === '#ff6b6b' ? '#ff6b6b' : accentColor}
              strokeOpacity={isAlgoEdge && accentColor === '#ff6b6b' ? 0.6 : 0.35}
              strokeWidth={isAlgoEdge && accentColor === '#ff6b6b' ? 2.5 : 1.5}
              markerEnd={`url(#${markerId})`}
            />
          );
        })}

        {/* Pulse dot */}
        <path id={`hex-path-${accentColor.replace('#','')}`} d={hexPath} fill="none" stroke="none"/>
        <circle r="4.5" fill={accentColor} opacity="0.9" filter={`url(#glow-${accentColor.replace('#','')})`}>
          <animateMotion dur={pulseSpeed} repeatCount="indefinite" calcMode="linear">
            <mpath href={`#hex-path-${accentColor.replace('#','')}`} />
          </animateMotion>
        </circle>

        {/* Nodes */}
        {HEXA.map((p, i) => {
          const lbl = HEXA_LABELS[i];
          const isAlgo = lbl === 'Algorithm';
          const c = isAlgo && accentColor === '#ff6b6b' ? '#ff6b6b' : accentColor;
          const lines = nodeLabel(lbl);
          return (
            <g key={i}>
              {isAlgo && accentColor === '#ff6b6b' && (
                <circle cx={p.x} cy={p.y} r={38} fill={`${c}18`} />
              )}
              <circle cx={p.x} cy={p.y} r={30}
                fill={isAlgo && accentColor === '#ff6b6b' ? `${c}20` : 'rgba(255,255,255,0.04)'}
                stroke={isAlgo && accentColor === '#ff6b6b' ? c : 'rgba(255,255,255,0.15)'}
                strokeWidth={isAlgo && accentColor === '#ff6b6b' ? 1.5 : 1}
              />
              {lines.map((line, li) => (
                <text key={li} x={p.x} y={p.y + (lines.length === 1 ? 4 : li*11 - 2)}
                  textAnchor="middle"
                  fill={isAlgo && accentColor === '#ff6b6b' ? c : 'rgba(232,230,225,0.7)'}
                  fontSize="8.5" fontFamily="DM Sans, sans-serif" fontWeight="500"
                  style={{ pointerEvents: 'none', letterSpacing: '0.02em' }}
                >
                  {line}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
      <p className="loop-box-desc">{desc}</p>
    </div>
  );
}

// ─── TRADITIONAL PENTAGON LOOP (5 nodes, no Algorithm, for Section 4 left) ───
function TradLoop({ accentColor = '#4ecdc4', pulseSpeed = '5s', label, desc }) {
  const tradPath = TRAD_PENTA.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ') + ' Z';
  const markerId = `arr-trad-${accentColor.replace('#','')}`;

  function nodeLabel(lbl) {
    if (lbl.length <= 10) return [lbl];
    return [lbl.slice(0, Math.ceil(lbl.length/2)), lbl.slice(Math.ceil(lbl.length/2))];
  }

  return (
    <div className="loop-box">
      <div className="loop-box-heading t">{label}</div>
      <svg viewBox="0 0 400 400" style={{ width: '100%', maxWidth: 340, display: 'block', margin: '0 auto' }}>
        <defs>
          <marker id={markerId} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <polygon points="0 0, 7 3.5, 0 7" fill={accentColor} opacity="0.6" />
          </marker>
          <filter id={`glow-trad`}>
            <feGaussianBlur stdDeviation="3" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Edges */}
        {TRAD_PENTA.map((p, i) => {
          const next = TRAD_PENTA[(i + 1) % TRAD_PENTA.length];
          const dx = next.x - p.x, dy = next.y - p.y;
          const len = Math.sqrt(dx*dx + dy*dy);
          const ux = dx/len, uy = dy/len;
          const r = 30;
          const x1 = p.x + ux*r, y1 = p.y + uy*r;
          const x2 = next.x - ux*(r+5), y2 = next.y - uy*(r+5);
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={accentColor}
              strokeOpacity={0.35}
              strokeWidth={1.5}
              markerEnd={`url(#${markerId})`}
            />
          );
        })}

        {/* Pulse dot */}
        <path id="trad-path" d={tradPath} fill="none" stroke="none"/>
        <circle r="4.5" fill={accentColor} opacity="0.9" filter="url(#glow-trad)">
          <animateMotion dur={pulseSpeed} repeatCount="indefinite" calcMode="linear">
            <mpath href="#trad-path" />
          </animateMotion>
        </circle>

        {/* Nodes */}
        {TRAD_PENTA.map((p, i) => {
          const lbl = TRAD_LABELS[i];
          const lines = nodeLabel(lbl);
          return (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={30}
                fill="rgba(255,255,255,0.04)"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth={1}
              />
              {lines.map((line, li) => (
                <text key={li} x={p.x} y={p.y + (lines.length === 1 ? 4 : li*11 - 2)}
                  textAnchor="middle"
                  fill="rgba(232,230,225,0.7)"
                  fontSize="8.5" fontFamily="DM Sans, sans-serif" fontWeight="500"
                  style={{ pointerEvents: 'none', letterSpacing: '0.02em' }}
                >
                  {line}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
      <p className="loop-box-desc">{desc}</p>
    </div>
  );
}

// ─── SPOT THE LOOP EXERCISE ────────────────────────────────────────────────────
const SPOT_SCENARIOS = [
  {
    scenario: 'A user watches one video about ADHD and focus tips. Over the next week, TikTok serves them 40 more videos about ADHD symptoms.',
    answer: 'Algorithm',
    explanation: 'The recommendation system identifies engagement and constructs a feed that deepens identification with the category.',
  },
  {
    scenario: 'After a month of ADHD content on her feed, a college student books a telehealth appointment.',
    answer: 'People',
    explanation: 'Self-understanding shifts after encountering the category. Behavior changes accordingly.',
  },
  {
    scenario: 'Psychiatrists notice that new adult patients are arriving with symptom descriptions that match TikTok content more closely than clinical profiles. The APA opens a review of whether diagnostic criteria need updating.',
    answer: 'Classification',
    explanation: 'The changed people and the algorithm\'s influence push back on the category itself, completing the loop.',
  },
];

function SpotTheLoop() {
  const [revealed, setRevealed] = useState({});
  return (
    <div className="card">
      <h3 style={{ fontFamily: 'var(--serif)', fontWeight: 400, marginBottom: '0.5rem', fontSize: '1.3rem' }}>
        Spot the loop.
      </h3>
      <p className="card-caption" style={{ marginTop: 0, marginBottom: '1.5rem' }}>
        Each scenario below describes one element of the algorithmic loop in action. Which element is it?
      </p>
      {SPOT_SCENARIOS.map((s, i) => (
        <div key={i} style={{
          padding: '1rem 1.2rem',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          marginBottom: i < SPOT_SCENARIOS.length - 1 ? '0.75rem' : 0,
          background: revealed[i] ? 'rgba(78,205,196,0.04)' : 'rgba(255,255,255,0.015)',
          transition: 'background 0.3s',
        }}>
          <p style={{ fontSize: '0.9rem', lineHeight: 1.6, marginBottom: revealed[i] ? '0.75rem' : '0.5rem' }}>
            {s.scenario}
          </p>
          {revealed[i] ? (
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.7rem' }}>
              <span style={{
                display: 'inline-block',
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--teal)',
                marginBottom: '0.35rem',
              }}>{s.answer}</span>
              <p style={{ fontSize: '0.83rem', color: 'var(--muted)', lineHeight: 1.55, marginBottom: 0 }}>
                {s.explanation}
              </p>
            </div>
          ) : (
            <button
              className="btn"
              style={{ marginTop: '0.25rem', fontSize: '0.78rem', padding: '0.4rem 1rem' }}
              onClick={() => setRevealed(r => ({ ...r, [i]: true }))}
            >
              Reveal <ChevronRight size={12} />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [activeNav, setActiveNav] = useState('');
  const [s3Mode, setS3Mode] = useState(false); // false = abstract, true = concrete
  const [refsOpen, setRefsOpen] = useState(false);

  // Nav highlighting via IntersectionObserver
  useEffect(() => {
    const sections = NAV.map(n => document.getElementById(n.id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  function scrollTo(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const s3Nodes = s3Mode ? CONCRETE_NODES : ABSTRACT_NODES;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* NAV */}
      <nav className="nav">
        {NAV.map(n => (
          <button
            key={n.id}
            className={`nav-btn${activeNav === n.id ? ' active' : ''}`}
            onClick={() => scrollTo(n.id)}
          >
            {n.label}
          </button>
        ))}
      </nav>

      {/* HERO */}
      <section className="hero">
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <p className="section-label" style={{ textAlign: 'center', marginBottom: '2rem' }}>
            SOCI 210 — Science, Technology, and Social Conflict
          </p>
          <h1>How TikTok Makes New Kinds of People</h1>
          <p className="hero-subtitle">
            An interactive guide to classification and the feedback loops
            that connect them which get accelerated by algorithms.
          </p>
          <p className="hero-byline">A SOCI 210 project on Ian Hacking's looping effect</p>
        </div>
        <div className="scroll-cue">
          <span>Scroll to begin</span>
          <ChevronDown size={16} />
        </div>
      </section>

      <div className="divider" />

      {/* ── SECTION 1: THE CATEGORY ── */}
      <section id="s1" className="section">
        <div className="narrow">
          <FadeSection>
            <p className="section-label">01 — The Category</p>
            <h2>What Is a Category?</h2>
            <p>
              Imagine you're in a room full of people. Someone walks in and announces: "Everyone who procrastinates regularly, struggles to focus, and often loses track of time, raise your hand." A handful of people raise their hands. They start talking. They compare notes. They form a group chat. Three months later, they have a name for themselves and a theory about why they're different from the people who stayed seated.
            </p>
            <p>
              Were those people a "kind" before someone called them out? Or did the act of naming and grouping actually <em>create</em> something new?
            </p>
            <p>
              This is the starting point behind Ian Hacking's concept of <em>dynamic nominalism</em>. The original form of Nominalism believes there are no natural "kinds" floating around waiting to be discovered. We impose order on the world through language.
            </p>
            <p>
              Hacking agrees, but adds a twist. He says the naming process isn't static. When you classify people, the people you've classified <em>change</em>. They become aware of the category. They start to inhabit it. They modify their behavior, their self-understanding, their relationships. And those changes, in turn, force the category itself to shift.
            </p>
            <p>
              He calls this "making up people." Not fabricating them from nothing, but bringing into existence new ways of being a person that weren't available before the category existed.
            </p>

          </FadeSection>
        </div>

        <div className="wide">
          <FadeSection>
            <NamingExercise />
          </FadeSection>
        </div>
      </section>

      <div className="divider" />

      {/* ── SECTION 2: THE LOOP ── */}
      <section id="s2" className="section">
        <div className="narrow">
          <FadeSection>
            <p className="section-label">02 — The Loop</p>
            <h2>The Looping Effect</h2>
            <p>
              In a 2007 lecture called "Kinds of People: Moving Targets," Hacking laid out five elements that interact whenever science or institutions classify human beings (Hacking, 2007). Click each node in the diagram below to explore each element.
            </p>
          </FadeSection>
        </div>

        <div className="wide">
          <FadeSection>
            <LoopDiagram nodes={ABSTRACT_NODES} accentColor="#4ecdc4" pulseSpeed="5s" />
          </FadeSection>
        </div>

        <div className="narrow">
          <FadeSection>

            <p>
              This is why Hacking titled his lecture "Moving Targets." The human sciences are aiming at something that shifts <em>because</em> they're aiming at it. The classification changes the people, and the changed people change the classification. The loop runs continuously.
            </p>
            <p>
              This feedback is unique to human classification. A quark doesn't change because a physicist labels it. But a person who gets labeled "ADHD" can internalize that label and start behaving differently. Hacking calls human categories "interactive kinds" because the people inside them react to being classified, which is what keeps the loop running.
            </p>
            <p>
              Hacking's clearest example is multiple personality disorder. In the early 1970s it was a rare diagnosis with a handful of known cases. By the late 1980s, after a wave of clinical interest and media coverage, thousands of patients had been diagnosed and the average patient reported seventeen distinct personalities. The classification shaped how people experienced their own distress. By 1994 the DSM renamed it entirely to Dissociative Identity Disorder. The category had changed the people, and the people had changed the category.
            </p>

          </FadeSection>
        </div>
      </section>

      <div className="divider" />

      {/* ── SECTION 3: ADHD × TIKTOK ── */}
      <section id="s3" className="section">
        <div className="narrow">
          <FadeSection>
            <p className="section-label">03 — The Case Study</p>
            <h2>ADHD × TikTok</h2>
            <p>
              The hashtag #ADHD has accumulated tens of billions of views on TikTok. Cross-sectional studies by Yeung, Ng, and Abi-Jaoude (2022) and Karasavva et al. (2025) found that roughly half of the most popular ADHD videos on the platform contain misleading information, turning ordinary experiences like procrastination, fidgeting, and losing focus into clinical symptoms. Meanwhile, U.S. adult ADHD diagnosis rates have surged: a CDC report by Staley et al. (2024) estimated that about 15.5 million American adults now have an ADHD diagnosis, and roughly half were diagnosed as adults. A 2024 national survey by Physician's Weekly found that approximately one in four U.S. adults now suspect they have ADHD, far above the estimated clinical prevalence of about 6%.
            </p>
            <p>
              These trends have multiple drivers to attribute potential growth to: broader DSM-5 criteria, destigmatization, the pandemic's disruption of routines. The TikTok pipeline is a newer and distinctly visible one, and it maps onto Hacking's five elements.
            </p>
          </FadeSection>
        </div>

        <div className="wide">
          <FadeSection>
            <div className="toggle-row">
              <span className={`toggle-lbl${!s3Mode ? ' on' : ''}`} onClick={() => setS3Mode(false)}>Abstract</span>
              <button className={`toggle-track${s3Mode ? ' on' : ''}`} onClick={() => setS3Mode(v => !v)} aria-label="Toggle view">
                <div className="toggle-knob" />
              </button>
              <span className={`toggle-lbl${s3Mode ? ' on' : ''}`} onClick={() => setS3Mode(true)}>ADHD / TikTok</span>
            </div>
            <LoopDiagram nodes={s3Nodes} accentColor="#4ecdc4" pulseSpeed="5s" />
          </FadeSection>
        </div>

        <div className="narrow">
          <FadeSection>
            <p>
              The classification gets simplified for the platform. Platform "knowledge" displaces or supplements clinical knowledge. Informal experts multiply. More people enter the category. The category expands culturally. And the cycle continues.
            </p>
            <p>
              Hacking imagined the loop operating through human-scale institutions: clinics, schools, bureaucracies, expert communities. The feedback took years or decades to unfold. Multiple personality disorder took fifteen years to go from a handful of cases to a cultural phenomenon. The ADHD-TikTok loop moves in months.
            </p>
          </FadeSection>
        </div>
      </section>

      <div className="divider" />

      {/* ── SECTION 4: THE ALGORITHM INTERVENTION ── */}
      <section id="s4" className="section">
        <div className="narrow">
          <FadeSection>
            <p className="section-label">04 — The Algorithm</p>
            <h2>The Algorithm Intervention</h2>
            <p>
              TikTok's "For You" page is the most aggressive personalization engine of any major social media platform. It learns from every signal. What you watch, how long you watch it, what you skip, what you like, what you share. It converges rapidly on content that maximizes your engagement.
            </p>
            <p>
              This is not what Hacking was describing. His loop ran through clinics, textbooks, and professional communities. TikTok introduces something structurally different: a system that identifies who is statistically likely to engage with ADHD content and builds a feed around that prediction. To make sense of this, we need a different framework.
            </p>
            <p>
              The sociologist Akos Rona-Tas, in "Predicting the Future: Art and Algorithms" (Rona-Tas, 2020), argues that predictive algorithms help constitute reality. Algorithms project the past onto the future. They use historical data to predict what you'll do next, and then they arrange your environment to make that prediction come true. The prediction becomes self-fulfilling.
            </p>
          </FadeSection>
        </div>

        <div className="wide">
          <FadeSection>
            <div className="two-loops-grid">
              <TradLoop
                accentColor="#4ecdc4"
                pulseSpeed="5s"
                label="The Traditional Loop (Hacking)"
                desc="Speed: Years to decades. Medium: Clinical encounters, academic publications, media coverage. Agency: People are aware of the classification and consciously respond to it."
              />
              <HexLoop
                accentColor="#ff6b6b"
                pulseSpeed="1.8s"
                label="The Algorithmic Loop (Hacking + Rona-Tas)"
                desc="Speed: Days to weeks. Medium: Algorithmic recommendation, personalized feeds. Agency: People may not be aware the algorithm is shaping their exposure. The prediction is invisible."
              />
            </div>
          </FadeSection>
        </div>

        <div className="narrow">
          <FadeSection>
            <p>
              There are three structural differences between Hacking's traditional loop and the algorithmic version.
            </p>
            <p>
              <em>Opacity.</em> Hacking's experts operate through published criteria and visible institutional processes. The TikTok algorithm is a black box. Users don't know why they're seeing ADHD content. They experience it as organic discovery rather than as a targeted classification.
            </p>
            <p>
              <em>Scale.</em> A psychiatrist diagnoses patients one at a time. An algorithm classifies millions of users simultaneously. The traditional loop operated at the level of clinical encounters. The algorithmic loop operates at population scale.
            </p>
            <p>
              <em>Deliberation.</em> In Hacking's framework, experts are aware that their classifications are interventions. The algorithm has no deliberative capacity. It optimizes for engagement. If ADHD content drives engagement, it serves ADHD content, regardless of whether the content is clinically accurate or whether the viewer actually has ADHD.
            </p>
            <p>
              Algorithmic prediction systems treat the future as a continuation of the past (Rona-Tas, 2020). They cannot accommodate the possibility that their own predictions are changing the reality they claim to measure. The algorithm sees a user engaging with ADHD content and predicts more engagement.
            </p>
          </FadeSection>
        </div>
      </section>

      <div className="divider" />

      {/* ── SECTION 5: CONCLUSION ── */}
      <section id="s5" className="section">
        <div className="narrow">
          <FadeSection>
            <p className="section-label">05 — Conclusion</p>
            <h2>Conclusion</h2>
            <p>
              Before TikTok, ADHD was a way of being a person primarily mediated by clinical institutions: you went to a doctor, you got tested, you received a diagnosis (or you didn't). After TikTok, ADHD is also a way of being a person mediated by an algorithm: you scroll your feed, you encounter ADHD content, you recognize yourself in it, you adopt the identity and the algorithm tightens around that identification.
            </p>
            <p>
              Whether this is good or bad depends on where you look. There are some genuine benefits: social media ADHD content reduces stigma and builds community. Many adults who discovered ADHD through TikTok went on to receive formal diagnoses and appropriate treatment. Hacking himself identified "Reclaim our identity!" as one of the engines of making up people (Hacking, 2007) and ADHD TikTok is, in part, a reclamation project.
            </p>
            <p>
              However, it has caused concept creep (the gradual expansion of "ADHD" to cover ordinary human experiences), the spread of misinformation (Yeung et al., 2022; Karasavva et al., 2025), and a self-fulfilling dynamic where the algorithm actively recruits people into identification with it (Rona-Tas, 2020).
            </p>
            <p>
              Hacking built his framework in a world where the looping effect was slow enough for institutions to notice and adjust. The loop had friction, and that friction created space for reflection. What Rona-Tas helps us see is that algorithmic platforms have removed that friction. The loop still runs through classification, institutions, knowledge, experts, and people but it now runs through infrastructure that optimizes for engagement, not accuracy, and that operates faster than any institutional check can respond. The question going forward isn't whether categories shape people. The question is what happens when the most powerful engine of that shaping has no capacity to reflect on what it's doing.
            </p>
          </FadeSection>

          <FadeSection>
            <SpotTheLoop />
          </FadeSection>
        </div>
      </section>
      <footer className="footer">
        <div className="footer-inner">
          <p className="footer-meta">
            Built for SOCI 210: Science, Technology, and Social Conflict — USC, 2026
          </p>
          <button className="refs-toggle" onClick={() => setRefsOpen(v => !v)}>
            <ChevronRight size={14} style={{ transform: refsOpen ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }} />
            References
          </button>
          {refsOpen && (
            <ul className="refs-list">
              <li>Hacking, Ian. "Making Up People." In <em>Reconstructing Individualism</em>, edited by Thomas Heller et al. Stanford University Press, 1986.</li>
              <li>Hacking, Ian. "The Looping Effects of Human Kinds." In <em>Causal Cognition: An Interdisciplinary Debate</em>, edited by Dan Sperber, David Premack, and Ann James Premack. Oxford University Press, 1995.</li>
              <li>Hacking, Ian. "Kinds of People: Moving Targets." <em>Proceedings of the British Academy</em> 151 (2007): 285–318.</li>
              <li>Rona-Tas, Akos. "Predicting the Future: Art and Algorithms." <em>Socio-Economic Review</em> 18, no. 3 (2020): 893–911.</li>
              <li>Yeung, Anthony, Enoch Ng, and Elia Abi-Jaoude. "TikTok and Attention-Deficit/Hyperactivity Disorder: A Cross-Sectional Study of Social Media Content Quality." <em>Canadian Journal of Psychiatry</em> 67, no. 12 (2022): 899–906.</li>
              <li>Karasavva, Vasileia, et al. "A Double-Edged Hashtag: Evaluation of #ADHD-Related TikTok Content and Its Associations with Perceptions of ADHD." <em>PLOS ONE</em> 20, no. 3 (2025): e0319335.</li>
              <li>Staley, Melissa J., et al. "Attention-Deficit/Hyperactivity Disorder Diagnosis in Adults — National Center for Health Statistics Rapid Surveys System, October–November 2023." <em>MMWR Morbidity and Mortality Weekly Report</em> 73 (2024): 890–895.</li>
              <li>"1 in 4 Adults Think They Have Undiagnosed ADHD." <em>Physician's Weekly</em>, 2024.</li>
            </ul>
          )}
        </div>
      </footer>
    </>
  );
}
