import { memo } from 'react';
import { ITEMS, MATCH_OF, SHOPS, fmt, type Item } from '../data';

const T = 128;

export const ShopBadge = ({ shop }: { shop: number }) => <span className={`sh s${shop}`}>{SHOPS[shop]}</span>;

function Photo({ item }: { item: Item }) {
  if (item.sheet < 0) return <div className="im no">нет фото</div>;
  return (
    <div
      className="im"
      style={{
        backgroundImage: `url(s${item.sheet}.webp)`,
        backgroundPosition: `${-(item.cell % 10) * T}px ${-Math.floor(item.cell / 10) * T}px`,
      }}
    />
  );
}

function Tag({ item }: { item: Item }) {
  return (
    <span className={item.related ? 't f' : 't'}>
      {item.related ? 'родственная' : ''}
      {item.buy ? '' : ' нет в наличии'}
    </span>
  );
}

function Prices({ item, group }: { item: Item; group: number[] }) {
  const offers = group.map(j => ITEMS[j]).sort((a, b) => a.price - b.price);
  const low = offers[0].price;
  return (
    <>
      {(item.related || !item.buy) && <span className="p"><Tag item={item} /></span>}
      <ul className="ps">
        {offers.map(o => (
          <li key={o.i}>
            <a
              className={[o.price === low && 'lo', o.i === item.i && 'me'].filter(Boolean).join(' ')}
              href={o.url}
              target="_blank"
              rel="noopener"
              title={o.name}
            >
              <ShopBadge shop={o.shop} />
              <b>{fmt(o.price)} ₽</b>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export const Card = memo(function Card({ item }: { item: Item }) {
  const group = MATCH_OF.get(item.i);
  return (
    <div className={group ? 'c multi' : 'c'}>
      <a className="ln" href={item.url} target="_blank" rel="noopener">
        <ShopBadge shop={item.shop} />
        <Photo item={item} />
        <span className="n">{item.name}</span>
      </a>
      {group ? (
        <Prices item={item} group={group} />
      ) : (
        <span className="p">
          <a href={item.url} target="_blank" rel="noopener">
            <b>{item.price ? `${fmt(item.price)} ₽` : 'цена по запросу'}</b>
          </a>
          <Tag item={item} />
        </span>
      )}
    </div>
  );
});
