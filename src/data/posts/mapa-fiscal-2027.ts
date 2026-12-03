/**
 * Datos de la entrada "Mapa fiscal 2027" (src/pages/blog/mapa-fiscal-2027.astro).
 * Copiados del artifact original. La página los pinta al compilar; las calculadoras usan RESICO_TABLA.
 * k = color de rama: g tinta, r error, b info, y amarillo.
 */
export type Rama = 'g' | 'r' | 'b' | 'y';

/** Ramas del mapa mental, en el orden de la cuadrícula 3×3 (el centro es el hub). */
export const RAMAS: { href: string; k: Rama; title: string; items: string[] }[] = [
  { href: '#isr', k: 'g', title: 'ISR empresas', items: ['Tope a deducciones > $50 M', 'Pérdidas solo al 50%', 'Intereses netos 30% → 20%'] },
  { href: '#lif', k: 'b', title: 'Ley de Ingresos', items: ['Retención intereses 0.68%', 'Recargos sin cambio', 'Regularización 100%'] },
  { href: '#resico', k: 'r', title: 'RESICO', items: ['PF hasta $5 M', 'PM hasta $50 M', 'Ya se puede regresar'] },
  { href: '#iva', k: 'y', title: 'IVA', items: ['Opción 7% en RESICO', 'Libros y revistas al 0%', 'Tasa general sigue en 16%'] },
  { href: '#ieps', k: 'r', title: 'IEPS', items: ['Gasolineras: litros de diferencia', 'Desde 1-jul-2027', 'Código en vapeadores'] },
  { href: '#inversion', k: 'b', title: 'Estímulos', items: ['Deducción inmediata 35–89%', 'Capacitación +25%', 'Repatriación al 7.5%'] },
  { href: '#quien', k: 'y', title: '¿A quién le pega?', items: ['Mapa por perfil', 'Checklist de cierre'] },
  { href: '#fechas', k: 'g', title: 'Fechas clave', items: ['31-mar · 1-jul · 31-oct', '31-dic-2027'] },
];

/** Recaudación estimada LIF 2027, millones de pesos. */
export const RECAUDACION: [string, number][] = [
  ['ISR', 3288975.3],
  ['IVA', 1768017.3],
  ['IEPS', 828256.0],
];

export const LINEA_DE_TIEMPO: [fecha: string, texto: string, k: Rama][] = [
  ['13-nov-2026', 'Publicación en DOF de LIF 2027, reforma LISR y Ley Federal de Derechos', 'g'],
  ['1-ene-2027', 'Entra en vigor casi todo. Grupos de sociedades se desintegran. Nuevos topes RESICO', 'r'],
  ['30 días del 1er cobro', 'Aviso para optar por IVA 7% en RESICO', 'y'],
  ['31-ene-2027', 'Lineamientos del Comité de Evaluación para deducción inmediata', 'b'],
  ['31-mar-2027', 'Primer pago del ISR diferido de grupos · Anual PM 2026', 'g'],
  ['1-jul-2027', 'IEPS a gasolineras por diferencias de litros', 'r'],
  ['31-oct-2027', 'Último día para solicitar regularización de créditos firmes', 'b'],
  ['31-dic-2027', 'Pago único de regularización · Retorno de capitales · Segundo pago ISR diferido de grupos', 'r'],
  ['30-sep-2030', 'Fin del estímulo de deducción inmediata', 'b'],
];

/** Tabla mensual RESICO PF: [ingresos al mes hasta, tasa, anual hasta]. */
export const RESICO_TABLA: [number, number, number][] = [
  [25000, 0.01, 300000],
  [50000, 0.011, 600000],
  [83333.33, 0.015, 1000000],
  [208333.33, 0.02, 2500000],
  [416666.67, 0.025, 5000000],
];

/** Porcentajes de deducción inmediata (selección). */
export const DEDUCCION_INMEDIATA: [string, number][] = [
  ['Moldes, troqueles, dados y herramental', 86],
  ['Equipo de cómputo, servidores, impresoras', 85],
  ['Autos eléctricos o híbridos, camiones, tractocamiones', 83],
  ['Maquinaria en construcción, agro, silvicultura, pesca', 83],
  ['Maquinaria en restaurantes', 80],
  ['Maquinaria en transporte de carga y pasajeros', 71],
  ['Inmuebles históricos con certificado', 67],
  ['Maquinaria en otras actividades', 67],
  ['Maquinaria en alimentos, bebidas y autopartes', 62],
  ['Construcciones en general', 49],
];

export type Efecto = 'Positivo' | 'Negativo' | 'Oportunidad' | 'Neutral';

