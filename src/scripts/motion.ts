/**
 * Capa de animación de la landing (GSAP + ScrollTrigger + SplitText).
 *
 * Reglas:
 * - Todo respeta prefers-reduced-motion vía gsap.matchMedia(): con "reduce"
 *   no se crea ninguna animación y el contenido queda visible.
 * - El CSS solo oculta lo que se va a animar cuando hay JS (.js) y no hay
 *   .motion-off. Si este módulo no carga a tiempo, un temporizador en el
 *   layout agrega .motion-off y todo se muestra sin animar.
 * - Las maquetas usan datos de ejemplo; aquí solo se anima lo que ya existe.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { $, $$ } from './dom';

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
// Si el temporizador de respaldo ya mostró todo, no repetimos entradas.
const late = root.classList.contains('motion-off');
(window as Window & { __tfMotion?: boolean }).__tfMotion = true;

const EASE = 'power3.out';
const fontsReady = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 600))]);

/** Formato de la app: símbolo + es-MX con decimales fijos. */
const money = (v: number, decimals: number, prefix: string) =>
  `${v < 0 ? '-' : ''}${prefix}${Math.abs(v).toLocaleString('es-MX', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;

/** Cuenta de 0 al valor de data-count, con el mismo formato que ya muestra el HTML. */
function countUp(el: HTMLElement, duration = 1.4) {
  const end = parseFloat(el.dataset.count ?? '0');
  const decimals = parseInt(el.dataset.decimals ?? '0', 10);
  const prefix = el.dataset.prefix ?? '';
  const from = parseFloat(el.dataset.from ?? '0');
  const state = { v: from };
  return gsap.to(state, {
    v: end,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = money(state.v, decimals, prefix);
    },
  });
}

/** Secuencia interna del dashboard del hero. */
function dashboardIn() {
  const app = $('.hero-app');
  if (!app) return gsap.timeline();
  const tl = gsap.timeline({ defaults: { ease: EASE } });
  tl.fromTo($$('.tf-side .tf-item', app), { autoAlpha: 0, x: -8 }, { autoAlpha: 1, x: 0, duration: 0.4, stagger: 0.03 }, 0)
    .fromTo('.hero-app .tf-banner', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 0.05)
    .fromTo('.hero-app .tf-kpi', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08 }, 0.15);
  $$('.hero-app [data-count]').forEach((el, i) => tl.add(countUp(el), 0.25 + i * 0.08));
  tl.fromTo('.hero-app .tf-tile', { autoAlpha: 0, y: 10, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.07 }, 0.4)
    .fromTo(
      '.hero-app .tf-chart-bars i',
      { scaleY: 0, transformOrigin: '50% 100%' },
      { scaleY: 1, duration: 0.7, stagger: { each: 0.018 }, ease: 'power2.out' },
      0.55,
    )
    .fromTo(
      '.hero-app .tf-chart-line',
      { clipPath: 'inset(-10% 100% -10% 0%)' },
      { clipPath: 'inset(-10% -2% -10% 0%)', duration: 1.3, ease: 'power2.inOut' },
      0.8,
    )
    .fromTo('.hero-app .tf-chart-dot', { scale: 0 }, { scale: 1, duration: 0.3, stagger: 0.07, ease: 'back.out(3)' }, 0.85)
    .fromTo('.hero-app .tf-rec', { autoAlpha: 0, x: 14 }, { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.12 }, 1.0);
  return tl;
}

/** Entrada del hero: título por líneas, copy, botones y dashboard. */
function heroIn() {
  const h1 = $<HTMLElement>('[data-split]');
  return fontsReady.then(() => {
    const split = h1
      ? SplitText.create(h1, { type: 'lines', mask: 'lines', linesClass: 'split-line', aria: 'auto' })
      : null;
    gsap.set('[data-hero]', { autoAlpha: 1 });

    const tl = gsap.timeline({ defaults: { ease: EASE } });
    tl.fromTo('.hero .badge', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 });
    if (split) tl.from(split.lines, { yPercent: 110, duration: 1, stagger: 0.1, ease: 'power4.out' }, 0.1);
    tl.fromTo('.hero .lead', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.45)
      .fromTo('.hero .cta-row > *', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08 }, 0.55)
      .fromTo('.hero-app', { autoAlpha: 0, y: 70 }, { autoAlpha: 1, y: 0, duration: 1.3, ease: 'expo.out' }, 0.7)
      .add(dashboardIn(), 1.0)
      .fromTo('.strip-in > *', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06 }, 1.1);

    // Al terminar se restaura el h1 original (mejor para lectores de pantalla y para el resize).
    tl.eventCallback('onComplete', () => split?.revert());
    ScrollTrigger.refresh();
    return tl;
  });
}

/** Aparición escalonada de los bloques .rv al entrar en pantalla. */
function reveals() {
  ScrollTrigger.batch('.rv', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => {
      // Al saltar con un enlace del menú, lo que quedó arriba se muestra sin esperar
      // y solo se anima lo que está en pantalla.
      const passed = batch.filter((el) => el.getBoundingClientRect().bottom < 0);
      const visible = batch.filter((el) => !passed.includes(el));
      if (passed.length) gsap.set(passed, { autoAlpha: 1, y: 0 });
      if (!visible.length) return;
      gsap.fromTo(
        visible,
        { autoAlpha: 0, y: 32 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: Math.min(0.09, 0.45 / visible.length),
          ease: EASE,
          overwrite: true,
        },
      );
    },
  });
}

/** Animaciones de contenido dentro de las secciones. */
function sectionDetails() {
  // Problema: la pestaña con el número de cada dolor entra con el reveal.
  gsap.utils.toArray<HTMLElement>('.pain').forEach((card) => {
    gsap.fromTo(
      $('.pain-n', card),
      { yPercent: -100, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 0.6, ease: EASE, delay: 0.2, scrollTrigger: { trigger: card, start: 'top 85%', once: true } },
    );
  });

  // Recorrido: la primera vez que se ve, la tabla de Cash Flow se arma fila por fila.
  ScrollTrigger.create({
    trigger: '.tour',
    start: 'top 70%',
    once: true,
    onEnter: () => {
      const page = $('.tour-page:not([hidden])');
      if (page) pageIn(page, false);
    },
  });

  // Cómo funciona: cada mini-interfaz se arma al entrar.
  gsap.utils.toArray<HTMLElement>('.step').forEach((step) => {
    gsap.fromTo(
      $$('.su-row, .su-prog', step),
      { autoAlpha: 0, x: -10 },
      {
        autoAlpha: 1,
        x: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: EASE,
        scrollTrigger: { trigger: step, start: 'top 75%', once: true },
      },
    );
    const bar = $('.su-prog > i > i', step);
    if (bar)
      gsap.from(bar, {
        width: 0,
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: step, start: 'top 70%', once: true },
      });
  });

  // Hecho para México: barras de IVA y tipo de cambio.
  gsap.utils.toArray<HTMLElement>('.mx-bar > i > i').forEach((bar) =>
    gsap.from(bar, {
      width: 0,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: { trigger: bar, start: 'top 90%', once: true },
    }),
  );
  const fx = $('.mx-fx b');
  if (fx) {
    fx.dataset.count = fx.textContent?.trim() ?? '0';
    fx.dataset.decimals = '4';
    fx.dataset.from = '18.1';
    ScrollTrigger.create({ trigger: fx, start: 'top 90%', once: true, onEnter: () => countUp(fx, 1.6) });
  }

  // Seguridad: los íconos entran con un pequeño giro.
  gsap.utils.toArray<HTMLElement>('.sec-ic').forEach((ic) =>
    gsap.fromTo(
      ic,
      { scale: 0.6, rotate: -12, autoAlpha: 0 },
      {
        scale: 1,
        rotate: 0,
        autoAlpha: 1,
        duration: 0.6,
        ease: 'back.out(2.2)',
        scrollTrigger: { trigger: ic, start: 'top 90%', once: true },
      },
    ),
  );
}

/** Transición de una pantalla del recorrido. */
function pageIn(page: HTMLElement, withNote = true) {
  gsap.fromTo(
    page.children,
    { autoAlpha: 0, y: 12 },
    { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.05, ease: EASE, overwrite: true },
  );
  gsap.fromTo(
    $$('tbody tr, .tf-bucket, .tf-stat, .tf-alert, .tf-kcard, .tf-tool, .tf-ai-out', page),
    { autoAlpha: 0, x: -6 },
    { autoAlpha: 1, x: 0, duration: 0.35, stagger: 0.025, delay: 0.12, ease: EASE, overwrite: true },
  );
  if (!withNote) return;
  const note = $(`.tour-note[data-note="${page.dataset.page}"]`);
  if (note) gsap.fromTo(note, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: EASE, overwrite: true });
}

/** Detalles "vivos" del dashboard mientras está en pantalla. */
function ambient() {
  const loop = gsap.timeline({ repeat: -1, repeatDelay: 4, paused: true });
  loop
    .to('.hero-app .tf-bell', { rotate: 14, duration: 0.12, yoyo: true, repeat: 5, ease: 'sine.inOut', transformOrigin: '50% 0%' })
    .to('.hero-app .tf-banner-a .tf-btn:last-child .ico', { rotate: 360, duration: 0.9, ease: 'power2.inOut' }, '+=1.2')
    .set('.hero-app .tf-banner-a .tf-btn:last-child .ico', { rotate: 0 });
  ScrollTrigger.create({
    trigger: '.hero-app',
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
  });
}

/** Barra de navegación: se esconde al bajar y regresa al subir. */
function smartNav() {
  const nav = $('#nav');
  if (!nav) return;
  ScrollTrigger.create({
    start: 240,
    end: 'max',
    onUpdate: (self) => {
      if (nav.classList.contains('open')) return;
      nav.classList.toggle('nav-hidden', self.direction === 1);
    },
    onLeaveBack: () => nav.classList.remove('nav-hidden'),
  });
}

/** Botones principales con efecto magnético (solo mouse). */
function magnetic() {
  $$('[data-magnetic]').forEach((btn) => {
    const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3' });
    const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3' });
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.22);
      yTo((e.clientY - r.top - r.height / 2) * 0.35);
    });
    btn.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  });
}

const mm = gsap.matchMedia();

// Sin preferencia de movimiento reducido: entradas, reveals y transiciones.
mm.add('(prefers-reduced-motion: no-preference)', () => {
  if (!late) {
    heroIn();
    reveals();
    sectionDetails();
  }
  ambient();
  smartNav();

  // Recorrido: transición al cambiar de módulo.
  const onToggle = (e: Event) => {
    const { on } = (e as CustomEvent<{ on: boolean }>).detail;
    if (on) pageIn(e.currentTarget as HTMLElement);
  };
  const pages = $$('.tour-page');
  pages.forEach((p) => p.addEventListener('panel:toggle', onToggle));
  return () => pages.forEach((p) => p.removeEventListener('panel:toggle', onToggle));
});

// Escritorio: inclinación del dashboard ligada al scroll y riel de "Cómo funciona".
mm.add('(prefers-reduced-motion: no-preference) and (min-width: 961px)', () => {
  gsap.fromTo(
    '.hero-app',
    { rotationX: 16, scale: 0.94, transformPerspective: 1800, transformOrigin: '50% 0%' },
    {
      rotationX: 0,
      scale: 1,
      ease: 'none',
      scrollTrigger: { trigger: '.hero-app', start: 'top 92%', end: 'top 20%', scrub: 0.6 },
    },
  );

  const rail = $('.steps-rail');
  if (rail) {
    const nodes = $$('.steps-node', rail);
    const steps = $$('.step');
    gsap.fromTo(
      '.steps-fill',
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.steps',
          start: 'top 75%',
          end: 'bottom 70%',
          scrub: 0.5,
          onUpdate: ({ progress }) => {
            nodes.forEach((n, i) => {
              const lit = progress >= (i * 2 + 1) / 6 - 0.02;
              n.classList.toggle('is-lit', lit);
              steps[i]?.classList.toggle('is-lit', lit);
            });
          },
        },
      },
    );
  }
});

// Mouse fino: botones magnéticos.
mm.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
  magnetic();
});

// Movimiento reducido: todo visible y sin animaciones.
mm.add('(prefers-reduced-motion: reduce)', () => {
  root.classList.add('motion-off');
  return () => root.classList.remove('motion-off');
});

fontsReady.then(() => ScrollTrigger.refresh());
