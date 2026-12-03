/** Utilidades compartidas por los scripts de los componentes. */

export const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

export const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);

export const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  [...root.querySelectorAll<T>(sel)];

/** Mismo marcado que el componente Icon.astro, para nodos creados en el cliente. */
export const icon = (name: string) => `<svg class="ico" aria-hidden="true"><use href="#i-${name}"/></svg>`;

/** Ejecuta fn la primera vez que el elemento entra al viewport. */
export function onEnter<T extends Element>(el: T | null, fn: (el: T) => void, threshold = 0.2) {
  if (!el) return;
  if (!('IntersectionObserver' in window)) {
    fn(el);
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        fn(entry.target as T);
      }
    },
    { threshold },
  );
  io.observe(el);
}
