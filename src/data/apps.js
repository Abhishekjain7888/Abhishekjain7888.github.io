export const apps = [
  { id: 'welcome', name: 'Welcome', title: 'Welcome to my space', subtitle: 'Start here', icon: 'home' },
  { id: 'about', name: 'About me', title: 'About Abhishek', subtitle: 'The person behind the screen', icon: 'user' },
  { id: 'learning', name: 'Learning', title: 'My learning journey', subtitle: 'Education, skills & certificates', icon: 'book' },
  { id: 'contact', name: 'Contact', title: 'Let’s talk', subtitle: 'Send a little hello', icon: 'mail' },
  { id: 'terminal', name: 'Terminal', title: 'abhishek — terminal', subtitle: 'Explore with commands', icon: 'terminal' },
];
export const appById = Object.fromEntries(apps.map(app => [app.id, app]));

export const learningSections = [
  { id: 'education', label: 'Education', icon: 'education', aliases: [], keywords: ['school', 'college', 'degree', 'subjects'] },
  { id: 'skills', label: 'Skills', icon: 'code', aliases: [], keywords: ['programming', 'toolkit', 'tools'] },
  { id: 'certificates', label: 'Certificates', icon: 'award', aliases: ['courses'], keywords: ['courses', 'certifications'] },
];

// Keep old app shortcuts working inside the combined Learning window.
export function resolveAppTarget(request) {
  const section = learningSections.find(item => item.id === request || item.aliases.includes(request));
  if (section) return { id: 'learning', section: section.id };
  return apps.some(app => app.id === request) ? { id: request } : null;
}

export function searchApps(query) {
  const search = query.trim().toLowerCase();
  const section = search && learningSections.find(item =>
    [item.label, ...item.keywords].some(keyword => keyword.toLowerCase().includes(search)));
  return apps.filter(app =>
    `${app.name} ${app.subtitle}`.toLowerCase().includes(search) || (app.id === 'learning' && section))
    .map(app => ({ ...app, target: app.id === 'learning' && section ? section.id : app.id }));
}
