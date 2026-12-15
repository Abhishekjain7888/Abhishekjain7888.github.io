import { useId, useRef } from 'react';
import { learningSections } from '../data/apps.js';
import { Icon } from './Icon.jsx';
import { Education, Skills, Courses } from './PortfolioApps.jsx';
import './learning.css';

const panels = { education: Education, skills: Skills, certificates: Courses };

export default function Learning({ section = 'education', onSectionChange }) {
  const id = useId();
  const buttons = useRef({});
  const active = panels[section] ? section : 'education';

  function navigate(event, index) {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % learningSections.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + learningSections.length) % learningSections.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = learningSections.length - 1;
    else return;
    event.preventDefault();
    const target = learningSections[next].id;
    onSectionChange(target);
    buttons.current[target]?.focus();
  }

  return <div className="learning-app">
    <div className="learning-toolbar">
      <div className="learning-tabs" role="tablist" aria-label="Learning sections">
        {learningSections.map((item, index) => <button
          key={item.id}
          ref={node => { buttons.current[item.id] = node; }}
          type="button"
          role="tab"
          id={`${id}-tab-${item.id}`}
          aria-controls={`${id}-panel-${item.id}`}
          aria-selected={active === item.id}
          tabIndex={active === item.id ? 0 : -1}
          onClick={() => onSectionChange(item.id)}
          onKeyDown={event => navigate(event, index)}
        ><Icon name={item.icon} size={17} /><span>{item.label}</span></button>)}
      </div>
    </div>
    {learningSections.map(item => {
      const Content = panels[item.id];
      return <section
        key={item.id}
        className="learning-panel"
        role="tabpanel"
        id={`${id}-panel-${item.id}`}
        aria-labelledby={`${id}-tab-${item.id}`}
        hidden={active !== item.id}
        tabIndex={0}
      ><Content /></section>;
    })}
  </div>;
}
