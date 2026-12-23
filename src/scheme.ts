export type Side = 'units' | 'body';

export type NodeId =
  | 'cooling' | 'engine' | 'filters' | 'gearbox' | 'fuel' | 'exhaust' | 'suspension' | 'brakes' | 'steering' | 'electric' | 'heater' | 'salon'
  | 'panels' | 'bumpers' | 'headlight' | 'taillight' | 'glass' | 'mirror' | 'locks' | 'wipers' | 'molding' | 'wheels';

export type SchemeNode = { id: NodeId; side: Side; label: string; group: string; sub?: string };

export const SIDES: Record<Side, string> = { units: 'Узлы', body: 'Кузов' };

export const NODES: SchemeNode[] = [
  { id: 'engine', side: 'units', label: 'Двигатель', group: 'Двигатель' },
  { id: 'cooling', side: 'units', label: 'Охлаждение', group: 'Система охлаждения' },
  { id: 'fuel', side: 'units', label: 'Топливная система', group: 'Система подачи топлива' },
  { id: 'exhaust', side: 'units', label: 'Выхлоп', group: 'Выхлопная система' },
  { id: 'gearbox', side: 'units', label: 'Коробка и привод', group: 'Трансмиссия' },
  { id: 'suspension', side: 'units', label: 'Подвеска', group: 'Ходовая часть' },
  { id: 'brakes', side: 'units', label: 'Тормоза', group: 'Тормозная система' },
  { id: 'steering', side: 'units', label: 'Рулевое', group: 'Рулевое управление' },
  { id: 'electric', side: 'units', label: 'Электрика', group: 'Электрика' },
  { id: 'filters', side: 'units', label: 'Фильтры', group: 'Фильтры' },
  { id: 'heater', side: 'units', label: 'Печка', group: 'Отопитель и омыватель' },
  { id: 'salon', side: 'units', label: 'Салон', group: 'Салон' },
  { id: 'panels', side: 'body', label: 'Кузовные детали', group: 'Кузов', sub: 'Кузовные детали' },
  { id: 'bumpers', side: 'body', label: 'Бамперы', group: 'Кузов', sub: 'Бамперы' },
  { id: 'glass', side: 'body', label: 'Стёкла', group: 'Кузов', sub: 'Стёкла и стеклоподъёмники' },
  { id: 'headlight', side: 'body', label: 'Фары', group: 'Оптика и лампы', sub: 'Фары' },
  { id: 'taillight', side: 'body', label: 'Фонари', group: 'Оптика и лампы', sub: 'Фонари и повторители' },
  { id: 'mirror', side: 'body', label: 'Зеркала', group: 'Кузов', sub: 'Зеркала' },
  { id: 'locks', side: 'body', label: 'Замки и ручки', group: 'Кузов', sub: 'Замки и ручки' },
  { id: 'molding', side: 'body', label: 'Молдинги', group: 'Кузов', sub: 'Уплотнители и молдинги' },
  { id: 'wipers', side: 'body', label: 'Дворники', group: 'Отопитель и омыватель', sub: 'Стеклоочиститель' },
  { id: 'wheels', side: 'body', label: 'Колёса', group: 'Диски и колёса' },
];

export type LayerId = 'body' | 'glass' | 'wheels' | 'salon' | 'power' | 'chassis' | 'pipes' | 'electro';

export const LAYERS: { id: LayerId; label: string; shell?: boolean; nodes: NodeId[] }[] = [
  { id: 'body', label: 'Кузов', shell: true, nodes: ['panels', 'bumpers', 'headlight', 'taillight', 'mirror', 'locks', 'molding', 'wipers'] },
  { id: 'glass', label: 'Стёкла', shell: true, nodes: ['glass'] },
  { id: 'wheels', label: 'Колёса', shell: true, nodes: ['wheels'] },
  { id: 'salon', label: 'Салон', nodes: ['salon'] },
  { id: 'power', label: 'Двигатель и коробка', nodes: ['engine', 'gearbox', 'cooling', 'filters'] },
  { id: 'chassis', label: 'Подвеска, тормоза, руль', nodes: ['suspension', 'brakes', 'steering'] },
  { id: 'pipes', label: 'Топливо и выхлоп', nodes: ['fuel', 'exhaust'] },
  { id: 'electro', label: 'Электрика и печка', nodes: ['electric', 'heater'] },
];

export const layerOf = (id: NodeId) => LAYERS.find(l => l.nodes.includes(id))!;

export type PickKey = NodeId | `${NodeId}:${number}`;

export const parsePick = (key: PickKey) => {
  const [node, detail] = key.split(':');
  return { node: node as NodeId, detail: detail === undefined ? null : +detail };
};

export const covers = (key: PickKey | null, node: NodeId, detail: number) => key === node || key === `${node}:${detail}`;
