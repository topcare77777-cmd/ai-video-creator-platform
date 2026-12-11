export function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([key, value]) => {
    if (key === 'className') node.className = value;
    else if (key === 'textContent') node.textContent = value;
    else if (key.startsWith('on')) node.addEventListener(key.slice(2).toLowerCase(), value);
    else node.setAttribute(key, value);
  });
  node.append(...children.filter(Boolean));
  return node;
}

export const icon = (symbol) => el('span', { className: 'icon', 'aria-hidden': 'true', textContent: symbol });
