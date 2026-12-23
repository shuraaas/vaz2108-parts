export type NodeId =
  | 'cooling' | 'engine' | 'filters' | 'gearbox' | 'fuel' | 'exhaust' | 'suspension' | 'brakes' | 'steering' | 'electric' | 'heater' | 'salon'
  | 'panels' | 'bumpers' | 'headlight' | 'taillight' | 'glass' | 'mirror' | 'locks' | 'wipers' | 'molding' | 'wheels';

export type SchemeNode = { id: NodeId; label: string; group: string; sub?: string };

export const NODES: SchemeNode[] = [
  { id: 'engine', label: 'Двигатель', group: 'Двигатель' },
  { id: 'cooling', label: 'Охлаждение', group: 'Система охлаждения' },
  { id: 'fuel', label: 'Топливная система', group: 'Система подачи топлива' },
  { id: 'exhaust', label: 'Выхлоп', group: 'Выхлопная система' },
  { id: 'gearbox', label: 'Коробка и привод', group: 'Трансмиссия' },
  { id: 'suspension', label: 'Подвеска', group: 'Ходовая часть' },
  { id: 'brakes', label: 'Тормоза', group: 'Тормозная система' },
  { id: 'steering', label: 'Рулевое', group: 'Рулевое управление' },
  { id: 'electric', label: 'Электрика', group: 'Электрика' },
  { id: 'filters', label: 'Фильтры', group: 'Фильтры' },
  { id: 'heater', label: 'Печка', group: 'Отопитель и омыватель' },
  { id: 'salon', label: 'Салон', group: 'Салон' },
  { id: 'panels', label: 'Кузовные детали', group: 'Кузов', sub: 'Кузовные детали' },
  { id: 'bumpers', label: 'Бамперы', group: 'Кузов', sub: 'Бамперы' },
  { id: 'glass', label: 'Стёкла', group: 'Кузов', sub: 'Стёкла и стеклоподъёмники' },
  { id: 'headlight', label: 'Фары', group: 'Оптика и лампы', sub: 'Фары' },
  { id: 'taillight', label: 'Фонари', group: 'Оптика и лампы', sub: 'Фонари и повторители' },
  { id: 'mirror', label: 'Зеркала', group: 'Кузов', sub: 'Зеркала' },
  { id: 'locks', label: 'Замки и ручки', group: 'Кузов', sub: 'Замки и ручки' },
  { id: 'molding', label: 'Молдинги', group: 'Кузов', sub: 'Уплотнители и молдинги' },
  { id: 'wipers', label: 'Дворники', group: 'Отопитель и омыватель', sub: 'Стеклоочиститель' },
  { id: 'wheels', label: 'Колёса', group: 'Диски и колёса' },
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
