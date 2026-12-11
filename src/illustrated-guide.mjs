import { esc } from './components.mjs';

export function illustratedSteps(steps, directory, label) {
  const toc = steps.map(step =>
    `<a href="#${esc(step.id)}">${esc(step.title)}</a>`).join('');
  const sections = steps.map(step => {
    const src = 'assets/' + directory + '/' + step.file;
    return `<section class="guide-step" id="${esc(step.id)}">
      <div><h2>${esc(step.title)}</h2>${step.instructions.map(text => `<p>${esc(text)}</p>`).join('')}</div>
      <figure class="guide-screenshot">
        <a href="${esc(src)}"><img src="${esc(src)}" width="${step.width}" height="${step.height}" alt="${esc(step.alt)}" loading="lazy" decoding="async"></a>
        <figcaption>${esc(step.caption)}</figcaption>
      </figure>
    </section>`;
  }).join('');
  return `<nav class="help-jump" aria-label="${esc(label)}">${toc}</nav>${sections}`;
}
