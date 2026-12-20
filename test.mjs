import test from 'node:test'
import assert from 'node:assert/strict'
import { findClient, searchClients } from './src/adapters/clients.ts'

test('empty search preserves the directory order and unique IDs', () => {
  const all = searchClients('')
  assert.deepEqual(all.map(client => client.name), ['Студия Север', 'Бюро Парус', 'Группа Вектор'])
  assert.deepEqual(searchClients('   '), all)
  assert.equal(new Set(all.map(client => client.id)).size, 3)
})

test('search trims whitespace and matches substrings regardless of case', () => {
  const matches = searchClients(' ПАРУС ')
  assert.deepEqual(matches, [
    { id: 'parus', name: 'Бюро Парус', status: 'Активен', contact: 'Анна К.' },
  ])
  assert.deepEqual(searchClients('АрУ'), matches)
})

test('only visible clients can be selected', () => {
  assert.deepEqual(searchClients('zzz'), [])
  assert.equal(findClient(searchClients('север'), 'parus'), undefined)
  assert.equal(findClient(searchClients(''), 'unknown'), undefined)
  assert.equal(findClient(searchClients(''), null), undefined)
})

test('repeated searches preserve IDs and optional contacts', () => {
  const before = searchClients('')
  const snapshot = structuredClone(before)
  assert.equal(findClient(searchClients('парус'), 'parus')?.contact, 'Анна К.')
  assert.equal(findClient(searchClients('север'), 'sever').contact, undefined)
  assert.deepEqual(before, snapshot)
  assert.deepEqual(searchClients(''), snapshot)
})
