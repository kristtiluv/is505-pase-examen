import {test} from 'node:test'
import assert from 'node:assert/strict'
import {example, validate} from './server/domain.mjs'

test('Un dato correcto no produce errores', () => {
  assert.equal(validate(structuredClone(example)), undefined)
})

test('Un mismo código no puede existir dos veces, así que no permite dos ingresos', () => {
  const data = structuredClone(example)
  data.events[0].capacity = 2
  data.tickets.push({...data.tickets[0], id: 't2'})
  assert.equal(validate(data), 'Hay entradas duplicadas.')
})
  assert.equal(validate(data), 'otra cosa')

test('No se pueden emitir más entradas que el aforo del evento', () => {
  const data = structuredClone(example)
  data.tickets.push({...data.tickets[0], id: 't2', code: 'EJEMPLO-02'})
  assert.equal(validate(data), 'No quedan cupos disponibles.')
})

test('Una entrada debe pertenecer a un evento existente', () => {
  const data = structuredClone(example)
  data.tickets[0].eventId = 'no-existe'
  assert.equal(validate(data), 'Revisa los datos de la entrada.')
})