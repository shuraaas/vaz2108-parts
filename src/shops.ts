export type Span = [number, number] | null;
export type Week = [Span, Span, Span, Span, Span, Span, Span];
export type Point = { addr: string; lat: number; lon: number; kind?: string; phone?: string; week?: Week; hours?: string };
export type ShopInfo = { shop: number; site: string; phone?: string; about: string; points: Point[]; remote?: string };

const t = (s: string) => {
  const [h, m] = s.split(':').map(Number);
  return h * 60 + m;
};
const span = (a: string, b: string): Span => [t(a), t(b)];
const daily = (a: string, b: string): Week => {
  const s = span(a, b);
  return [s, s, s, s, s, s, s];
};

const PA = (addr: string, lat: number, lon: number, hours?: string): Point => ({ addr, lat, lon, kind: 'пункт выдачи', hours });

export const SHOP_INFO: ShopInfo[] = [
  {
    shop: 0,
    site: 'https://chelyab.baza-vaza.ru/contact/',
    about: 'Оптово-розничный магазин запчастей ВАЗ',
    points: [
      { addr: 'ул. Игуменка, 79 (автодорога Меридиан)', lat: 55.12827, lon: 61.41793, phone: '+7 351 214-77-77', week: daily('07:55', '23:05') },
      { addr: 'Троицкий тракт, 11', lat: 55.11025, lon: 61.38621, phone: '+7 351 214-66-66', week: daily('07:55', '20:05') },
    ],
  },
  {
    shop: 1,
    site: 'https://xn----8sbbndaczvf9e5e.xn--p1ai/contacts',
    about: 'Магазин запчастей ВАЗ',
    points: [
      {
        addr: 'Университетская набережная, 40 (вход вместе с «Пятёрочкой»)',
        lat: 55.17497,
        lon: 61.33974,
        phone: '+7 912 322-81-90',
        week: [span('09:30', '20:30'), span('09:30', '20:30'), span('09:30', '20:30'), span('09:30', '20:30'), span('09:30', '20:30'), span('10:00', '19:00'), span('10:00', '19:00')],
      },
    ],
  },
  {
    shop: 2,
    site: 'https://chelyabinsk.planetavto.ru/store-and-services/',
    phone: '8 800 5000-150',
    about: 'Сеть пунктов выдачи: заказ на сайте, забрать в удобном пункте',
    points: [
      PA('ул. Марченко, 16', 55.17117, 61.46241),
      PA('ул. Сони Кривой, 38', 55.15801, 61.38537),
      PA('ул. Елькина, 86', 55.15247, 61.39799),
      PA('ул. Гагарина, 35', 55.12879, 61.43527),
      PA('ул. 40-летия Победы, 40', 55.17742, 61.30989),
      PA('ул. Калинина, 30А', 55.18053, 61.38939, 'обычно до 20:00'),
      PA('пр. Победы, 149А', 55.18415, 61.40699),
      PA('Комсомольский пр., 33', 55.19411, 61.35124),
      PA('ул. Толбухина, 5', 55.11401, 61.35096),
      PA('ул. Новороссийская, 17А', 55.10312, 61.48768),
      PA('ул. Ласковая, 23', 55.18425, 61.2349),
      PA('ул. Бейвеля, 116', 55.21879, 61.29446),
      PA('ул. Комаровского, 6', 55.24181, 61.37603),
      PA('ул. Сталеваров, 19', 55.25677, 61.40342),
    ],
  },
  {
    shop: 3,
    site: 'https://interkom-l.ru/contacts/',
    phone: '+7 351 220-18-88',
    about: 'Магазин запчастей',
    points: [{ addr: 'ул. Блюхера, 101', lat: 55.11373, lon: 61.35904, phone: '+7 351 240-85-85', hours: 'с 8:00 до 20:00' }],
  },
  {
    shop: 4,
    site: 'https://avtoshop74.ru/contact-us/',
    phone: '+7 951 447-71-51',
    about: 'Запчасти и инструмент',
    points: [
      { addr: 'Комсомольский пр., 118', lat: 55.18671, lon: 61.28407 },
      { addr: 'ул. Либединского, 2', lat: 55.18662, lon: 61.41717 },
    ],
  },
  {
    shop: 5,
    site: 'https://cs20.ru/contacts/',
    phone: '8 800 555-25-40',
    about: 'Интернет-магазин тюнинга и запчастей',
    remote: 'Склад в Балаково, в Челябинске магазина нет — только доставка',
    points: [],
  },
];

export const TZ_OFFSET = 5 * 60;

export function localNow(now: Date) {
  const d = new Date(now.getTime() + TZ_OFFSET * 60000);
  return { day: (d.getUTCDay() + 6) % 7, min: d.getUTCHours() * 60 + d.getUTCMinutes() };
}

const hhmm = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const DAYS = ['в пн', 'во вт', 'в ср', 'в чт', 'в пт', 'в сб', 'в вс'];

export function openState(week: Week, now: Date): { open: boolean; text: string } {
  const { day, min } = localNow(now);
  const s = week[day];
  if (s && min >= s[0] && min < s[1]) return { open: true, text: `Открыто до ${hhmm(s[1])}` };
  if (s && min < s[0]) return { open: false, text: `Закрыто, откроется в ${hhmm(s[0])}` };
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7, n = week[d];
    if (n) return { open: false, text: `Закрыто, откроется ${i === 1 ? 'завтра' : DAYS[d]} в ${hhmm(n[0])}` };
  }
  return { open: false, text: 'Закрыто' };
}

export function weekText(week: Week) {
  const fmt = (s: Span) => (s ? `${hhmm(s[0])}–${hhmm(s[1])}` : 'выходной');
  const all = week.map(fmt);
  if (all.every(x => x === all[0])) return `ежедневно ${all[0]}`;
  const names = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
  const out: string[] = [];
  for (let i = 0; i < 7; ) {
    let j = i;
    while (j + 1 < 7 && all[j + 1] === all[i]) j++;
    out.push(`${names[i]}${j > i ? '–' + names[j] : ''} ${all[i]}`);
    i = j + 1;
  }
  return out.join(', ');
}

export function distanceKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const r = Math.PI / 180, R = 6371;
  const dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export const routeUrl = (p: Point) => `https://yandex.ru/maps/?rtext=~${p.lat},${p.lon}&rtt=auto`;
export const gisUrl = (p: Point) => `https://2gis.ru/chelyabinsk/geo/${p.lon},${p.lat}`;
