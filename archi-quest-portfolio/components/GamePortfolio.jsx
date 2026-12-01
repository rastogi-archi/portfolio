import { useEffect, useState } from 'react';
import Hero from './Hero';
import About from './About';
import Journey from './Journey';
import Education from './Education';
import TechStack from './TechStack';
import Projects from './Projects';
import Achievements from './Achievements';
import Contact from './Contact';
import Footer from './Footer';
import Whatsapp from './Whatsapp';
import './game.css';

const levels = [
  ['home', 'Spawn point', '⌂', Hero],
  ['about', 'Player profile', '♟', About],
  ['experience', 'Career quest', '⚑', Journey],
  ['education', 'Training academy', '▤', Education],
  ['tech-stack', 'Skill inventory', '⚙', TechStack],
  ['projects', 'Mission arena', '◇', Projects],
  ['achievements', 'Trophy vault', '★', Achievements],
  ['contact', 'Final checkpoint', '✉', Contact],
];
const key = 'archi-quest-v1';
const readProgress = () => { try { const v = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(v) ? [...new Set(v.filter(id => levels.some(l => l[0] === id)))] : []; } catch { return []; } };
const getLevel = () => Math.max(0, levels.findIndex(l => l[0] === window.location.hash.slice(1)));

export default function GamePortfolio() {
  const [active, setActive] = useState(getLevel);
  const [done, setDone] = useState(readProgress);
  const [notice, setNotice] = useState('');
  const [classic, setClassic] = useState(false);
  const [mobileMap, setMobileMap] = useState(false);
  const [id, name, , Scene] = levels[active];
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(done)); } catch {} }, [done]);
  useEffect(() => {
    const sync = () => { setActive(getLevel()); setMobileMap(false); };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const go = (n) => {
    if (n < 0 || n >= levels.length) return;
    setActive(n); setMobileMap(false);
    window.location.hash = levels[n][0];
    if (!classic) window.scrollTo({ top: 0, behavior: 'auto' });
  };
  const complete = () => {
    if (!done.includes(id)) { setDone(old => old.includes(id) ? old : [...old, id]); setNotice('+100 XP · Quest completed!'); }
    if (active < levels.length - 1) go(active + 1);
  };
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(''), 2800);
    return () => clearTimeout(t);
  }, [notice]);
  useEffect(() => {
    if (classic) return;
    const handler = e => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target?.closest?.('input, textarea, select, button, a, [contenteditable]')) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(active + (e.key === 'ArrowRight' ? 1 : -1)); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [active, classic]);
  return <div className="quest-shell">
    <header className="quest-hud">
      <a href="#home" className="quest-brand" onClick={() => go(0)}><span>▣</span> ARCHI<span className="quest-accent">.QUEST</span><small>PORTFOLIO RPG / V1</small></a>
      <div className="quest-score"><span>LVL {Math.min(8, done.length + 1)} · {done.length * 100} / 800 XP</span><progress max="8" value={done.length} aria-label="Quest completion" /></div>
      <button className="quest-btn" onClick={() => { setClassic(!classic); setMobileMap(false); }}> {classic ? 'Game mode' : 'Classic view'} </button>
    </header>
    <div className="quest-layout">
      {!classic && <aside className="quest-map"><button className="quest-map-toggle quest-btn" aria-expanded={mobileMap} onClick={() => setMobileMap(!mobileMap)}>World map · {active + 1}/8 ▾</button><nav aria-label="Quest map" className={mobileMap ? 'quest-nav open' : 'quest-nav'}><div className="quest-kicker">WORLD MAP / SELECT LEVEL</div>{levels.map(([slug, label, icon], i) => <button key={slug} className={'quest-node '+(active === i ? 'current' : '')} aria-current={active === i ? 'step' : undefined} onClick={() => go(i)}><span className="quest-node-icon">{icon}</span><span><small>LEVEL {String(i+1).padStart(2,'0')}</small>{label}</span><span className="quest-check">{done.includes(slug) ? '✓' : '·'}</span></button>)}<p className="quest-hint">← → to explore levels. All levels are unlocked.</p><button className="quest-reset" onClick={() => { setDone([]); setNotice('Progress reset'); }}>Reset progress</button></nav></aside>}
      <main className="quest-main">
        {classic ? levels.map(([slug, , , Component]) => <div id={slug} key={slug}><Component /></div>) : <>
          <div className="quest-stage-header"><div><div className="quest-kicker">CHAPTER {String(active+1).padStart(2,'0')} / 08</div><h2>{name}</h2></div><span className="quest-chip">{done.includes(id) ? '✓ CLEARED' : '+100 XP AVAILABLE'}</span></div>
          <div className="quest-scene" key={id} id={id}><Scene /></div>
          <div className="quest-actions"><button className="quest-btn" disabled={active === 0} onClick={() => go(active-1)}>← Previous</button><button className="quest-btn quest-primary" onClick={complete} disabled={active === 7 && done.includes(id)}>{done.includes(id) ? (active === 7 ? 'Checkpoint cleared' : 'Next level →') : (active === 7 ? 'Complete checkpoint +100 XP' : 'Complete quest +100 XP →')}</button></div>
          {done.length === levels.length && <div className="quest-win" role="status">★ CAMPAIGN COMPLETE · 800 XP earned! Thanks for exploring my portfolio. <a href="#contact">Get in touch →</a></div>}
        </>}
        <Footer />
      </main>
    </div>
    <Whatsapp />
    <div className="quest-toast" role="status" aria-live="polite">{notice && <span>{notice}</span>}</div>
  </div>;
}
