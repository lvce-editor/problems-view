import { expect, test } from '@jest/globals'
import { getDiagnosticActions } from '../src/parts/GetDiagnosticActions/GetDiagnosticActions.ts'

test('returns valid actions', () => {
  expect(getDiagnosticActions([{ args: ['a', 1], command: 'xyz.fix', label: 'Fix Problem' }])).toStrictEqual([
    { args: ['a', 1], command: 'xyz.fix', label: 'Fix Problem' },
  ])
})

test('defaults missing args to an empty array', () => {
  expect(getDiagnosticActions([{ command: 'xyz.fix', label: 'Fix Problem' }])).toStrictEqual([{ args: [], command: 'xyz.fix', label: 'Fix Problem' }])
})

test.each([undefined, null, 'Fix Problem', 42, true, { command: 'xyz.fix', label: 'Fix Problem' }])(
  'ignores non-array actions %p',
  (actions: unknown) => {
    expect(getDiagnosticActions(actions)).toStrictEqual([])
  },
)

test.each([
  null,
  undefined,
  'Fix Problem',
  42,
  [],
  { command: 'xyz.fix' },
  { command: 'xyz.fix', label: null },
  { command: 'xyz.fix', label: '' },
  { command: 'xyz.fix', label: ' '.repeat(3) },
  { command: 'xyz.fix', label: 42 },
  { label: 'Fix Problem' },
  { command: '', label: 'Fix Problem' },
  { command: 42, label: 'Fix Problem' },
  { args: 'a', command: 'xyz.fix', label: 'Fix Problem' },
  { args: null, command: 'xyz.fix', label: 'Fix Problem' },
])('ignores invalid action %p', (action: unknown) => {
  expect(getDiagnosticActions([action])).toStrictEqual([])
})

test('keeps valid actions next to invalid ones', () => {
  expect(getDiagnosticActions([null, { label: null }, { command: 'xyz.fix', label: 'Fix Problem' }])).toStrictEqual([
    { args: [], command: 'xyz.fix', label: 'Fix Problem' },
  ])
})
