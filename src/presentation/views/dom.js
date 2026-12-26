/** Creates an element. Text is never parsed as HTML, which prevents XSS. */
export function h(tag, props = {}, ...children) {
  const element = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined) continue;
    if (key.startsWith('on')) element.addEventListener(key.slice(2), value);
    else element.setAttribute(key, value);
  }
  element.append(...children.flat().filter(Boolean));
  return element;
}

export function externalLink(href, label) {
  return h('a', { href, target: '_blank', rel: 'noopener noreferrer', class: 'button' }, label);
}
