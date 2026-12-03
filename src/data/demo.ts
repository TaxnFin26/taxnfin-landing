/**
 * Datos de ejemplo que comparten todas las maquetas de la app.
 * Un solo set para que el dashboard, el flujo, el aging y lo fiscal cuenten la misma historia.
 */

export const COMPANY = {
  name: 'Distribuidora del Norte',
  rfc: 'EKU9003173C9', // RFC de pruebas del SAT
  user: 'Karla',
  role: 'cfo',
  period: 'Nov 2026',
};

/** Formato de la app: símbolo + es-MX. */
export const mxn = (n: number, decimals = 2) =>
  `${n < 0 ? '-' : ''}$${Math.abs(n).toLocaleString('es-MX', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;

/** Umbral mínimo de caja configurado por la empresa. */
export const MIN_CASH = 500_000;

/** Saldo con el que arranca la primera semana. */
export const OPENING = 2_400_000;

type Status = 'Real' | 'Actual' | 'Proy';
const week = (label: string, date: string, status: Status, ing: number, egr: number) => ({
  label,
  date,
  status,
  ing: ing * 1000,
  egr: egr * 1000,
});

/** 13 semanas rolling: 4 reales, la actual y 8 proyectadas. */
const RAW = [
  week('S44', '26 oct', 'Real', 620, 540),
  week('S45', '2 nov', 'Real', 480, 610),
  week('S46', '9 nov', 'Real', 430, 680),
  week('S47', '16 nov', 'Real', 410, 740),
  week('S48', '23 nov', 'Actual', 380, 760),
  week('S49', '30 nov', 'Proy', 360, 720),
  week('S50', '7 dic', 'Proy', 400, 690),
  week('S51', '14 dic', 'Proy', 440, 640),
  week('S52', '21 dic', 'Proy', 470, 590),
  week('S53', '28 dic', 'Proy', 1020, 500),
  week('S1', '4 ene', 'Proy', 1130, 520),
  week('S2', '11 ene', 'Proy', 1100, 520),
  week('S3', '18 ene', 'Proy', 1060, 520),
];

let running = OPENING;
export const WEEKS = RAW.map((w) => {
  const open = running;
  running += w.ing - w.egr;
  return { ...w, open, net: w.ing - w.egr, close: running };
});

/** Semana con el menor saldo proyectado. */
export const CRITICAL = WEEKS.reduce((min, w) => (w.close < min.close ? w : min));

/** Semana en curso y métricas de las 4 semanas reales, como las calcula la app. */
export const NOW = WEEKS.find((w) => w.status === 'Actual')!;
const REAL = WEEKS.filter((w) => w.status === 'Real');
export const NET_BURN = -REAL.reduce((s, w) => s + w.net, 0) / REAL.length;
export const BURN = REAL.reduce((s, w) => s + w.egr, 0) / REAL.length;
export const COLLECT_RATIO = REAL.reduce((s, w) => s + w.ing, 0) / REAL.reduce((s, w) => s + w.egr, 0);
/** Semanas de operación con el saldo actual al burn neto actual. */
export const RUNWAY = Math.floor(NOW.open / NET_BURN);

/** Egresos por categoría de las semanas que muestra la tabla de Cash Flow (miles). */
export const CF_FROM = 'S47';
export const CF_TO = 'S52';
export const CF_ROWS = {
  ingresos: [
    { name: 'Cobranza clientes', values: [395, 365, 350, 385, 420, 455] },
    { name: 'Otros ingresos', values: [15, 15, 10, 15, 20, 15] },
  ],
  egresos: [
    { name: 'Proveedores', values: [420, 410, 400, 380, 205, 110] },
    { name: 'Nómina', values: [185, 185, 185, 185, 185, 370] },
    { name: 'Impuestos (ISR + IVA)', values: [0, 0, 0, 0, 121.7, 0] },
    { name: 'Gastos de operación', values: [135, 165, 135, 125, 128.3, 110] },
  ],
};

/** Cartera por cobrar. */
export const AGING = [
  { key: 'vigente', label: 'Vigente', total: 6_387_500, count: 24, tone: 'green' },
  { key: '1-30', label: '1-30 días', total: 96_500, count: 1, tone: 'yellow' },
  { key: '31-60', label: '31-60 días', total: 42_000, count: 1, tone: 'orange' },
  { key: '61-90', label: '61-90 días', total: 0, count: 0, tone: 'red' },
  { key: '91-120', label: '91-120 días', total: 74_000, count: 1, tone: 'red2' },
  { key: '120+', label: '+120 días', total: 0, count: 0, tone: 'red3' },
];
export const AR_TOTAL = AGING.reduce((sum, b) => sum + b.total, 0);
export const AR_OVERDUE = AR_TOTAL - AGING[0].total;

/** Impuestos del periodo. */
export const TAX = {
  isr: 48_200,
  ivaTrasladado: 297_600,
  ivaAcreditable: 224_100,
  iva: 73_500,
  cu: '0.1520',
  isrAnual: 612_400,
  isrPagado: 516_000,
  isrPorPagar: 96_400,
  due: '17 dic',
  dueIn: 24,
};
