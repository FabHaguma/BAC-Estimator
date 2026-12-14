import Icon from './Icon'

export function DrinkImage({ drink }) {
  return drink.id
    ? <img className="drink-image" data-unit={drink.unit} src={'/drinks/' + drink.id + '.webp'} alt="" />
    : <Icon name="glass" size={28} />
}

export function Serving({ drink }) {
  return <span className="serving">{drink.size} ml · {drink.abv}%</span>
}

export default function DrinkList({ entries, edit, change, reset }) {
  return (
    <section className="log panel" aria-label="Drink log">
      <div className="row">
        <h2>Drink log</h2>
        {entries.length > 0 && <button className="text-action" onClick={reset}>
          <Icon name="reset" size={17} />Reset
        </button>}
      </div>
      {!entries.length && <div className="empty">
        <div className="illustration"><Icon name="log" size={36} /></div>
        <strong>No drinks yet</strong>
        <p>Tap a drink to add it here.</p>
      </div>}
      {entries.map((entry, i) =>
        <div key={entry.key} className="entry row">
          <button className="edit" onClick={() => edit(i)} aria-label={'Edit ' + entry.name}>
            <DrinkImage drink={entry} />
            <span>
              <strong>{entry.name} <Icon name="edit" size={13} /></strong>
              <span className="log-unit">
                {entry.quantity} {entry.unit || 'serving'}{entry.quantity > 1 && (entry.unit === 'glass' ? 'es' : 's')} · {entry.abv}%
              </span>
              <span className="serving">{entry.size} ml{entry.quantity > 1 && ' each'}</span>
            </span>
          </button>
          <div className="stepper">
            <button aria-label={'Subtract one ' + entry.name} onClick={() => change(i, -1)}><Icon name="minus" /></button>
            <strong>{entry.quantity}</strong>
            <button aria-label={'Add one ' + entry.name} disabled={entry.quantity >= 999}
              onClick={() => change(i, 1)}><Icon name="plus" /></button>
          </div>
        </div>
      )}
    </section>
  )
}
