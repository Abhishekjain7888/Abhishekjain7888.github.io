const manifest = await fetch(new URL('./manifest.json', import.meta.url)).then(response => {
  if (!response.ok) throw new Error('Icon previews could not be loaded.');
  return response.json();
});
const { styles, apps } = manifest;
const stage = document.querySelector('.preview-stage');
const options = document.getElementById('options');
const dock = document.getElementById('preview-dock');
const description = document.getElementById('preview-description');
let selected = styles.find(style => style.id === 'colour') || styles[0];

function iconURL(style, app) {
  return new URL(`./${style}/${app}.svg`, import.meta.url).href;
}
function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}
function image(style, app) {
  const img = node('img');
  img.src = iconURL(style, app);
  img.width = 64;
  img.height = 64;
  img.alt = '';
  return img;
}
function selectStyle(style) {
  selected = style;
  stage.dataset.style = style.id;
  document.getElementById('preview-style').textContent = `${style.letter} / ${style.name}`;
  description.textContent = style.detail;
  for (const button of options.querySelectorAll('button')) button.setAttribute('aria-pressed', String(button.dataset.style === style.id));
  for (const button of dock.querySelectorAll('button')) button.querySelector('img').src = iconURL(style.id, button.dataset.app);
}

for (const style of styles) {
  const button = node('button', 'option');
  button.type = 'button';
  button.dataset.style = style.id;
  button.setAttribute('aria-pressed', String(style.id === selected.id));
  const heading = node('span', 'option-heading');
  heading.append(node('span', 'option-letter', style.letter), node('strong', '', style.name));
  const samples = node('span', 'option-samples');
  samples.setAttribute('aria-hidden', 'true');
  for (const app of ['welcome', 'skills', 'contact', 'terminal']) samples.append(image(style.id, app));
  button.append(heading, node('span', 'option-description', style.description), samples);
  button.addEventListener('click', () => selectStyle(style));
  options.append(button);
}

for (const app of apps) {
  const button = node('button', 'preview-app');
  button.type = 'button';
  button.dataset.app = app.id;
  button.setAttribute('aria-label', app.name);
  button.append(image(selected.id, app.id), node('span', 'icon-name', app.name));
  button.addEventListener('click', () => { description.textContent = `${app.name} · ${selected.name} icons`; });
  dock.append(button);
}

selectStyle(selected);
