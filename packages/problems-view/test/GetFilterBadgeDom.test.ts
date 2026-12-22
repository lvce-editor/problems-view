import { test, expect } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import { getFilterBadgeDom } from '../src/parts/GetFilterBadgeDom/GetFilterBadgeDom.ts'

test('getFilterBadgeDom returns empty array when badgeText is undefined', () => {
  const result = getFilterBadgeDom(undefined)

  expect(result).toHaveLength(0)
  expect(result).toStrictEqual([])
})

test('getFilterBadgeDom returns empty array when badgeText is empty string', () => {
  const result = getFilterBadgeDom('')

  expect(result).toHaveLength(0)
  expect(result).toStrictEqual([])
})

test.each([
  { name: 'getFilterBadgeDom returns correct virtual DOM structure with badge text', value: '5', value2: '5' },
  { name: 'getFilterBadgeDom with text containing multiple characters', value: '10 errors', value2: '10 errors' },
  { name: 'getFilterBadgeDom with special characters in badge text', value: '⚠ 3 warnings', value2: '⚠ 3 warnings' },
] as const)('$name', ({ value, value2 }) => {
  const result = getFilterBadgeDom(value)

  expect(result).toHaveLength(2)
  expect(result[0]).toStrictEqual({
    childCount: 1,
    className: 'FilterBadge',
    type: VirtualDomElements.Div,
  })
  expect(result[1]).toStrictEqual({
    childCount: 0,
    text: value2,
    type: 12,
  })
})
