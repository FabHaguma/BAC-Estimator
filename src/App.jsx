import { useRef, useState } from 'react'
import { drinks } from './constants/drinks'
import { estimate, duration, loadProfile } from './utils/bacUtils'
import Icon from './components/Icon'
import DrinkList, { DrinkImage, Serving } from './components/DrinkList'
import Sheet, { DrinkForm, ProfileForm, TimeForm } from './components/Sheet'

function matchesPreset(entry, drink) {
  return entry.id === drink.id && entry.name === drink.name
    && entry.size === drink.size && entry.abv === drink.abv
}

function Picker({ entries, add, custom }) {
  const [category, select] = useState('All')
  const picker = useRef(null)

  function filterBy(item) {
    if (picker.current.getBoundingClientRect().top < 0) {
      picker.current.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    select(item)
  }
  return (
    <section className="picker" ref={picker}>
      <div className="row">
        <h2>Add a drink</h2>
        <button className="custom" onClick={custom}><Icon name="plus" size={19} />Custom</button>
      </div>
      <div className="filter-bar">
        <div className="filters" role="group" aria-label="Filter drinks">
          {['All', 'Beer', 'Spirits', 'Wine', 'Bubbly', 'Other'].map(item =>
            <button key={item} aria-pressed={item === category}
              onClick={() => filterBy(item)}>{item}</button>
          )}
        </div>
      </div>
      <div className="grid">
        {drinks.filter(d => category === 'All' || d.category === category).map(drink => {
          const count = entries.reduce((n, e) => matchesPreset(e, drink) ? n + e.quantity : n, 0)
          return <button className="tile panel" key={drink.id} onClick={() => add(drink)}>
            {count > 0 && <span className="quantity" aria-label={count + ' logged'}>{count}×</span>}
            <span className="add"><Icon name="plus" size={18} /></span>
            <span className="glassware"><DrinkImage drink={drink} /></span>
            <strong>{drink.name}</strong>
            <span className="portion">1 {drink.unit}</span>
            <Serving drink={drink} />
          </button>
        })}
      </div>
    </section>
  )
}

function Summary({ result, minutes, setMinutes, open }) {
  return (
    <section className="summary">
      <div className="hero">
        <button className="estimate-label" onClick={() => open('info')}>
          Estimated BAC <Icon name="info" size={17} />
        </button>
        <div className="reading" aria-live="polite" aria-atomic="true">
          <span key={result.bac}>{result.bac}</span><span className="percent">%</span>
        </div>
        <div className="stats">
          <span><Icon name="glass" />{result.count} {result.count === 1 ? 'drink' : 'drinks'}</span>
          <span><Icon name="timer" />{result.count ? duration(result.toZero) + ' to zero' : 'Time to zero —'}</span>
        </div>
      </div>
      <div className="time row panel">
        <label htmlFor="elapsed"><Icon name="time" size={21} />Since first drink</label>
        <div className="stepper">
          <button aria-label="Subtract 30 minutes" onClick={() => setMinutes(Math.max(0, minutes - 30))}
            disabled={!minutes}><Icon name="minus" /></button>
          <button id="elapsed" onClick={() => open('time')}>{duration(minutes)}</button>
          <button aria-label="Add 30 minutes" onClick={() => setMinutes(Math.min(1499, minutes + 30))}
            disabled={minutes === 1499}><Icon name="plus" /></button>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [profile, setProfile] = useState(loadProfile)
  const [minutes, setMinutes] = useState(60)
  const [entries, setEntries] = useState([])
  const [sheet, open] = useState(null)
  const [editing, setEditing] = useState(null)
  const nextKey = useRef(0)
  const log = useRef(null)
  const result = estimate(entries, profile, minutes)
  const close = () => open(null)

  function add(drink) {
    const existing = entries.findIndex(e => drink.id && matchesPreset(e, drink) && e.quantity < 999)
    if (existing >= 0) change(existing, 1)
    else setEntries([{ quantity: 1, ...drink, key: nextKey.current++ }, ...entries])
  }

  function change(index, delta) {
    setEntries(entries.map((entry, i) => i === index
      ? { ...entry, quantity: entry.quantity + delta } : entry
    ).filter(entry => entry.quantity > 0))
  }

  function saveProfile(updated) {
    setProfile(updated)
    try {
      localStorage.setItem('bac_weight', updated.weight)
      localStorage.setItem('bac_gender', updated.gender)
    } catch {
      // The estimate is still usable when browser storage is disabled.
    }
    close()
  }

  function edit(index) {
    setEditing(index)
    open('drink')
  }

  return (
    <div className={entries.length ? 'has-drinks' : ''}>
      <header>
        <div className="wrap row">
          <h1><img src="/favicon.svg" alt="" />My<span>BAC</span></h1>
          <div className="actions">
            <button className="profile" aria-haspopup="dialog" onClick={() => open('profile')}>
              <Icon name="user" size={18} />{profile.gender === 'male' ? 'Male' : 'Female'} · {profile.weight} kg<Icon name="down" size={15} />
            </button>
            <button className="circle" aria-label="About MyBAC" onClick={() => open('info')}>
              <Icon name="info" size={21} />
            </button>
          </div>
        </div>
      </header>
      <main className="wrap">
        <div className="overview">
          <Summary result={result} minutes={minutes} setMinutes={setMinutes} open={open} />
          <div className="session" ref={log}>
            <DrinkList entries={entries} edit={edit} change={change} reset={() => open('reset')} />
          </div>
          <aside>
            <Icon name="shield" size={21} />
            <p>{result.count ? 'If you’ve been drinking, don’t drive.' : 'Estimate only. Never drink and drive.'}</p>
          </aside>
        </div>
        <Picker entries={entries} add={add} custom={() => edit(null)} />
      </main>
      {entries.length > 0 && <nav aria-label="Session shortcuts">
        <button onClick={() => window.scrollTo({ top: 0 })}><Icon name="up" />{result.bac}% BAC</button>
        <button onClick={() => log.current.scrollIntoView({ block: 'start' })}>
          <Icon name="log" size={18} />Drink log ({result.count})
        </button>
      </nav>}
      {sheet === 'profile' && <Sheet title="Your profile" close={close}>
        <ProfileForm profile={profile} save={saveProfile} />
      </Sheet>}
      {sheet === 'time' && <Sheet title="Since first drink" close={close}>
        <TimeForm minutes={minutes} save={value => { setMinutes(value); close() }} />
      </Sheet>}
      {sheet === 'drink' && <Sheet title={editing === null ? 'Custom drink' : 'Edit drink'} close={close}>
        <DrinkForm entry={entries[editing]} save={drink => {
          if (editing === null) add(drink)
          else setEntries(entries.map((entry, i) => i === editing ? drink : entry))
          close()
        }} remove={() => { change(editing, -entries[editing].quantity); close() }} />
      </Sheet>}
      {sheet === 'reset' && <Sheet title="Reset drink log?" close={close}>
        <p>This clears your drinks and resets the elapsed time to one hour. Your profile stays saved.</p>
        <button className="primary danger" onClick={() => { setEntries([]); setMinutes(60); close() }}>Reset log</button>
        <button className="cancel" onClick={close}>Cancel</button>
      </Sheet>}
      {sheet === 'info' && <Sheet title="About MyBAC" close={close}>
        <h3>How to use it</h3>
        <p>Check your profile and set the time since your first drink. Each tap adds one pictured serving. Check the volume and strength against your pour. Tap a name in the log to adjust either value.</p>
        <h3>What the numbers mean</h3>
        <p>MyBAC estimates blood alcohol concentration (BAC) with the Widmark formula. It uses weight, sex, alcohol consumed and the elapsed time you enter.</p>
        <p>Time to zero assumes a drop of 0.015 percentage points per hour. Absorption and metabolism vary. Even a zero estimate can be wrong.</p>
        <strong>Never use these estimates to decide whether to drive.</strong>
        <button className="primary" onClick={close}>Got it</button>
      </Sheet>}
    </div>
  )
}
