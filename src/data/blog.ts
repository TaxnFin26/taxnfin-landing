/**
 * Blog de TaxnFin: registro de entradas. Cada entrada es una página en src/pages/blog/<slug>.astro;
 * aquí vive lo que necesitan las tarjetas (portada, blog e índice), el SEO y el sitemap.
 * La portada y la imagen social de cada entrada van en public/blog/<slug>/.
 */
export interface Post {
  slug: string;
  title: string;
  /** Meta description y texto para compartir. */
  description: string;
  /** Resumen corto para las tarjetas. */
  excerpt: string;
  category: string;
  /** Fecha de publicación, ISO (AAAA-MM-DD). */
  date: string;
  /** Fecha de la última actualización del contenido, ISO. */
  updated?: string;
  minutes: number;
  cover: string;
  coverAlt: string;
  ogImage: string;
}

export const POSTS: Post[] = [
  {
    slug: 'mapa-fiscal-2027',
    title: 'Mapa fiscal 2027',
    description:
      'La reforma fiscal 2027 de México en un mapa visual: ISR, RESICO, IVA 7%, IEPS, Ley de Ingresos, fechas clave y calculadoras.',
    excerpt:
      'La reforma 2027 y los impuestos de México en un solo mapa: qué cambia, a quién le pega, desde cuándo y con qué artículo. Con calculadoras de ISR, RESICO, IVA e intereses.',
    category: 'Reforma fiscal',
    date: '2026-11-23',
    minutes: 12,
    cover: '/blog/mapa-fiscal-2027/cover.png',
    coverAlt: 'Mapa mental de la reforma 2027: ISR empresas, Ley de Ingresos, RESICO, IVA, IEPS, estímulos, perfiles y fechas clave.',
    ogImage: '/blog/mapa-fiscal-2027/og.png',
  },
].sort((a, b) => b.date.localeCompare(a.date));

export const postUrl = (post: Pick<Post, 'slug'>) => `/blog/${post.slug}/`;

export const getPost = (slug: string) => {
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) throw new Error(`No existe la entrada de blog "${slug}" en src/data/blog.ts`);
  return post;
};

const fmt = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
/** "23 de noviembre de 2026" */
export const formatDate = (iso: string) => fmt.format(new Date(`${iso}T00:00:00Z`));

const fmtShort = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
/** "23 nov 2026", para las tarjetas. */
export const formatDateShort = (iso: string) => fmtShort.format(new Date(`${iso}T00:00:00Z`)).replace('.', '');
