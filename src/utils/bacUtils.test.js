import assert from 'node:assert/strict'
import test from 'node:test'
import { drinks } from '../constants/drinks.js'
import { duration, estimate } from './bacUtils.js'

const profile = { gender: 'male', weight: 70 }
const serving = { size: 500, abv: 5, quantity: 1 }

test('two servings and individual rows give the same estimate', () => {
  const result = estimate([{ ...serving, quantity: 2 }], profile, 60)
  assert.deepEqual(result, estimate([serving, serving], profile, 60))
  assert.deepEqual(result, { bac: '0.068', toZero: 272, count: 2 })
  assert.equal(duration(result.toZero), '4h 32m')
})

test('profile changes and fractional hours affect the estimate', () => {
  assert.equal(estimate([serving], { gender: 'female', weight: 61.5 }, 60).bac, '0.043')
  assert.equal(estimate([serving], profile, 30).bac, '0.034')
  assert.equal(duration(65), '1h 05m')
})

test('empty, alcohol-free and elapsed sessions never produce negative values', () => {
  assert.deepEqual(estimate([], profile, 60), { bac: '0.000', toZero: 0, count: 0 })
  assert.equal(estimate([{ ...serving, abv: 0 }], profile, 0).bac, '0.000')
  assert.equal(estimate([serving], profile, 720).toZero, 0)
})

test('shots, wine and bubbly use one pour per tap', () => {
  const shot = drinks.find(d => d.id === 'whisky')
  const wine = drinks.find(d => d.id === 'red-wine')
  const champagne = drinks.find(d => d.id === 'brut')
  assert.ok(drinks.filter(d => d.category === 'Spirits').every(d => d.unit === 'shot' && d.size === 50))
  const log = [{ ...shot, quantity: 2 }, { ...wine, quantity: 1 }, { ...champagne, quantity: 1 }]
  // 40 ml of ethanol in two shots, 19.5 ml in the wine and 15 ml in the flute.
  const equivalent = [{ size: 745, abv: 10, quantity: 1 }]
  const result = estimate(log, profile, 60)
  assert.equal(result.count, 4)
  assert.equal(result.bac, estimate(equivalent, profile, 60).bac)
})