export const PERFILES: [perfil: string, cambia: string, efecto: Efecto, accion: string][] = [
  ['Asalariado con ahorro o inversión', 'Retención sobre intereses baja a 0.68%', 'Positivo', 'Revisa constancia de retenciones en tu anual'],
  ['PF en RESICO', 'Tope a $5 M, regreso posible, IVA 7% opcional', 'Positivo', 'Calcula gastos/ventas antes de avisar al SAT'],
  ['PF actividad empresarial (612) entre $3.5 M y $5 M', 'Ahora cabe en RESICO', 'Oportunidad', 'Compara ISR 612 vs. 1%–2.5% sin deducciones'],
  ['PM pyme de socios PF hasta $50 M', 'RESICO PM opcional y deducciones al doble', 'Oportunidad', 'Simula ambos regímenes para 2027'],
  ['PM con ingresos de más de $50 M', 'Tope 96.67%, pérdidas al 50%, coeficiente ajustado', 'Negativo', 'Simula pagos provisionales y flujo 2027'],
  ['Empresas apalancadas', 'Intereses netos deducibles al 20%', 'Negativo', 'Reestructura deuda o capitaliza'],
  ['Grupos de sociedades', 'Desintegración y pago del ISR diferido', 'Negativo', 'Provisiona pagos de marzo y diciembre'],
  ['Gasolineras y distribuidores', 'IEPS por diferencias de litros', 'Negativo', 'Concilia volumétricos vs. CFDI'],
  ['Vendedores en plataformas', 'Retención 2.5% (20% PM sin RFC)', 'Neutral', 'Da tu RFC a la plataforma'],
  ['Contribuyentes con adeudos', 'Regularización con 100% de descuento', 'Positivo', 'Solicita antes del 31-oct o paga antes del 31-dic-2027'],
  ['Empresas que invierten', 'Deducción inmediata 35%–89% con cupo', 'Oportunidad', 'Presenta proyecto al Comité'],
];

export const GLOSARIO: [string, string][] = [
  ['DOF', 'Diario Oficial de la Federación'],
  ['LIF', 'Ley de Ingresos de la Federación'],
  ['LISR', 'Ley del Impuesto sobre la Renta'],
  ['LIVA', 'Ley del IVA'],
  ['LIEPS', 'Ley del IEPS'],
  ['CFF', 'Código Fiscal de la Federación'],
  ['LFD', 'Ley Federal de Derechos'],
  ['RMF', 'Resolución Miscelánea Fiscal'],
  ['RESICO', 'Régimen Simplificado de Confianza'],
  ['PF / PM', 'Persona física / Persona moral'],
  ['CU', 'Coeficiente de utilidad'],
  ['PTU', 'Participación de los trabajadores en las utilidades'],
  ['CUFIN', 'Cuenta de utilidad fiscal neta'],
  ['CUCA', 'Cuenta de capital de aportación'],
  ['OPI', 'Oferta pública inicial'],
  ['FIBRA', 'Fideicomiso de inversión en bienes raíces'],
  ['CFDI', 'Comprobante fiscal digital por internet'],
  ['DIOT', 'Declaración informativa de operaciones con terceros'],
  ['69-B', 'Lista de EFOS: operaciones simuladas'],
  ['GAFI', 'Grupo de Acción Financiera Internacional'],
];

export const FUENTES: [string, string][] = [
  ['Canal del Congreso: publicación en DOF', 'https://www.canaldelcongreso.gob.mx/noticias/10361'],
  ['El Contribuyente: reforma 2027 es oficial', 'https://www.elcontribuyente.mx/2026/11/reforma-fiscal-2027-es-oficial-que-cambia-en-isr-resico-y-lif/'],
  ['ContadorMx: Ley de Ingresos 2027', 'https://contadormx.com/ley-de-ingresos-2027/'],
  ['ARG Contadores: RESICO, IVA e intereses', 'https://argcontadores.com/blog/reforma-fiscal-2027'],
  ['El Contribuyente: deducción inmediata 2027', 'https://www.elcontribuyente.mx/2026/11/deduccion-inmediata-2027-cuanto-puedes-deducir-por-activo-nuevo/'],
  ['IDC: LIF 2027, estímulos y recargos', 'https://idconline.mx/fiscal-contable/2026/11/13/lif-2027-estimulos-fiscales-y-nuevas-tasas-de-recargos'],
  ['Ritch Mueller: Paquete Económico 2027', 'https://www.ritch.com.mx/prensa/newsflash-paquete-economico-2027-consideraciones-sobre-las-propuestas-fiscales'],
];
