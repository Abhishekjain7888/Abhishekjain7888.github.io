import { useEffect, useReducer, useRef, useState } from 'react';
import { apps, appById, resolveAppTarget, searchApps } from './data/apps.js';
import profile from './data/profile.js';
import { wallpapers, defaultWallpaper } from './data/wallpapers.js';
import { initialWindow, windowReducer } from './state/windows.js';
import Window from './components/Window.jsx';
import { Icon, AppIcon } from './components/Icon.jsx';
import { Welcome, About, Terminal } from './components/PortfolioApps.jsx';
import Learning from './components/Learning.jsx';
import Contact from './components/Contact.jsx';
import DesktopClock, { MenuClock } from './components/DesktopClock.jsx';

const getViewport = () => ({ width: window.innerWidth, height: window.innerHeight });
function Wallpaper({ selected }) {
  const wallpaper = wallpapers.find(item => item.id === selected);
  if (wallpaper?.image) return <div className="desktop-wallpaper desktop-wallpaper-image" aria-hidden="true"><img className="wallpaper-image" src={wallpaper.image} width="3840" height="2160" alt="" fetchPriority="high" /></div>;
  return <div className="desktop-wallpaper" aria-hidden="true"><div className="wallpaper-glow" /><svg className="ribbon-art" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="var(--ribbon-light)" /><stop offset="42%" stopColor="var(--ribbon-mid)" /><stop offset="72%" stopColor="var(--ribbon-dark)" /><stop offset="100%" stopColor="var(--ribbon-light)" /></linearGradient><linearGradient id="edge"><stop stopColor="var(--ribbon-light)" stopOpacity=".05" /><stop offset=".6" stopColor="var(--ribbon-light)" stopOpacity=".7" /><stop offset="1" stopColor="var(--ribbon-light)" stopOpacity="0" /></linearGradient></defs><g fill="none"><path className="ribbon-wide" d="M-300 1140C70 540 540 1260 860 710S1140 200 1820 350" stroke="url(#ribbon)" strokeWidth="240" /><path d="M-280 1000C130 410 600 1120 840 625S1190 130 1800 270" stroke="url(#edge)" strokeWidth="2" /><path d="M-240 1260C180 660 650 1380 940 810S1280 270 1830 440" stroke="url(#edge)" strokeWidth="3" /></g></svg><div className="wallpaper-grain" /></div>;
}
function Launcher({ open, show, close }) {
  const dialog = useRef(null);
  const input = useRef(null);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const results = useRef(null);
  const filtered = searchApps(query);
  useEffect(() => {
    if (show) { setQuery(''); setSelected(0); dialog.current.showModal(); input.current.focus(); }
    else if (dialog.current.open) dialog.current.close();
  }, [show]);
  useEffect(() => {
    results.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [selected, query]);
  function launch(id) { close(); open(id); }
  return <dialog className="launcher" ref={dialog} aria-labelledby="launcher-heading" onCancel={close} onClick={event => { if (event.target === dialog.current) close(); }} onKeyDown={event => {
    if (event.target !== input.current) return;
    if (event.key === 'ArrowDown') { event.preventDefault(); setSelected(value => Math.max(0, Math.min(value + 1, filtered.length - 1))); }
    if (event.key === 'ArrowUp') { event.preventDefault(); setSelected(value => Math.max(value - 1, 0)); }
    if (event.key === 'Enter' && filtered[selected]) { event.preventDefault(); launch(filtered[selected].target); }
  }}><div className="launcher-search"><Icon name="search" size={24} /><label className="sr-only" id="launcher-heading" htmlFor="app-search">Search portfolio apps</label><input ref={input} id="app-search" role="combobox" aria-autocomplete="list" aria-expanded={show} aria-controls="app-results" aria-activedescendant={filtered[selected] ? `result-${filtered[selected].id}` : undefined} placeholder="Where would you like to go?" autoComplete="off" value={query} onChange={event => { setQuery(event.target.value); setSelected(0); }} /><button aria-label="Close app search" onClick={close}><kbd>esc</kbd></button></div><div className="launcher-results" ref={results} id="app-results" role="listbox" aria-label="Portfolio apps">{filtered.length ? filtered.map((app, index) => <button role="option" id={`result-${app.id}`} aria-selected={selected === index} tabIndex={-1} className={selected === index ? 'launcher-selected' : ''} key={app.id} onClick={() => launch(app.target)} onMouseEnter={() => setSelected(index)}><AppIcon app={app} small /><div><strong>{app.name}</strong><span>{app.subtitle}</span></div><span className="launcher-open">Open</span></button>) : <p>No apps found. Try “skills” or “contact”.</p>}</div><div className="launcher-footer"><span>Find your way around.</span><span><kbd>↑</kbd><kbd>↓</kbd> to navigate <kbd>enter</kbd> to open</span></div></dialog>;
}

export default function App() {
  const [viewport, setViewport] = useState(getViewport);
  const [windows, dispatch] = useReducer(windowReducer, null, () => [initialWindow('welcome', getViewport())]);
  const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [launcher, setLauncher] = useState(false);
  const [systemMenu, setSystemMenu] = useState(false);
  const [learningSection, setLearningSection] = useState('education');
  const menuRef = useRef(null);
  const mobile = viewport.width <= 700;
  const activeWindow = [...windows].reverse().find(window => !window.minimized && appById[window.id]);
  function open(request) {
    const target = resolveAppTarget(request);
    if (!target) return;
    const { id, section } = target;
    if (section) setLearningSection(section);
    dispatch({ type: 'open', id, viewport });
    setSystemMenu(false);
    requestAnimationFrame(() => document.getElementById(`window-title-${id}`)?.focus({ preventScroll: true }));
  }
  function manageWindow(action) {
    dispatch(action);
    if (['close', 'minimize'].includes(action.type)) {
      requestAnimationFrame(() => {
        const dockButton = document.getElementById(`dock-${action.id}`);
        (dockButton?.getClientRects().length ? dockButton : document.getElementById('open-app-search'))?.focus({ preventScroll: true });
      });
    }
  }
  function showDesktop() { dispatch({ type: 'desktop' }); setSystemMenu(false); }
  function dockAction(id) {
    if (activeWindow?.id === id) return 'Minimize';
    const current = windows.find(item => item.id === id);
    return current ? (current.minimized ? 'Restore' : 'Show') : 'Open';
  }
  function dockClick(id) {
    const willMinimize = activeWindow?.id === id;
    dispatch({ type: 'dock', id, viewport });
    setSystemMenu(false);
    if (!willMinimize) requestAnimationFrame(() => document.getElementById(`window-title-${id}`)?.focus({ preventScroll: true }));
  }
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReduceMotion(media.matches);
    change();
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, []);
  useEffect(() => {
    function resize() { const size = getViewport(); setViewport(size); dispatch({ type: 'bounds', viewport: size }); }
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  useEffect(() => {
    function keydown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setLauncher(value => !value); setSystemMenu(false); }
      if (event.key === 'Escape') { setSystemMenu(false); }
    }
    document.addEventListener('keydown', keydown);
    return () => document.removeEventListener('keydown', keydown);
  }, []);
  useEffect(() => {
    if (!systemMenu) return;
    function click(event) { if (!menuRef.current?.contains(event.target)) setSystemMenu(false); }
    document.addEventListener('pointerdown', click);
    return () => document.removeEventListener('pointerdown', click);
  }, [systemMenu]);
  function renderApp(id) {
    if (id === 'welcome') return <Welcome open={open} />;
    if (id === 'about') return <About />;
    if (id === 'learning') return <Learning section={learningSection} onSectionChange={setLearningSection} />;
    if (id === 'contact') return <Contact />;
    if (id === 'terminal') return <Terminal open={open} />;
    return null;
  }
  return <div className={`os-shell wallpaper-${defaultWallpaper} ${reduceMotion ? 'reduced-motion' : ''} ${activeWindow ? 'has-open-window' : 'showing-desktop'}`}>
    <Wallpaper selected={defaultWallpaper} />
    <header className="menu-bar">
      <div className="menu-left"><div className="system-menu-wrap" ref={menuRef}><button className="system-brand" aria-label="Open desktop menu" aria-expanded={systemMenu} onClick={() => setSystemMenu(value => !value)}><span className="profile-logo system-logo"><img src={`/${profile.logo.replace(/^\//, '')}`} alt="" /><span className="static-logo" aria-hidden="true">AJ</span></span><span>Abhishek OS</span></button>{systemMenu && <div className="system-menu"><div><strong>Abhishek OS</strong><span>A personal student portfolio</span></div><button onClick={() => open('welcome')}><Icon name="home" size={16} />Welcome</button><button onClick={() => { setSystemMenu(false); setLauncher(true); }}><Icon name="search" size={16} />Find an app<kbd>Ctrl K</kbd></button><button onClick={showDesktop}><Icon name="desktop" size={16} />Show desktop</button><button onClick={() => open('contact')}><Icon name="mail" size={16} />Contact</button></div>}</div><span className="menubar-divider" /><span className="active-app-name">{activeWindow ? appById[activeWindow.id].name : 'Desktop'}</span></div>
      <div className="menu-right"><button id="open-app-search" className="menu-icon" aria-label="Search apps" onClick={() => setLauncher(true)}><Icon name="search" size={16} /></button><MenuClock /></div>
    </header>
    <nav className="mobile-section-nav" aria-label="Portfolio sections">
      {[['about', 'About'], ['learning', 'Learning'], ['contact', 'Contact']].map(([id, label]) => <button key={id} type="button" aria-pressed={activeWindow?.id === id} onClick={() => open(id)}>{label}</button>)}
    </nav>
    <main className="desktop" aria-label="Abhishek’s portfolio desktop">
      <DesktopClock />
      <div className="desktop-signature" aria-hidden="true"><span>A PERSONAL SPACE BY</span><strong>Abhishek Jain.</strong><p>Learning. Building. Figuring it out.</p></div>
      <div className="desktop-hint"><Icon name="grid" size={14} /><span>Open an app. Get to know me.</span><button onClick={() => setLauncher(true)}><kbd>Ctrl</kbd> + <kbd>K</kbd></button></div>
      <div className="window-layer">{windows.filter(state => appById[state.id]).map((state, index) => <Window key={state.id} app={appById[state.id]} window={state} index={index} active={activeWindow?.id === state.id} dispatch={manageWindow} viewport={viewport} mobile={mobile} reduceMotion={reduceMotion}>{renderApp(state.id)}</Window>)}</div>
    </main>
    <nav className="dock" aria-label="Application dock">{apps.map(app => <button className={`dock-app ${windows.some(window => window.id === app.id) ? 'app-running' : ''} ${activeWindow?.id === app.id ? 'dock-active' : ''}`} key={app.id} id={`dock-${app.id}`} onClick={() => dockClick(app.id)} aria-label={`${dockAction(app.id)} ${app.name} from dock`} aria-pressed={activeWindow?.id === app.id} title={`${dockAction(app.id)} ${app.name}`}><AppIcon app={app} /><span className="dock-tooltip">{app.name}</span></button>)}<span className="dock-divider" /><button className="dock-app desktop-dock-button" aria-label="Show desktop or restore windows" onClick={showDesktop}><AppIcon app={{ id: 'desktop', icon: 'desktop' }} /><span className="dock-tooltip">Show desktop</span></button></nav>
    <Launcher show={launcher} close={() => setLauncher(false)} open={open} />
  </div>;
}
