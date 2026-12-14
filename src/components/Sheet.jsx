import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'

export default function Sheet({ title, close, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog ref={ref} aria-labelledby="sheet-title" onCancel={close}
      onClick={e => { if (e.target === ref.current) close() }}>
      <div className="sheet">
        <div className="row">
          <h2 id="sheet-title">{title}</h2>
          <button className="circle" aria-label="Close" onClick={close}><Icon name="close" /></button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

function WeightInput({ initial }) {
  const [weight, setWeight] = useState(String(initial))

  function adjust(delta) {
    const value = weight === '' ? initial : Number(weight)
    const next = Math.max(30, Math.min(250, value + delta))
    setWeight(String(Math.round(next * 10) / 10))
  }

  function stepButton(delta) {
    const amount = Math.abs(delta)
    const label = (delta > 0 ? 'Add ' : 'Subtract ') + amount + ' kg'
    return (
      <button type="button" aria-label={label} onClick={() => adjust(delta)}
        disabled={weight !== '' && (delta > 0 ? Number(weight) >= 250 : Number(weight) <= 30)}>
        {delta > 0 ? '+' : '−'}{amount}
      </button>
    )
  }

  return (
    <div>
      <label htmlFor="weight">Weight (kg)</label>
      <div className="weight-controls">
        {stepButton(-5)}
        {stepButton(-1)}
        <input id="weight" name="weight" type="number" inputMode="decimal"
          min="30" max="250" step="0.1" required value={weight}
          onChange={e => setWeight(e.target.value)}
          onKeyDown={e => {
            if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
            e.preventDefault()
            adjust((e.key === 'ArrowUp' ? 1 : -1) * (e.shiftKey ? 5 : 1))
          }} />
        {stepButton(1)}
        {stepButton(5)}
      </div>
    </div>
  )
}

export function ProfileForm({ profile, save }) {
  return (
    <form onSubmit={e => {
      e.preventDefault()
      const data = new FormData(e.currentTarget)
      save({ weight: Number(data.get('weight')), gender: data.get('gender') })
    }}>
      <fieldset>
        <legend>Sex used for the estimate</legend>
        <div className="choices">
          {['male', 'female'].map(value =>
            <label key={value}><input type="radio" name="gender" value={value}
              defaultChecked={profile.gender === value} />{value}</label>
          )}
        </div>
      </fieldset>
      <WeightInput initial={profile.weight} />
      <p>These details are saved on this device. Your drink log clears when you reload.</p>
      <button className="primary">Save profile</button>
    </form>
  )
}

export function DrinkForm({ entry, save, remove }) {
  return (
    <form onSubmit={e => {
      e.preventDefault()
      const data = new FormData(e.currentTarget)
      save({
        ...entry,
        name: data.get('name').trim() || 'Custom drink',
        size: Number(data.get('size')),
        abv: Number(data.get('abv')),
        quantity: Number(data.get('quantity')),
      })
    }}>
      <label>Drink name
        <input name="name" maxLength="36" placeholder="Custom drink" defaultValue={entry?.name} />
      </label>
      <div className="pair">
        <label>{entry?.unit ? 'Per ' + entry.unit : 'Serving'} (ml)<input name="size" type="number" inputMode="decimal"
          min="1" max="5000" step="any" defaultValue={entry?.size ?? 330} required /></label>
        <label>ABV (%)<input name="abv" type="number" inputMode="decimal"
          min="0" max="100" step="any" defaultValue={entry?.abv ?? 5} required /></label>
      </div>
      <label>Quantity<input name="quantity" type="number" inputMode="numeric"
        min="1" max="999" defaultValue={entry?.quantity ?? 1} required /></label>
      <p>Check the label for alcohol by volume (ABV). Enter the amount in one serving.</p>
      <button className="primary">{entry ? 'Save changes' : 'Add to log'}</button>
      {entry && <button type="button" className="remove" onClick={remove}>Remove from log</button>}
    </form>
  )
}

export function TimeForm({ minutes, save }) {
  return (
    <form onSubmit={e => {
      e.preventDefault()
      const data = new FormData(e.currentTarget)
      save(Number(data.get('hours')) * 60 + Number(data.get('minutes')))
    }}>
      <div className="pair">
        <label>Hours<input name="hours" type="number" inputMode="numeric" min="0" max="24"
          defaultValue={Math.floor(minutes / 60)} required /></label>
        <label>Minutes<input name="minutes" type="number" inputMode="numeric" min="0" max="59"
          defaultValue={minutes % 60} required /></label>
      </div>
      <p>Set the time since your first drink. This stays fixed until you change it.</p>
      <button className="primary">Set time</button>
    </form>
  )
}
