const ALCOHOL_DENSITY = 0.789 // grams per ml
const ELIMINATION_RATE = 0.015 // percentage points per hour

export function estimate(entries, profile, minutes) {
  const grams = entries.reduce((sum, { quantity, size, abv }) =>
    sum + quantity * size * abv / 100 * ALCOHOL_DENSITY, 0)
  const ratio = profile.gender === 'female' ? 0.55 : 0.68
  const bac = Math.max(0, grams / (profile.weight * 1000 * ratio) * 100 - ELIMINATION_RATE * minutes / 60)
  return {
    bac: bac.toFixed(3),
    toZero: Math.ceil(bac / ELIMINATION_RATE * 60),
    count: entries.reduce((count, drink) => count + drink.quantity, 0),
  }
}

export function duration(minutes) {
  return Math.floor(minutes / 60) + 'h ' + String(minutes % 60).padStart(2, '0') + 'm'
}

export function loadProfile() {
  try {
    const weight = Number(localStorage.getItem('bac_weight'))
    return {
      weight: weight >= 30 && weight <= 250 ? weight : 70,
      gender: localStorage.getItem('bac_gender') === 'female' ? 'female' : 'male',
    }
  } catch {
    return { weight: 70, gender: 'male' }
  }
}
