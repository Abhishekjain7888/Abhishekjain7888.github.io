import { useEffect, useRef, useState } from 'react';
import profile from '../data/profile.js';
import { apps, appById, learningSections, resolveAppTarget } from '../data/apps.js';
import { Icon, AppIcon } from './Icon.jsx';

function Logo({ className = '' }) {
  return <span className={`profile-logo ${className}`}><img src={`/${profile.logo.replace(/^\//, '')}`} alt="AJ monogram" /><span className="static-logo" aria-hidden="true">AJ</span></span>;
}
function SectionIntro({ label, title, children }) {
  return <div className="app-intro"><p className="eyebrow">{label}</p><h1>{title}</h1>{children && <p>{children}</p>}</div>;
}
export function Welcome({ open }) {
  return <div className="welcome-layout">
    <aside className="finder-sidebar">
      <p>MY SPACE</p>
      {['welcome', 'about', 'learning', 'contact'].map(id => <button key={id} onClick={() => open(id)} className={id === 'welcome' ? 'selected' : ''}><AppIcon app={appById[id]} small />{appById[id].name}</button>)}
      <div className="sidebar-bottom"><Icon name="globe" size={15} /><span>Jabalpur, India</span></div>
    </aside>
    <div className="welcome-main">
      <div className="welcome-breadcrumb"><Icon name="folder" size={14} /><span>Personal space</span><span className="breadcrumb-divider">/</span><span>hello.md</span></div>
      <div className="welcome-hero">
        <div><span className="welcome-kicker">COMPUTER SCIENCE · CLASS OF 2028</span><h1>Hi, I’m<br /><span>Abhishek.</span></h1><p>Computer science student exploring<br className="wide-break" /> code, security & connected systems.</p></div>
        <div className="welcome-emblem"><div className="emblem-ring" /><Logo /><span className="emblem-label">Nice to meet you.</span></div>
      </div>
      <div className="welcome-details"><span><Icon name="education" size={16} />B.Tech CSE</span><span>2024–2028</span><span>Gyan Ganga ITS</span></div>
      <section className="current-learning" aria-labelledby="current-learning-title">
        <div className="current-learning-symbol" aria-hidden="true"><Icon name="database" size={22} /></div>
        <div className="current-learning-copy"><p className="current-learning-label">Currently learning</p><h2 id="current-learning-title">{profile.currentLearning.title}</h2><p>{profile.currentLearning.description}</p><button type="button" onClick={() => open(profile.currentLearning.target)}>View learning <span aria-hidden="true">↗</span></button></div>
      </section>
      <div className="welcome-section-heading"><h2>Take a look around</h2><span>3 favourites</span></div>
      <div className="quick-files">{['about', 'learning', 'contact'].map(id => <button key={id} onClick={() => open(id)}><AppIcon app={appById[id]} /><strong>{appById[id].name}</strong><span>{id === 'about' ? 'A little about me' : id === 'learning' ? 'Education, skills & certificates' : 'Say hello'}</span></button>)}</div>
      <div className="welcome-footnote"><Icon name="desktop" size={14} /><span className="desktop-welcome-tip">Drag windows to arrange your space. Explore the dock below.</span><span className="mobile-welcome-tip">Use the labelled navigation above or explore the dock below.</span></div>
    </div>
  </div>;
}
export function About() {
  return <div className="app-page about-page">
    <div className="about-heading"><Logo /><div><p className="eyebrow">ABOUT ME</p><h1>{profile.name}</h1><p>Student. Learner. Technology enthusiast.</p></div></div>
    <div className="bio-copy">{profile.aboutParagraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
    <dl className="profile-facts"><div><dt><Icon name="education" size={16} />Studying</dt><dd>B.Tech, Computer Science</dd></div><div><dt><Icon name="pin" size={16} />Based in</dt><dd>{profile.location}</dd></div><div><dt><Icon name="globe" size={16} />Languages</dt><dd>Hindi & English</dd></div></dl>
    <h2 className="content-heading">Things I’m curious about</h2><div className="interest-list">{profile.focus.map(item => <article key={item.kind}><Icon name={item.kind === 'iot' ? 'network' : item.kind === 'security' ? 'shield' : 'cube'} size={22} /><div><h3>{item.name}</h3><p>{item.description}</p></div></article>)}</div>
  </div>;
}
export function Skills() {
  const [filter, setFilter] = useState('All');
  const visible = profile.skills.filter(skill => filter === 'All' || (filter === 'Programming' ? ['C & C++', 'Python'].includes(skill.name) : !['C & C++', 'Python'].includes(skill.name)));
  return <div className="app-page"><SectionIntro label="SKILLS & TOOLKIT" title="Learning by exploring.">The languages, ideas and tools in my current toolkit.</SectionIntro>
    <div className="segmented" role="group" aria-label="Filter skills">{['All', 'Programming', 'Specialisation'].map(value => <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>)}</div>
    <div className="skills-grid">{visible.map(skill => <article className="skill-tile" key={skill.name}><div className="skill-symbol">{skill.symbol || <Icon name={skill.icon} size={23} />}</div><span className="skill-level">{skill.level}</span><h2>{skill.name}</h2><p>{skill.description}</p><div className="tags">{skill.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}</div>
    <div className="tools-section"><h2 className="content-heading">On my desk</h2><div className="tools-list">{profile.tools.map(tool => <span key={tool}>{tool}</span>)}</div></div>
  </div>;
}
export function Education() {
  return <div className="app-page"><SectionIntro label="MY JOURNEY" title="One chapter at a time.">From school in Jabalpur to a degree in computer science.</SectionIntro>
    <div className="education-timeline">{profile.education.map((item, index) => <article key={item.name}><div className="timeline-dot" /><div className="timeline-meta"><span>{item.date}</span>{index === 0 && <span className="progress-badge">In progress</span>}</div><h2>{item.name}</h2><p>{item.school}</p><span className="timeline-detail">{item.detail}</span>{item.extra && <span className="timeline-detail">{item.extra}</span>}</article>)}</div>
    <section className="study-folder"><div><Icon name="book" size={23} /><h2>On my study list</h2><span>Semester five</span></div><ul>{profile.currentSubjects.map(subject => <li key={subject}>{subject}</li>)}</ul></section>
  </div>;
}
export function Courses() {
  return <div className="app-page"><SectionIntro label="BEYOND THE CLASSROOM" title="Always room to learn.">Courses completed through Cisco Networking Academy.</SectionIntro>
    <div className="certificate-list">{profile.certifications.map(course => <details key={course.name}><summary><div className="certificate-icon"><Icon name="award" size={26} /></div><div><span>{course.date}</span><h2>{course.name}</h2><p>Cisco Networking Academy</p></div><span className="certificate-expand" aria-hidden="true">+</span></summary><p className="certificate-description">{course.description}</p></details>)}</div>
    <p className="course-footnote">Part of an ongoing journey in programming and cybersecurity.</p>
  </div>;
}
export function Terminal({ open }) {
  const [lines, setLines] = useState([{ kind: 'intro', text: 'Abhishek OS · Personal terminal\nA different way to look around. Type help to get started.' }]);
  const [command, setCommand] = useState('');
  const bottom = useRef(null);
  useEffect(() => { bottom.current?.scrollIntoView({ block: 'nearest' }); }, [lines]);
  function submit(event) {
    event.preventDefault();
    const input = command.trim();
    if (!input) return;
    const key = input.toLowerCase();
    setCommand('');
    if (key === 'clear') { setLines([]); return; }
    const outputs = {
      help: 'Available commands:\n  whoami       A quick introduction\n  about        Open my profile\n  learning     Education, skills & certificates\n  education    Open Learning → Education\n  skills       Open Learning → Skills\n  certificates Open Learning → Certificates\n  courses      Alias for certificates\n  contact      Write a hello\n  ls           List portfolio apps\n  clear        Clear the terminal',
      whoami: `${profile.name}\nB.Tech CSE · ${profile.cohort}\nGyan Ganga ITS, Jabalpur\nIoT / Cyber Security / Blockchain`,
      ls: apps.map(app => `${app.id}/`).join('  '),
    };
    let output = outputs[key];
    const target = resolveAppTarget(key);
    if (target) {
      const section = learningSections.find(item => item.id === target.section);
      output = `Opening ${appById[target.id].name}${section ? ` · ${section.label}` : ''}…`;
      open(key);
    }
    setLines(previous => [...previous, { kind: 'command', text: input }, { kind: 'output', text: output || `Command not found: ${input}\nType help for portfolio commands.` }]);
  }
  return <div className="terminal-app"><div className="terminal-content" aria-live="polite">{lines.map((line, index) => <div key={index} className={`terminal-line ${line.kind}`}>{line.kind === 'command' && <span className="terminal-prompt">abhishek ~ % </span>}{line.text}</div>)}<div ref={bottom} /></div><form onSubmit={submit} className="terminal-form"><label htmlFor="terminal-input">abhishek <span>~ %</span></label><input id="terminal-input" aria-label="Terminal command" autoComplete="off" autoCapitalize="off" spellCheck={false} value={command} onChange={event => setCommand(event.target.value)} placeholder="help" /></form><div className="terminal-status">Portfolio commands only · No system access</div></div>;
}
